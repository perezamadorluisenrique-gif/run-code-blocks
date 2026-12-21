import { FileSystemAdapter, MarkdownView, Modal, Notice, Plugin, PluginSettingTab, Setting } from 'obsidian';
import type { App, Editor, MarkdownPostProcessorContext } from 'obsidian';
import { dirname, join } from 'path';

import { t } from './src/i18n.ts';
import { fenceAtLine, outputEdit } from './src/fences.ts';
import { LANGUAGES, languageFor } from './src/languages.ts';
import type { Language } from './src/languages.ts';
import { combined, statusLine, succeeded } from './src/output.ts';
import { startRun } from './src/runner.ts';
import type { Run } from './src/runner.ts';
import { renderMore } from './src/more-link.ts';

interface RunCodeBlocksSettings {
  /** The user has read the warning once. */
  acknowledged: boolean;
  timeoutSec: number;
  maxChars: number;
  workingDirectory: 'vault' | 'note';
  /** Program overrides keyed by language id, e.g. python: "python3 -u". */
  commands: Record<string, string>;
}

const DEFAULT_SETTINGS: RunCodeBlocksSettings = {
  acknowledged: false,
  timeoutSec: 30,
  maxChars: 20000,
  workingDirectory: 'vault',
  commands: {},
};

/** One-time warning: code blocks run with the user's own permissions. */
class ConsentModal extends Modal {
  constructor(app: App, private readonly onChoice: (ok: boolean) => void) {
    super(app);
  }

  private chosen = false;

  onOpen(): void {
    this.titleEl.setText(t('consent.title'));
    this.contentEl.createEl('p', {
      text: t('consent.body'),
    });
    new Setting(this.contentEl)
      .addButton((b) => b.setButtonText(t('consent.cancel')).onClick(() => this.close()))
      .addButton((b) =>
        b
          .setButtonText(t('consent.run'))
          .setCta()
          .onClick(() => {
            this.chosen = true;
            this.onChoice(true);
            this.close();
          }),
      );
  }

  onClose(): void {
    this.contentEl.empty();
    if (!this.chosen) this.onChoice(false);
  }
}

export default class RunCodeBlocksPlugin extends Plugin {
  settings: RunCodeBlocksSettings = { ...DEFAULT_SETTINGS };
  private readonly runs = new Set<Run>();

  async onload() {
    await this.loadSettings();
    this.addSettingTab(new RunCodeBlocksSettingTab(this.app, this));

    this.registerMarkdownPostProcessor((el, ctx) => this.decorate(el, ctx));

    this.addCommand({
      id: 'run-block-insert-output',
      name: t('command.runBlock'),
      icon: 'play',
      editorCheckCallback: (checking, editor, view) => {
        const found = this.blockAtCursor(editor);
        if (!found) return false;
        if (!checking) void this.runIntoNote(editor, view instanceof MarkdownView ? view.file?.path : undefined, found.lang, found.code, found.line);
        return true;
      },
    });

    this.addCommand({
      id: 'stop-running-code',
      name: t('command.stopAll'),
      icon: 'square',
      checkCallback: (checking) => {
        if (this.runs.size === 0) return false;
        if (!checking) this.stopAll();
        return true;
      },
    });
  }

  onunload() {
    this.stopAll();
  }

  async loadSettings() {
    const saved = (await this.loadData()) as Partial<RunCodeBlocksSettings> | null;
    this.settings = { ...DEFAULT_SETTINGS, ...saved, commands: { ...(saved?.commands ?? {}) } };
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  private stopAll() {
    for (const run of this.runs) run.stop();
  }

  private blockAtCursor(editor: Editor): { lang: Language; code: string; line: number } | null {
    const fence = fenceAtLine(editor.getValue(), editor.getCursor().line);
    const lang = fence ? languageFor(fence.lang) : null;
    if (!fence || !lang) return null;
    return { lang, code: fence.code, line: fence.startLine };
  }

  private async confirmed(): Promise<boolean> {
    if (this.settings.acknowledged) return true;
    const ok = await new Promise<boolean>((resolve) => new ConsentModal(this.app, resolve).open());
    if (ok) {
      this.settings.acknowledged = true;
      await this.saveSettings();
    }
    return ok;
  }

  private workingDir(sourcePath?: string): string | undefined {
    const adapter = this.app.vault.adapter;
    if (!(adapter instanceof FileSystemAdapter)) return undefined;
    const base = adapter.getBasePath();
    if (this.settings.workingDirectory === 'note' && sourcePath) return join(base, dirname(sourcePath));
    return base;
  }

  private start(lang: Language, code: string, sourcePath: string | undefined, onData?: (chunk: string) => void): Run {
    const run = startRun({
      lang,
      code,
      cwd: this.workingDir(sourcePath),
      override: this.settings.commands[lang.id],
      timeoutSec: this.settings.timeoutSec,
      maxChars: this.settings.maxChars,
      onData,
    });
    this.runs.add(run);
    void run.done.then(() => this.runs.delete(run));
    return run;
  }

  /** Editing view: run the block under the cursor, write ```output below it. */
  private async runIntoNote(editor: Editor, sourcePath: string | undefined, lang: Language, code: string, line: number) {
    if (!(await this.confirmed())) return;
    const notice = new Notice(t('notice.running', { language: lang.label }), 0);
    const result = await this.start(lang, code, sourcePath).done;
    notice.hide();
    const text = combined(result, this.settings.maxChars);
    // Re-find the block: the note may have changed while the code ran.
    const fence = fenceAtLine(editor.getValue(), line);
    if (!fence || fence.code !== code) {
      new Notice(t('notice.changed'));
      return;
    }
    const edit = outputEdit(editor.getValue(), fence, text || statusLine(result));
    const end = { line: edit.fromLine, ch: editor.getLine(edit.fromLine).length };
    editor.transaction({
      changes: [edit.atEnd ? { from: end, to: end, text: edit.insert } : { from: { line: edit.fromLine, ch: 0 }, to: { line: edit.toLine, ch: 0 }, text: edit.insert }],
    });
    new Notice(statusLine(result));
  }

  /** Reading view: a Run button on each runnable block, output underneath. */
  private decorate(el: HTMLElement, ctx: MarkdownPostProcessorContext) {
    for (const pre of Array.from(el.querySelectorAll('pre'))) {
      const code = pre.querySelector('code');
      if (!code) continue;
      const name = Array.from(code.classList).find((c) => c.startsWith('language-'))?.slice('language-'.length);
      const lang = name ? languageFor(name) : null;
      if (!lang) continue;

      const bar = createDiv({ cls: 'rcb-bar' });
      pre.insertAdjacentElement('afterend', bar);
      const button = bar.createEl('button', { text: t('button.run'), cls: 'rcb-run', attr: { 'aria-label': t('button.runLabel', { language: lang.label }) } });
      const status = bar.createSpan({ cls: 'rcb-status' });
      const out = bar.createEl('pre', { cls: 'rcb-output' });
      out.hide();

      let current: Run | null = null;
      button.addEventListener('click', () => {
        if (current) {
          current.stop();
          return;
        }
        void (async () => {
          if (!(await this.confirmed())) return;
          out.empty();
          out.hide();
          button.setText(t('button.stop'));
          button.setAttribute('aria-label', t('button.stopLabel', { language: lang.label }));
          status.setText(t('status.running'));
          let shown = 0;
          let hidden = 0;
          current = this.start(lang, code.textContent ?? '', ctx.sourcePath, (chunk) => {
            if (shown >= this.settings.maxChars) {
              hidden += chunk.length;
              return;
            }
            const part = chunk.slice(0, Math.max(0, this.settings.maxChars - shown));
            hidden += chunk.length - part.length;
            shown += part.length;
            out.appendText(part);
            out.show();
          });
          const result = await current.done;
          current = null;
          button.setText(t('button.run'));
          button.setAttribute('aria-label', t('button.runLabel', { language: lang.label }));
          if (hidden > 0) out.appendText(`\n${t('result.dropped', { count: hidden })}`);
          status.setText(statusLine(result));
          status.toggleClass('rcb-failed', !succeeded(result));
        })();
      });
    }
  }
}

class RunCodeBlocksSettingTab extends PluginSettingTab {
  constructor(app: App, private readonly plugin: RunCodeBlocksPlugin) {
    super(app, plugin);
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();
    const s = this.plugin.settings;

    new Setting(containerEl)
      .setName(t('setting.timeLimit.name'))
      .setDesc(t('setting.timeLimit.desc'))
      .addText((t) =>
        t.setValue(String(s.timeoutSec)).onChange(async (v) => {
          const n = Number(v);
          if (!Number.isFinite(n) || n < 0) return;
          s.timeoutSec = n;
          await this.plugin.saveSettings();
        }),
      );

    new Setting(containerEl)
      .setName(t('setting.outputLimit.name'))
      .setDesc(t('setting.outputLimit.desc'))
      .addText((t) =>
        t.setValue(String(s.maxChars)).onChange(async (v) => {
          const n = Math.floor(Number(v));
          if (!Number.isFinite(n) || n < 100) return;
          s.maxChars = n;
          await this.plugin.saveSettings();
        }),
      );

    new Setting(containerEl)
      .setName(t('setting.runIn.name'))
      .setDesc(t('setting.runIn.desc'))
      .addDropdown((d) =>
        d
          .addOption('vault', t('setting.runIn.vault'))
          .addOption('note', t('setting.runIn.note'))
          .setValue(s.workingDirectory)
          .onChange(async (v) => {
            s.workingDirectory = v === 'note' ? 'note' : 'vault';
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl).setName(t('setting.programs')).setHeading();
    containerEl.createEl('p', {
      cls: 'setting-item-description',
      text: t('setting.programsDesc'),
    });
    for (const lang of LANGUAGES) {
      new Setting(containerEl)
        .setName(lang.label)
        .setDesc(t('setting.languageDesc', { fences: lang.aliases.join(', '), command: lang.command }))
        .addText((t) =>
          t
            .setPlaceholder(lang.command)
            .setValue(s.commands[lang.id] ?? '')
            .onChange(async (v) => {
              if (v.trim()) s.commands[lang.id] = v.trim();
              else delete s.commands[lang.id];
              await this.plugin.saveSettings();
            }),
        );
    }
    renderMore(this.containerEl, (el) => new Setting(el));
  }
}

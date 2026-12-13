// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Consent dialog
  'consent.title': 'Run code from your notes?',
  'consent.body': 'Code runs on this computer with your own permissions, exactly as if you had typed it in a terminal. It can read, change or delete files and use the network. Only run code you wrote or trust, including code in notes you got from others.',
  'consent.cancel': 'Cancel',
  'consent.run': 'I understand, run it',

  // Commands and notices
  'command.runBlock': 'Run code block at cursor and insert its output',
  'command.stopAll': 'Stop all running code',
  'notice.running': 'Running {language}…',
  'notice.changed': 'The code block changed while it ran, so the output was not inserted.',

  // Run button
  'button.run': 'Run',
  'button.stop': 'Stop',
  'button.runLabel': 'Run this {language} code',
  'button.stopLabel': 'Stop this {language} code',
  'status.running': 'Running…',

  // Result lines
  'result.timedOut': 'Stopped after {time}: it ran past the time limit.',
  'result.stopped': 'Stopped after {time}.',
  'result.done': 'Done in {time}.',
  'result.signal': 'Ended by {signal} after {time}.',
  'result.aSignal': 'a signal',
  'result.exited': 'Exited with code {code} after {time}.',
  'result.dropped': '… {count} more characters not shown',
  'error.notFound': 'Could not find "{command}". Install it or set its path in the plugin settings.',
  'error.start': 'Could not start "{command}": {message}',
  'error.prepare': 'Could not prepare the run: {message}',

  // Settings
  'setting.timeLimit.name': 'Time limit',
  'setting.timeLimit.desc': 'Seconds before a run is stopped. Zero means no limit.',
  'setting.outputLimit.name': 'Output limit',
  'setting.outputLimit.desc': 'Most characters kept from each of the output and the errors.',
  'setting.runIn.name': 'Run in',
  'setting.runIn.desc': 'The folder the program starts in.',
  'setting.runIn.vault': 'Vault root',
  'setting.runIn.note': 'The note\'s folder',
  'setting.programs': 'Programs',
  'setting.programsDesc': 'Leave blank to use the default. Fill in a full path or extra flags, such as /usr/local/bin/python3 -u.',
  'setting.languageDesc': 'Fences: {fences}. Default: {command}',
} as const;

export default en;

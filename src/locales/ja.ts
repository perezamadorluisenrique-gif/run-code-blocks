import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'consent.title': 'ノートのコードを実行しますか？',
  'consent.body': 'コードはこのコンピューター上で、ターミナルに自分で入力した場合とまったく同じように、あなた自身の権限で実行されます。ファイルの読み取り・変更・削除やネットワークの利用も可能です。自分で書いたコードか信頼できるコードだけを実行してください。他の人から受け取ったノートのコードも同様です。',
  'consent.cancel': 'キャンセル',
  'consent.run': '理解したので実行する',

  'command.runBlock': 'カーソル位置のコードブロックを実行して出力を挿入',
  'command.stopAll': '実行中のコードをすべて停止',
  'notice.running': '{language} を実行中…',
  'notice.changed': '実行中にコードブロックが変更されたため、出力は挿入されませんでした。',

  'button.run': '実行',
  'button.stop': '停止',
  'button.runLabel': 'この {language} コードを実行',
  'button.stopLabel': 'この {language} コードを停止',
  'status.running': '実行中…',

  'result.timedOut': '{time} 後に停止しました: 制限時間を超えました。',
  'result.stopped': '{time} 後に停止しました。',
  'result.done': '{time} で完了しました。',
  'result.signal': '{time} 後に {signal} で終了しました。',
  'result.aSignal': 'シグナル',
  'result.exited': '{time} 後にコード {code} で終了しました。',
  'result.dropped': '… ほか {count} 文字は表示されていません',
  'error.notFound': '「{command}」が見つかりません。インストールするか、プラグインの設定でパスを指定してください。',
  'error.start': '「{command}」を起動できません: {message}',
  'error.prepare': '実行の準備ができませんでした: {message}',

  'setting.timeLimit.name': '制限時間',
  'setting.timeLimit.desc': '実行が停止されるまでの秒数。0 は無制限です。',
  'setting.outputLimit.name': '出力の上限',
  'setting.outputLimit.desc': '出力とエラーのそれぞれについて、保持する最大文字数。',
  'setting.runIn.name': '実行する場所',
  'setting.runIn.desc': 'プログラムが起動するフォルダー。',
  'setting.runIn.vault': '保管庫のルート',
  'setting.runIn.note': 'ノートのフォルダー',
  'setting.programs': 'プログラム',
  'setting.programsDesc': '空欄の場合は既定値を使います。/usr/local/bin/python3 -u のように、フルパスや追加のフラグを入力できます。',
  'setting.languageDesc': 'フェンス: {fences}。既定: {command}',
};

export default ja;

import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'consent.title': '要运行笔记中的代码吗？',
  'consent.body': '代码会以你自己的权限在这台电脑上运行，就像你在终端中输入它一样。它可以读取、修改或删除文件，也可以使用网络。只运行你自己编写或信任的代码，包括从他人处获得的笔记中的代码。',
  'consent.cancel': '取消',
  'consent.run': '我明白了，运行',

  'command.runBlock': '运行光标处的代码块并插入其输出',
  'command.stopAll': '停止所有正在运行的代码',
  'notice.running': '正在运行 {language}…',
  'notice.changed': '代码块在运行期间发生了变化，因此未插入输出。',

  'button.run': '运行',
  'button.stop': '停止',
  'button.runLabel': '运行此 {language} 代码',
  'button.stopLabel': '停止此 {language} 代码',
  'status.running': '运行中…',

  'result.timedOut': '在 {time} 后停止：已超过时间限制。',
  'result.stopped': '在 {time} 后停止。',
  'result.done': '用时 {time} 完成。',
  'result.signal': '在 {time} 后被 {signal} 终止。',
  'result.aSignal': '信号',
  'result.exited': '在 {time} 后以代码 {code} 退出。',
  'result.dropped': '… 另有 {count} 个字符未显示',
  'error.notFound': '找不到“{command}”。请安装它，或在插件设置中设置其路径。',
  'error.start': '无法启动“{command}”：{message}',
  'error.prepare': '无法准备运行：{message}',

  'setting.timeLimit.name': '时间限制',
  'setting.timeLimit.desc': '运行被停止前的秒数。0 表示不限制。',
  'setting.outputLimit.name': '输出限制',
  'setting.outputLimit.desc': '输出和错误信息各自最多保留的字符数。',
  'setting.runIn.name': '运行位置',
  'setting.runIn.desc': '程序启动时所在的文件夹。',
  'setting.runIn.vault': '库根目录',
  'setting.runIn.note': '笔记所在的文件夹',
  'setting.programs': '程序',
  'setting.programsDesc': '留空则使用默认值。可填写完整路径或额外参数，例如 /usr/local/bin/python3 -u。',
  'setting.languageDesc': '代码围栏：{fences}。默认：{command}',
};

export default zh;

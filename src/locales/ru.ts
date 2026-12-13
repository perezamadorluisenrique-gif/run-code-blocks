import type { Messages } from '../i18n.ts';

const ru: Messages = {
  'consent.title': 'Запускать код из ваших заметок?',
  'consent.body': 'Код выполняется на этом компьютере с вашими правами — точно так же, как если бы вы ввели его в терминале. Он может читать, изменять и удалять файлы и использовать сеть. Запускайте только код, который вы написали сами или которому доверяете, включая код в заметках, полученных от других.',
  'consent.cancel': 'Отмена',
  'consent.run': 'Понимаю, запустить',

  'command.runBlock': 'Запустить блок кода под курсором и вставить его вывод',
  'command.stopAll': 'Остановить весь выполняемый код',
  'notice.running': 'Запуск {language}…',
  'notice.changed': 'Блок кода изменился во время выполнения, поэтому вывод не вставлен.',

  'button.run': 'Запустить',
  'button.stop': 'Остановить',
  'button.runLabel': 'Запустить этот код {language}',
  'button.stopLabel': 'Остановить этот код {language}',
  'status.running': 'Выполняется…',

  'result.timedOut': 'Остановлено через {time}: превышен лимит времени.',
  'result.stopped': 'Остановлено через {time}.',
  'result.done': 'Готово за {time}.',
  'result.signal': 'Завершено сигналом {signal} через {time}.',
  'result.aSignal': 'сигнал',
  'result.exited': 'Завершено с кодом {code} через {time}.',
  'result.dropped': '… ещё {count} симв. не показано',
  'error.notFound': 'Не удалось найти «{command}». Установите его или укажите путь в настройках плагина.',
  'error.start': 'Не удалось запустить «{command}»: {message}',
  'error.prepare': 'Не удалось подготовить запуск: {message}',

  'setting.timeLimit.name': 'Лимит времени',
  'setting.timeLimit.desc': 'Секунд до остановки запуска. Ноль — без ограничения.',
  'setting.outputLimit.name': 'Лимит вывода',
  'setting.outputLimit.desc': 'Максимум символов, сохраняемых отдельно из вывода и из ошибок.',
  'setting.runIn.name': 'Запускать в',
  'setting.runIn.desc': 'Папка, в которой запускается программа.',
  'setting.runIn.vault': 'Корень хранилища',
  'setting.runIn.note': 'Папка заметки',
  'setting.programs': 'Программы',
  'setting.programsDesc': 'Оставьте пустым, чтобы использовать значение по умолчанию. Укажите полный путь или дополнительные флаги, например /usr/local/bin/python3 -u.',
  'setting.languageDesc': 'Метки блока: {fences}. По умолчанию: {command}',
};

export default ru;

import type { Messages } from '../i18n.ts';

const de: Messages = {
  'consent.title': 'Code aus deinen Notizen ausführen?',
  'consent.body': 'Code wird mit deinen eigenen Berechtigungen auf diesem Computer ausgeführt, genau so, als hättest du ihn in ein Terminal getippt. Er kann Dateien lesen, ändern oder löschen und das Netzwerk nutzen. Führe nur Code aus, den du selbst geschrieben hast oder dem du vertraust, auch bei Code in Notizen von anderen.',
  'consent.cancel': 'Abbrechen',
  'consent.run': 'Verstanden, ausführen',

  'command.runBlock': 'Codeblock an der Cursorposition ausführen und Ausgabe einfügen',
  'command.stopAll': 'Gesamten laufenden Code stoppen',
  'notice.running': '{language} wird ausgeführt…',
  'notice.changed': 'Der Codeblock hat sich während der Ausführung geändert, daher wurde die Ausgabe nicht eingefügt.',

  'button.run': 'Ausführen',
  'button.stop': 'Stoppen',
  'button.runLabel': 'Diesen {language}-Code ausführen',
  'button.stopLabel': 'Diesen {language}-Code stoppen',
  'status.running': 'Läuft…',

  'result.timedOut': 'Nach {time} gestoppt: Das Zeitlimit wurde überschritten.',
  'result.stopped': 'Nach {time} gestoppt.',
  'result.done': 'Fertig in {time}.',
  'result.signal': 'Nach {time} durch {signal} beendet.',
  'result.aSignal': 'ein Signal',
  'result.exited': 'Nach {time} mit Code {code} beendet.',
  'result.dropped': '… {count} weitere Zeichen nicht angezeigt',
  'error.notFound': '„{command}“ wurde nicht gefunden. Installiere es oder lege seinen Pfad in den Plugin-Einstellungen fest.',
  'error.start': '„{command}“ konnte nicht gestartet werden: {message}',
  'error.prepare': 'Die Ausführung konnte nicht vorbereitet werden: {message}',

  'setting.timeLimit.name': 'Zeitlimit',
  'setting.timeLimit.desc': 'Sekunden, bevor ein Lauf gestoppt wird. Null bedeutet kein Limit.',
  'setting.outputLimit.name': 'Ausgabelimit',
  'setting.outputLimit.desc': 'Höchstzahl der Zeichen, die von der Ausgabe und von den Fehlern jeweils behalten werden.',
  'setting.runIn.name': 'Ausführen in',
  'setting.runIn.desc': 'Der Ordner, in dem das Programm startet.',
  'setting.runIn.vault': 'Tresor-Stammordner',
  'setting.runIn.note': 'Der Ordner der Notiz',
  'setting.programs': 'Programme',
  'setting.programsDesc': 'Leer lassen, um den Standard zu verwenden. Gib einen vollständigen Pfad oder zusätzliche Optionen an, etwa /usr/local/bin/python3 -u.',
  'setting.languageDesc': 'Fences: {fences}. Standard: {command}',
};

export default de;

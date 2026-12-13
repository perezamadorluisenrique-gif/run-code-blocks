import type { Messages } from '../i18n.ts';

const es: Messages = {
  'consent.title': '¿Ejecutar el código de tus notas?',
  'consent.body': 'El código se ejecuta en este equipo con tus propios permisos, exactamente como si lo hubieras escrito en una terminal. Puede leer, modificar o eliminar archivos y usar la red. Ejecuta solo código que hayas escrito o en el que confíes, incluido el de notas que te hayan dado otras personas.',
  'consent.cancel': 'Cancelar',
  'consent.run': 'Lo entiendo, ejecutar',

  'command.runBlock': 'Ejecutar el bloque de código en el cursor e insertar su salida',
  'command.stopAll': 'Detener todo el código en ejecución',
  'notice.running': 'Ejecutando {language}…',
  'notice.changed': 'El bloque de código cambió mientras se ejecutaba, así que no se insertó la salida.',

  'button.run': 'Ejecutar',
  'button.stop': 'Detener',
  'button.runLabel': 'Ejecutar este código {language}',
  'button.stopLabel': 'Detener este código {language}',
  'status.running': 'Ejecutando…',

  'result.timedOut': 'Detenido tras {time}: superó el límite de tiempo.',
  'result.stopped': 'Detenido tras {time}.',
  'result.done': 'Terminado en {time}.',
  'result.signal': 'Terminado por {signal} tras {time}.',
  'result.aSignal': 'una señal',
  'result.exited': 'Terminó con el código {code} tras {time}.',
  'result.dropped': '… {count} caracteres más sin mostrar',
  'error.notFound': 'No se encontró «{command}». Instálalo o indica su ruta en los ajustes del plugin.',
  'error.start': 'No se pudo iniciar «{command}»: {message}',
  'error.prepare': 'No se pudo preparar la ejecución: {message}',

  'setting.timeLimit.name': 'Límite de tiempo',
  'setting.timeLimit.desc': 'Segundos antes de detener una ejecución. Cero significa sin límite.',
  'setting.outputLimit.name': 'Límite de salida',
  'setting.outputLimit.desc': 'Máximo de caracteres que se conservan de la salida y de los errores, por separado.',
  'setting.runIn.name': 'Ejecutar en',
  'setting.runIn.desc': 'La carpeta en la que se inicia el programa.',
  'setting.runIn.vault': 'Raíz de la bóveda',
  'setting.runIn.note': 'La carpeta de la nota',
  'setting.programs': 'Programas',
  'setting.programsDesc': 'Déjalo en blanco para usar el valor por defecto. Escribe una ruta completa o indicadores adicionales, como /usr/local/bin/python3 -u.',
  'setting.languageDesc': 'Etiquetas: {fences}. Por defecto: {command}',
};

export default es;

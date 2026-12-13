import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'consent.title': 'Executar o código das suas notas?',
  'consent.body': 'O código é executado neste computador com as suas próprias permissões, exatamente como se você o tivesse digitado em um terminal. Ele pode ler, alterar ou apagar arquivos e usar a rede. Execute apenas código que você escreveu ou em que confia, inclusive o de notas recebidas de outras pessoas.',
  'consent.cancel': 'Cancelar',
  'consent.run': 'Entendi, executar',

  'command.runBlock': 'Executar o bloco de código no cursor e inserir a saída',
  'command.stopAll': 'Parar todo o código em execução',
  'notice.running': 'Executando {language}…',
  'notice.changed': 'O bloco de código mudou durante a execução, então a saída não foi inserida.',

  'button.run': 'Executar',
  'button.stop': 'Parar',
  'button.runLabel': 'Executar este código {language}',
  'button.stopLabel': 'Parar este código {language}',
  'status.running': 'Executando…',

  'result.timedOut': 'Parado após {time}: passou do limite de tempo.',
  'result.stopped': 'Parado após {time}.',
  'result.done': 'Concluído em {time}.',
  'result.signal': 'Encerrado por {signal} após {time}.',
  'result.aSignal': 'um sinal',
  'result.exited': 'Encerrado com o código {code} após {time}.',
  'result.dropped': '… mais {count} caracteres não exibidos',
  'error.notFound': 'Não foi possível encontrar "{command}". Instale-o ou defina o caminho nas configurações do plugin.',
  'error.start': 'Não foi possível iniciar "{command}": {message}',
  'error.prepare': 'Não foi possível preparar a execução: {message}',

  'setting.timeLimit.name': 'Limite de tempo',
  'setting.timeLimit.desc': 'Segundos antes de uma execução ser parada. Zero significa sem limite.',
  'setting.outputLimit.name': 'Limite de saída',
  'setting.outputLimit.desc': 'Máximo de caracteres mantidos da saída e dos erros, separadamente.',
  'setting.runIn.name': 'Executar em',
  'setting.runIn.desc': 'A pasta em que o programa inicia.',
  'setting.runIn.vault': 'Raiz do cofre',
  'setting.runIn.note': 'A pasta da nota',
  'setting.programs': 'Programas',
  'setting.programsDesc': 'Deixe em branco para usar o padrão. Preencha um caminho completo ou opções extras, como /usr/local/bin/python3 -u.',
  'setting.languageDesc': 'Cercas: {fences}. Padrão: {command}',
};

export default ptBR;

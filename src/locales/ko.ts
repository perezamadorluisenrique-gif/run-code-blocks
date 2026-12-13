import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'consent.title': '노트의 코드를 실행할까요?',
  'consent.body': '코드는 터미널에 직접 입력한 것과 똑같이 사용자 본인의 권한으로 이 컴퓨터에서 실행됩니다. 파일을 읽고, 바꾸고, 삭제할 수 있으며 네트워크도 사용할 수 있습니다. 직접 작성했거나 신뢰하는 코드만 실행하세요. 다른 사람에게 받은 노트의 코드도 마찬가지입니다.',
  'consent.cancel': '취소',
  'consent.run': '이해했습니다. 실행',

  'command.runBlock': '커서 위치의 코드 블록을 실행하고 출력 삽입',
  'command.stopAll': '실행 중인 모든 코드 중지',
  'notice.running': '{language} 실행 중…',
  'notice.changed': '실행 중에 코드 블록이 바뀌어 출력을 삽입하지 않았습니다.',

  'button.run': '실행',
  'button.stop': '중지',
  'button.runLabel': '이 {language} 코드 실행',
  'button.stopLabel': '이 {language} 코드 중지',
  'status.running': '실행 중…',

  'result.timedOut': '{time} 후 중지됨: 시간 제한을 넘었습니다.',
  'result.stopped': '{time} 후 중지됨.',
  'result.done': '{time} 만에 완료됨.',
  'result.signal': '{time} 후 {signal}로 종료됨.',
  'result.aSignal': '시그널',
  'result.exited': '{time} 후 코드 {code}(으)로 종료됨.',
  'result.dropped': '… {count}자 더 있으나 표시되지 않음',
  'error.notFound': '"{command}"을(를) 찾을 수 없습니다. 설치하거나 플러그인 설정에서 경로를 지정하세요.',
  'error.start': '"{command}"을(를) 시작할 수 없습니다: {message}',
  'error.prepare': '실행을 준비하지 못했습니다: {message}',

  'setting.timeLimit.name': '시간 제한',
  'setting.timeLimit.desc': '실행이 중지되기까지의 시간(초). 0은 제한 없음입니다.',
  'setting.outputLimit.name': '출력 제한',
  'setting.outputLimit.desc': '출력과 오류 각각에서 유지할 최대 글자 수.',
  'setting.runIn.name': '실행 위치',
  'setting.runIn.desc': '프로그램이 시작되는 폴더.',
  'setting.runIn.vault': '보관함 루트',
  'setting.runIn.note': '노트가 있는 폴더',
  'setting.programs': '프로그램',
  'setting.programsDesc': '비워 두면 기본값을 사용합니다. /usr/local/bin/python3 -u처럼 전체 경로나 추가 플래그를 입력하세요.',
  'setting.languageDesc': '펜스: {fences}. 기본값: {command}',
};

export default ko;

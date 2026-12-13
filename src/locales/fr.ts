import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'consent.title': 'Exécuter le code de vos notes ?',
  'consent.body': 'Le code s\'exécute sur cet ordinateur avec vos propres autorisations, exactement comme si vous l\'aviez saisi dans un terminal. Il peut lire, modifier ou supprimer des fichiers et utiliser le réseau. N\'exécutez que du code que vous avez écrit ou en lequel vous avez confiance, y compris celui de notes reçues d\'autres personnes.',
  'consent.cancel': 'Annuler',
  'consent.run': 'Je comprends, exécuter',

  'command.runBlock': 'Exécuter le bloc de code au curseur et insérer sa sortie',
  'command.stopAll': 'Arrêter tout le code en cours d\'exécution',
  'notice.running': 'Exécution de {language}…',
  'notice.changed': 'Le bloc de code a changé pendant son exécution, la sortie n\'a donc pas été insérée.',

  'button.run': 'Exécuter',
  'button.stop': 'Arrêter',
  'button.runLabel': 'Exécuter ce code {language}',
  'button.stopLabel': 'Arrêter ce code {language}',
  'status.running': 'En cours d\'exécution…',

  'result.timedOut': 'Arrêté après {time} : la limite de temps a été dépassée.',
  'result.stopped': 'Arrêté après {time}.',
  'result.done': 'Terminé en {time}.',
  'result.signal': 'Terminé par {signal} après {time}.',
  'result.aSignal': 'un signal',
  'result.exited': 'Terminé avec le code {code} après {time}.',
  'result.dropped': '… {count} caractères de plus non affichés',
  'error.notFound': 'Impossible de trouver « {command} ». Installez-le ou indiquez son chemin dans les réglages du plugin.',
  'error.start': 'Impossible de démarrer « {command} » : {message}',
  'error.prepare': 'Impossible de préparer l\'exécution : {message}',

  'setting.timeLimit.name': 'Limite de temps',
  'setting.timeLimit.desc': 'Secondes avant l\'arrêt d\'une exécution. Zéro signifie aucune limite.',
  'setting.outputLimit.name': 'Limite de sortie',
  'setting.outputLimit.desc': 'Nombre maximal de caractères conservés pour la sortie et pour les erreurs, séparément.',
  'setting.runIn.name': 'Exécuter dans',
  'setting.runIn.desc': 'Le dossier dans lequel le programme démarre.',
  'setting.runIn.vault': 'Racine du coffre',
  'setting.runIn.note': 'Le dossier de la note',
  'setting.programs': 'Programmes',
  'setting.programsDesc': 'Laissez vide pour utiliser la valeur par défaut. Saisissez un chemin complet ou des options supplémentaires, comme /usr/local/bin/python3 -u.',
  'setting.languageDesc': 'Balises : {fences}. Par défaut : {command}',
};

export default fr;

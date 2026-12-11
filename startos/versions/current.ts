import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.5:28',
  releaseNotes: {
    en_US:
      'Public Pool stops without waiting for a running health check to finish.',
    es_ES:
      'Public Pool se detiene sin esperar a que termine una comprobación de estado en curso.',
    de_DE:
      'Public Pool wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.',
    pl_PL:
      'Public Pool zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.',
    fr_FR:
      'Public Pool s’arrête sans attendre la fin d’une vérification d’état en cours.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})

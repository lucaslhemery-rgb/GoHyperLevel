import type { Catalog } from '../registry';

/** French – the project's stored files on the project profile (pages/ProjectFiles.tsx). */
export default {
  Dateien: 'Fichiers',
  '{n} Dateien': { one: '{n} fichier', other: '{n} fichiers' },
  Gelöscht: 'Fichier supprimé',
  Herunterladen: 'Télécharger',
  Löschen: 'Supprimer',
  '„{path}“ endgültig löschen?': 'Supprimer définitivement « {path} » ?',
  'Noch keine Dateien. Claude legt hier Anweisungen und Wissensdateien eines Claude-Projekts oder Dateien aus einem Repo ab (MCP: ghl_import_claude_project, ghl_upload_files).':
    "Aucun fichier pour l'instant. Claude range ici les instructions et les fichiers de connaissances d'un projet Claude, ou des fichiers d'un dépôt (MCP : ghl_import_claude_project, ghl_upload_files).",
} satisfies Catalog;

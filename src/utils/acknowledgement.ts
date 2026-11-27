import {
  ApplicationEntry,
  CitizenProfile,
  DocumentId,
  Language,
  Scheme,
} from '../types/app';
import { TRANSLATIONS } from '../i18n';

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function generateDemoReferenceNumber(): string {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `JS-DEMO-${year}-${randomDigits}`;
}

/**
 * Downscales uploaded local images into lightweight JPEG thumbnails so
 * real phone photos preview crisply inside browser localStorage.
 */
export function createCompressedThumbnail(file: File): Promise<string | undefined> {
  return new Promise((resolve) => {
    if (!file.type.startsWith('image/')) {
      resolve(undefined);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const maxDim = 360;
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          resolve(undefined);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
        URL.revokeObjectURL(objectUrl);
        resolve(dataUrl);
      } catch {
        URL.revokeObjectURL(objectUrl);
        resolve(undefined);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(undefined);
    };

    img.src = objectUrl;
  });
}

export function getUploadedDocSummaryLines(
  requiredDocIds: DocumentId[],
  documents: Partial<Record<DocumentId, { fileName: string; fileSize: number }>>,
  language: Language
): string[] {
  const t = TRANSLATIONS[language];
  return requiredDocIds.map((id) => {
    const d = documents[id];
    return d
      ? `${t.documents.docs[id].name}: ${d.fileName} (${formatBytes(d.fileSize)})`
      : `${t.documents.docs[id].name}: ${t.documents.pendingLabel}`;
  });
}

export function downloadDemoAcknowledgement(
  citizen: CitizenProfile,
  scheme: Scheme,
  application: ApplicationEntry,
  language: Language,
  uploadedDocNames: string[]
): void {
  const t = TRANSLATIONS[language];
  const statusInfo = t.applications.statuses[application.status];
  const formattedDate = new Date(application.submittedAt || application.startedAt).toLocaleString(
    language === 'en' ? 'en-IN' : language === 'mr' ? 'mr-IN' : 'hi-IN',
    {
      dateStyle: 'medium',
      timeStyle: 'short',
    }
  );

  const content = [
    '============================================================',
    'JANSAHAYAK — SIMULATED DEMO ACKNOWLEDGEMENT RECEIPT',
    t.meta.tagline,
    '============================================================',
    '',
    `NOTICE: ${t.meta.independentNotice}`,
    '',
    `${t.applications.demoIdLabel}: ${application.referenceNumber}`,
    `${t.applications.appliedDateLabel}: ${formattedDate}`,
    `${t.applications.statusLabel}: ${statusInfo.label}`,
    `${t.applications.nextActionLabel}: ${statusInfo.nextAction}`,
    '',
    '--- CITIZEN PROFILE (DEMO) ---',
    `${t.profileMenu.name}: ${citizen.name}`,
    `${t.profileMenu.state}: ${citizen.state}`,
    `${t.profileMenu.district}: ${citizen.district}`,
    `${t.profileMenu.village}: ${citizen.villageOrArea}`,
    `${t.profileMenu.phone}: ${citizen.phone}`,
    `${t.applications.receiptModal.schemeLabel}: ${scheme.title[language]} (${scheme.code})`,
    `Official Reference Portal: ${scheme.officialSourceUrl}`,
    '',
    '--- ATTACHED DEMO DOCUMENTS ---',
    ...(uploadedDocNames.length > 0
      ? uploadedDocNames.map((doc, idx) => `${idx + 1}. ${doc}`)
      : ['No documents attached']),
    '',
    '============================================================',
    'DISCLAIMER: This is a simulated acknowledgement generated',
    'locally for hackathon demonstration purposes only. It has NOT',
    'been submitted to any official government authority.',
    '============================================================',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${application.referenceNumber}-demo-receipt.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

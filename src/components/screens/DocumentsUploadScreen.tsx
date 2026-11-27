import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  FileImage,
  FilePlus2,
  FileText,
  RefreshCw,
  ShieldAlert,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { DocumentId, Language, Scheme, UploadedDocument } from '../../types/app';
import { formatSchemeTitle, SCHEMES } from '../../data/schemes';
import { TRANSLATIONS } from '../../i18n';
import { createCompressedThumbnail, formatBytes } from '../../utils/acknowledgement';
import { AccessibleModal } from '../ui/AccessibleModal';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { ListenButton } from '../ui/ListenButton';

interface DocumentsUploadScreenProps {
  language: Language;
  simpleMode: boolean;
  selectedSchemeId: string;
  documents: Partial<Record<DocumentId, UploadedDocument>>;
  onSelectScheme: (schemeId: string) => void;
  onUploadDocument: (doc: UploadedDocument) => void;
  onRemoveDocument: (id: DocumentId) => void;
  onToggleQualityWarning: (id: DocumentId, warning: boolean) => void;
  onLoadAllSamples: (docIds: DocumentId[]) => void;
  onSaveDraftAndViewApps: (schemeId: string) => void;
  onSubmitDemoApplication: (schemeId: string) => void;
}

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
]);
const ALLOWED_EXTENSIONS = /\.(pdf|jpe?g|png)$/i;

export const DocumentsUploadScreen: React.FC<DocumentsUploadScreenProps> = ({
  language,
  simpleMode,
  selectedSchemeId,
  documents,
  onSelectScheme,
  onUploadDocument,
  onRemoveDocument,
  onToggleQualityWarning,
  onLoadAllSamples,
  onSaveDraftAndViewApps,
  onSubmitDemoApplication,
}) => {
  const t = TRANSLATIONS[language];
  const [dragOverId, setDragOverId] = useState<DocumentId | null>(null);
  const [uploadProgress, setUploadProgress] = useState<
    Partial<Record<DocumentId, number>>
  >({});
  const [errors, setErrors] = useState<Partial<Record<DocumentId, string>>>({});
  const [missingAlert, setMissingAlert] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [previewDocId, setPreviewDocId] = useState<DocumentId | null>(null);
  const [confirmRemoveId, setConfirmRemoveId] = useState<DocumentId | null>(null);

  const timersRef = useRef<number[]>([]);
  const fileInputRefs = useRef<Partial<Record<DocumentId, HTMLInputElement | null>>>(
    {}
  );

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const selectedScheme: Scheme =
    SCHEMES.find((s) => s.id === selectedSchemeId) || SCHEMES[0];
  const requiredDocs = selectedScheme.requiredDocs;

  const readyCount = requiredDocs.filter(
    (id) => Boolean(documents[id]) && !documents[id]?.qualityWarning
  ).length;
  const blurryCount = requiredDocs.filter(
    (id) => Boolean(documents[id]?.qualityWarning)
  ).length;
  const completionPct = Math.round((readyCount / requiredDocs.length) * 100);
  const allReady = readyCount === requiredDocs.length;

  const simulateLocalUpload = (doc: UploadedDocument) => {
    setErrors((prev) => ({ ...prev, [doc.id]: undefined }));
    setMissingAlert(false);
    setUploadProgress((prev) => ({ ...prev, [doc.id]: 30 }));

    const t1 = window.setTimeout(() => {
      setUploadProgress((prev) => ({ ...prev, [doc.id]: 75 }));
    }, 110);

    const t2 = window.setTimeout(() => {
      setUploadProgress((prev) => ({ ...prev, [doc.id]: 100 }));
      onUploadDocument(doc);
      const t3 = window.setTimeout(() => {
        setUploadProgress((prev) => {
          const next = { ...prev };
          delete next[doc.id];
          return next;
        });
      }, 180);
      timersRef.current.push(t3);
    }, 280);

    timersRef.current.push(t1, t2);
  };

  const handleFileSelected = async (id: DocumentId, file: File | null) => {
    if (!file) return;

    const validType =
      ALLOWED_MIME_TYPES.has(file.type.toLowerCase()) ||
      ALLOWED_EXTENSIONS.test(file.name);

    if (!validType) {
      setErrors((prev) => ({ ...prev, [id]: t.documents.invalidTypeError }));
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setErrors((prev) => ({ ...prev, [id]: t.documents.sizeLimitError }));
      return;
    }

    const previewDataUrl = await createCompressedThumbnail(file);

    simulateLocalUpload({
      id,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type || 'application/pdf',
      uploadedAt: new Date().toISOString(),
      isSampleDemo: false,
      previewDataUrl,
      qualityWarning: false,
    });
  };

  const handleUseSample = (id: DocumentId) => {
    const sampleMeta = t.documents.docs[id];
    const isJpg = sampleMeta.sampleFile.endsWith('.jpg');
    const isPng = sampleMeta.sampleFile.endsWith('.png');
    simulateLocalUpload({
      id,
      fileName: sampleMeta.sampleFile,
      fileSize: isPng ? 168400 : isJpg ? 342100 : 256000,
      fileType: isPng
        ? 'image/png'
        : isJpg
        ? 'image/jpeg'
        : 'application/pdf',
      uploadedAt: new Date().toISOString(),
      isSampleDemo: true,
      qualityWarning: false,
    });
  };

  const handleDemoSubmit = () => {
    if (!allReady) {
      setMissingAlert(true);
      return;
    }
    if (!consentChecked) {
      setConsentError(true);
      return;
    }
    setMissingAlert(false);
    setConsentError(false);
    onSubmitDemoApplication(selectedScheme.id);
  };

  const previewDoc = previewDocId ? documents[previewDocId] : undefined;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-[32px] font-medium tracking-[-0.015em] leading-[1.18] text-[#26343B]">
            {t.documents.heading}
          </h1>
          <p className="text-sm text-[#68777B] max-w-2xl">
            {t.documents.subtitle}
          </p>
        </div>

        <ListenButton
          text={`${t.documents.heading}. ${t.documents.subtitle}`}
          language={language}
          listenLabel={t.accessibility.listen}
          stopLabel={t.accessibility.stopListening}
        />
      </div>

      {/* Scheme Switcher + Safe Demo Privacy Notice */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-white rounded-xl border border-[#E6EBE5] p-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-[#68777B]">
              {t.documents.schemeSelectLabel}
            </span>
            <select
              value={selectedScheme.id}
              onChange={(e) => onSelectScheme(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E6EBE5] bg-[#F5F7F2] text-sm font-semibold text-[#26343B]"
            >
              {SCHEMES.map((s) => (
                <option key={s.id} value={s.id}>
                  {formatSchemeTitle(s, language)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="lg:col-span-7 bg-white rounded-xl border border-[#21865D]/30 p-4 flex items-start gap-3">
          <ShieldAlert
            className="w-5 h-5 text-[#21865D] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-[#26343B] leading-relaxed font-medium">
            {t.documents.privacyNotice}
          </p>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sticky Summary */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-[#E6EBE5] p-5 space-y-4 lg:sticky lg:top-20">
          <div className="flex items-end justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#26343B]">
                {t.documents.summaryTitle}
              </h2>
              <p className="text-xs font-semibold text-[#21865D] tabular-nums mt-0.5">
                {t.documents.uploadedCount
                  .replace('{count}', String(readyCount))
                  .replace('{total}', String(requiredDocs.length))}
              </p>
            </div>
            <span className="text-2xl font-semibold text-[#173B35] tabular-nums">
              {completionPct}%
            </span>
          </div>

          <div className="h-2 rounded-full bg-[#F5F7F2] overflow-hidden border border-[#E6EBE5]">
            <div
              className={`h-full w-full origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                blurryCount > 0 ? 'bg-[#F2B544]' : 'bg-[#21865D]'
              }`}
              style={{ transform: `scaleX(${completionPct / 100})` }}
            />
          </div>

          {blurryCount > 0 && (
            <p className="text-xs font-bold text-amber-800 inline-flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {t.documents.blurryCount.replace('{count}', String(blurryCount))}
              </span>
            </p>
          )}

          <ul className="divide-y divide-[#E6EBE5]">
            {requiredDocs.map((id) => {
              const doc = documents[id];
              const isBlurry = Boolean(doc?.qualityWarning);
              const isReady = Boolean(doc) && !isBlurry;
              return (
                <li
                  key={id}
                  className="py-2.5 flex items-center justify-between gap-2 text-xs"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    {isBlurry ? (
                      <AlertTriangle
                        className="w-4 h-4 text-amber-700 shrink-0"
                        aria-hidden="true"
                      />
                    ) : isReady ? (
                      <CheckCircle2
                        className="w-4 h-4 text-[#21865D] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Clock
                        className="w-4 h-4 text-[#68777B] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`truncate ${
                        isReady
                          ? 'font-bold text-[#26343B]'
                          : 'text-[#68777B]'
                      }`}
                    >
                      {t.documents.docs[id].name}
                    </span>
                  </span>
                  <span
                    className={`font-bold shrink-0 ${
                      isBlurry
                        ? 'text-amber-800'
                        : isReady
                        ? 'text-[#21865D]'
                        : 'text-[#68777B]'
                    }`}
                  >
                    {isBlurry
                      ? t.documents.needsFixLabel
                      : isReady
                      ? t.documents.uploadedLabel
                      : t.documents.pendingLabel}
                  </span>
                </li>
              );
            })}
          </ul>

          {readyCount < requiredDocs.length && (
            <button
              type="button"
              onClick={() => {
                setMissingAlert(false);
                setErrors({});
                onLoadAllSamples(requiredDocs);
              }}
              className="w-full h-11 px-4 rounded-lg bg-[#F5F7F2] hover:bg-[#E6EBE5] border border-[#E6EBE5] text-xs font-medium text-[#173B35] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <FilePlus2 className="w-4 h-4 text-[#68777B]" strokeWidth={1.5} aria-hidden="true" />
              <span>
                {t.documents.loadAllSamplesBtn.replace(
                  '{count}',
                  String(requiredDocs.length)
                )}
              </span>
            </button>
          )}
        </aside>

        {/* Right Document Cards + Submission */}
        <div className="lg:col-span-8 space-y-4">
          {requiredDocs.map((id) => {
            const docMeta = t.documents.docs[id];
            const uploaded = documents[id];
            const progress = uploadProgress[id];
            const errorMsg = errors[id];
            const isDragging = dragOverId === id;
            const isBlurry = Boolean(uploaded?.qualityWarning);

            return (
              <div
                key={id}
                className={`bg-white rounded-2xl border p-5 space-y-3.5 transition-colors ${
                  isBlurry
                    ? 'border-amber-400'
                    : uploaded
                    ? 'border-[#21865D]/60'
                    : isDragging
                    ? 'border-[#173B35] bg-[#F5F7F2]'
                    : 'border-[#E6EBE5]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-[#26343B]">
                        {docMeta.name}
                      </h3>
                      {uploaded && !isBlurry && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-[#21865D] text-xs font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.documents.uploadedLabel}</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#26343B]">
                      <span className="font-semibold text-[#173B35]">
                        {t.documents.whyNeededLabel}:
                      </span>{' '}
                      {simpleMode ? docMeta.simpleHint : docMeta.whyNeeded}
                    </p>
                  </div>
                </div>

                <input
                  ref={(el) => {
                    fileInputRefs.current[id] = el;
                  }}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  className="sr-only"
                  aria-label={docMeta.name}
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    void handleFileSelected(id, file);
                    e.target.value = '';
                  }}
                />

                {/* Upload Progress */}
                {typeof progress === 'number' && (
                  <div className="rounded-xl bg-[#F5F7F2] border border-[#E6EBE5] p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-[#26343B]">
                      <span>{t.documents.uploadingText}</span>
                      <span className="tabular-nums">{progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#E6EBE5] overflow-hidden">
                      <div
                        className="h-full w-full origin-left bg-[#21865D] transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{ transform: `scaleX(${progress / 100})` }}
                      />
                    </div>
                  </div>
                )}

                {/* Uploaded File State */}
                {uploaded && typeof progress !== 'number' && (
                  <div className="space-y-2.5">
                    <div
                      className={`rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isBlurry
                          ? 'bg-amber-50 border-amber-300'
                          : 'bg-[#F5F7F2] border-[#E6EBE5]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {uploaded.previewDataUrl ? (
                          <img
                            src={uploaded.previewDataUrl}
                            alt={uploaded.fileName}
                            className={`w-12 h-12 rounded-lg object-cover border border-[#E6EBE5] shrink-0 ${
                              isBlurry ? 'blur-[1.5px] opacity-80' : ''
                            }`}
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-white border border-[#E6EBE5] flex items-center justify-center shrink-0">
                            {uploaded.fileType.includes('image') ? (
                              <FileImage
                                className="w-5 h-5 text-[#21865D]"
                                aria-hidden="true"
                              />
                            ) : (
                              <FileText
                                className="w-5 h-5 text-[#173B35]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#26343B] truncate">
                            {uploaded.fileName}
                          </p>
                          <p className="text-xs text-[#68777B] tabular-nums">
                            {formatBytes(uploaded.fileSize)} ·{' '}
                            {uploaded.isSampleDemo
                              ? t.documents.sampleTag
                              : t.documents.localTag}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setPreviewDocId(id)}
                          className="h-9 px-3 rounded-lg bg-white border border-[#E6EBE5] hover:bg-[#F5F7F2] text-xs font-medium text-[#173B35] inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                          <span>{t.documents.previewBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => fileInputRefs.current[id]?.click()}
                          className="h-9 px-3 rounded-lg bg-white border border-[#E6EBE5] hover:bg-[#F5F7F2] text-xs font-medium text-[#26343B] inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <RefreshCw className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                          <span>{t.documents.replaceBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmRemoveId(id)}
                          className="h-9 px-3 rounded-lg bg-white border border-red-200 hover:bg-red-50 text-xs font-medium text-red-700 inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                          <span>{t.documents.removeBtn}</span>
                        </button>
                      </div>
                    </div>

                    {isBlurry ? (
                      <div
                        role="alert"
                        className="rounded-xl bg-amber-50 border border-amber-300 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-2.5 text-xs text-amber-950">
                          <AlertTriangle
                            className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="font-semibold">{t.documents.blurAlertTitle}</p>
                            <p className="mt-0.5 opacity-90">
                              {t.documents.blurAlertDesc}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleQualityWarning(id, false)}
                          className="h-9 px-3.5 rounded-lg bg-[#173B35] text-white text-xs font-medium shrink-0 cursor-pointer"
                        >
                          {t.documents.fixBlurBtn}
                        </button>
                      </div>
                    ) : (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => onToggleQualityWarning(id, true)}
                          className="text-[11px] font-semibold text-[#68777B] hover:text-[#173B35] hover:underline cursor-pointer"
                        >
                          {t.documents.testBlurBtn}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Drag & Drop Upload Zone */}
                {!uploaded && typeof progress !== 'number' && (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOverId(id);
                    }}
                    onDragLeave={() => setDragOverId(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragOverId(null);
                      const file = e.dataTransfer.files?.[0] || null;
                      void handleFileSelected(id, file);
                    }}
                    className={`rounded-xl border-2 border-dashed p-5 text-center space-y-3 transition-colors ${
                      isDragging
                        ? 'border-[#21865D] bg-[#F5F7F2]'
                        : 'border-[#E6EBE5] bg-[#F5F7F2]/60 hover:border-[#21865D]'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <UploadCloud
                        className="w-6 h-6 text-[#21865D]"
                        aria-hidden="true"
                      />
                      <p className="text-xs sm:text-sm font-semibold text-[#26343B]">
                        {t.documents.dragDropPrompt}
                      </p>
                      <p className="text-[11px] text-[#68777B]">
                        {t.documents.formatsHint}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => fileInputRefs.current[id]?.click()}
                        className="h-10 px-4 rounded-lg bg-[#173B35] hover:bg-[#112C27] text-white text-xs sm:text-sm font-medium cursor-pointer"
                      >
                        {t.documents.uploadBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUseSample(id)}
                        className="h-10 px-4 rounded-lg bg-white border border-[#E6EBE5] hover:border-[#21865D] text-[#26343B] text-xs sm:text-sm font-medium cursor-pointer"
                      >
                        {t.documents.sampleBtn}
                      </button>
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 flex items-start gap-2 text-xs text-red-900"
                  >
                    <AlertCircle
                      className="w-4 h-4 text-red-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Submit Demo Application Card */}
          <div className="bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-[#26343B]">
              {t.documents.consentSectionTitle}
            </h2>

            {missingAlert && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-red-900"
              >
                <AlertCircle
                  className="w-4 h-4 text-red-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{t.documents.missingAlert}</span>
              </div>
            )}

            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] cursor-pointer">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => {
                  setConsentError(false);
                  setConsentChecked(e.target.checked);
                }}
                className="mt-0.5 w-5 h-5 rounded accent-[#173B35] shrink-0 cursor-pointer"
              />
              <span className="text-xs sm:text-sm text-[#26343B] font-medium leading-relaxed">
                {t.documents.consentText}
              </span>
            </label>

            {consentError && (
              <p role="alert" className="text-xs font-semibold text-red-700">
                {t.documents.consentError}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleDemoSubmit}
                className="flex-1 h-12 px-6 rounded-lg bg-[#173B35] hover:bg-[#112C27] text-white font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.documents.submitDemoCta}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSaveDraftAndViewApps(selectedScheme.id)}
                className="h-12 px-5 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-[#26343B] font-medium text-sm cursor-pointer"
              >
                {t.documents.saveToAppsCta}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Document Preview Modal */}
      <AccessibleModal
        isOpen={Boolean(previewDocId && previewDoc)}
        onClose={() => setPreviewDocId(null)}
        labelledBy="doc-preview-title"
        maxWidthClass="max-w-md"
      >
        {previewDocId && previewDoc && (
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2
                id="doc-preview-title"
                className="text-base font-bold text-[#26343B]"
              >
                {t.documents.previewModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setPreviewDocId(null)}
                aria-label={t.common.close}
                className="w-9 h-9 rounded-lg border border-[#E6EBE5] flex items-center justify-center text-[#68777B] hover:bg-[#F5F7F2] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] p-4 text-center space-y-2.5">
              {previewDoc.previewDataUrl ? (
                <img
                  src={previewDoc.previewDataUrl}
                  alt={previewDoc.fileName}
                  className={`mx-auto max-h-64 rounded-lg object-contain border border-[#E6EBE5] ${
                    previewDoc.qualityWarning ? 'blur-[2px]' : ''
                  }`}
                />
              ) : (
                <div className="py-8 flex flex-col items-center gap-2">
                  <FileText className="w-10 h-10 text-[#173B35]" aria-hidden="true" />
                  <p className="text-sm font-bold text-[#26343B]">
                    {t.documents.docs[previewDocId].name}
                  </p>
                </div>
              )}
              <p className="text-xs font-semibold text-[#26343B] break-all">
                {previewDoc.fileName} ({formatBytes(previewDoc.fileSize)})
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPreviewDocId(null)}
              className="w-full min-h-[44px] rounded-xl bg-[#173B35] text-white text-sm font-semibold cursor-pointer"
            >
              {t.common.close}
            </button>
          </div>
        )}
      </AccessibleModal>

      {/* Confirm Remove Document Dialog */}
      <ConfirmDialog
        isOpen={Boolean(confirmRemoveId)}
        title={t.documents.confirmDeleteTitle}
        message={t.documents.confirmDeleteBody}
        confirmLabel={t.documents.removeBtn}
        cancelLabel={t.common.cancel}
        onCancel={() => setConfirmRemoveId(null)}
        onConfirm={() => {
          if (confirmRemoveId) {
            setErrors((prev) => ({ ...prev, [confirmRemoveId]: undefined }));
            onRemoveDocument(confirmRemoveId);
          }
          setConfirmRemoveId(null);
        }}
      />
    </div>
  );
};

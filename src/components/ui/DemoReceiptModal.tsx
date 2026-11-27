import React from 'react';
import { CheckCircle2, Download, Printer, ShieldAlert, X } from 'lucide-react';
import {
  ApplicationEntry,
  CitizenProfile,
  DocumentId,
  Language,
  Scheme,
  UploadedDocument,
} from '../../types/app';
import { formatSchemeTitle } from '../../data/schemes';
import { TRANSLATIONS } from '../../i18n';
import {
  downloadDemoAcknowledgement,
  formatBytes,
  getUploadedDocSummaryLines,
} from '../../utils/acknowledgement';
import { BrandEmblem } from '../BrandEmblem';
import { AccessibleModal } from './AccessibleModal';

interface DemoReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  citizen: CitizenProfile;
  scheme: Scheme;
  application: ApplicationEntry;
  documents: Partial<Record<DocumentId, UploadedDocument>>;
}

export const DemoReceiptModal: React.FC<DemoReceiptModalProps> = ({
  isOpen,
  onClose,
  language,
  citizen,
  scheme,
  application,
  documents,
}) => {
  const t = TRANSLATIONS[language];
  const formattedDate = new Date(
    application.submittedAt || application.startedAt
  ).toLocaleString(
    language === 'en' ? 'en-IN' : language === 'mr' ? 'mr-IN' : 'hi-IN',
    { dateStyle: 'medium', timeStyle: 'short' }
  );

  const statusInfo = t.applications.statuses[application.status];
  const docSummaryLines = getUploadedDocSummaryLines(
    scheme.requiredDocs,
    documents,
    language
  );

  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="demo-receipt-title"
      maxWidthClass="max-w-2xl"
    >
      <div className="p-5 md:p-6 space-y-4 print-only-clean">
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E6EBE5] pb-3">
          <div className="flex items-center gap-3">
            <BrandEmblem className="w-9 h-9 shrink-0" />
            <div>
              <h2
                id="demo-receipt-title"
                className="text-base md:text-lg font-bold text-[#26343B]"
              >
                JANSAHAYAK · {t.applications.receiptModal.title}
              </h2>
              <p className="text-xs text-[#68777B]">{t.meta.tagline}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="no-print w-9 h-9 rounded-lg border border-[#E6EBE5] flex items-center justify-center text-[#68777B] hover:bg-[#F5F7F2] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Independent Prototype Notice */}
        <div className="rounded-xl bg-[#F5F7F2] border border-[#E6EBE5] px-3.5 py-2.5 flex items-start gap-2">
          <ShieldAlert
            className="w-4 h-4 text-[#173B35] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs text-[#26343B] font-medium leading-relaxed">
            {t.meta.independentNotice}
          </p>
        </div>

        {/* Forest Green Reference Box */}
        <div className="rounded-xl bg-[#173B35] text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-[#F2B544]">
              {t.applications.demoIdLabel}
            </p>
            <p className="text-xl md:text-2xl font-bold font-mono-tabular tracking-wide">
              {application.referenceNumber}
            </p>
          </div>
          <div className="text-left sm:text-right space-y-1">
            <p className="text-[11px] text-white/75">
              {t.applications.simulatedBadge}
            </p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 text-xs font-semibold">
              <CheckCircle2
                className="w-3.5 h-3.5 text-[#4ADE80]"
                aria-hidden="true"
              />
              <span>{statusInfo.label}</span>
            </span>
          </div>
        </div>

        {/* Applicant & Scheme Grid */}
        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-[#F5F7F2] rounded-xl border border-[#E6EBE5] p-4 text-xs md:text-sm">
          <div>
            <dt className="text-[11px] text-[#68777B]">
              {t.applications.receiptModal.applicantLabel}
            </dt>
            <dd className="font-bold text-[#26343B] mt-0.5">{citizen.name}</dd>
          </div>
          <div>
            <dt className="text-[11px] text-[#68777B]">{t.profileMenu.phone}</dt>
            <dd className="font-semibold font-mono-tabular text-[#26343B] mt-0.5">
              {citizen.phone}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-[#68777B]">{t.profileMenu.state}</dt>
            <dd className="font-semibold text-[#26343B] mt-0.5">
              {citizen.district}, {citizen.state}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-[#68777B]">{t.profileMenu.village}</dt>
            <dd className="font-semibold text-[#26343B] mt-0.5">
              {citizen.villageOrArea}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-[#68777B]">
              {t.applications.receiptModal.schemeLabel}
            </dt>
            <dd className="font-bold text-[#173B35] mt-0.5">
              {formatSchemeTitle(scheme, language)}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-[#68777B]">
              {t.applications.receiptModal.submittedLabel}
            </dt>
            <dd className="font-semibold text-[#26343B] mt-0.5 tabular-nums">
              {formattedDate}
            </dd>
          </div>
        </dl>

        {/* Attached Documents List */}
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wide text-[#68777B]">
            {t.applications.receiptModal.docsLabel}
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {scheme.requiredDocs.map((id) => {
              const doc = documents[id];
              return (
                <li
                  key={id}
                  className="rounded-lg border border-[#E6EBE5] bg-white px-3 py-2 flex flex-col gap-0.5 text-xs"
                >
                  <span className="font-semibold text-[#26343B] truncate">
                    {t.documents.docs[id].name}
                  </span>
                  <span className="text-[#68777B] tabular-nums truncate">
                    {doc
                      ? `${doc.fileName} (${formatBytes(doc.fileSize)})`
                      : t.documents.pendingLabel}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Sticky Actions */}
        <div className="no-print sticky bottom-0 bg-white pt-3 pb-1 border-t border-[#E6EBE5] flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex-1 min-h-[44px] px-4 py-2 rounded-lg bg-[#173B35] hover:bg-[#112C27] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.applications.actions.printReceipt}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              downloadDemoAcknowledgement(
                citizen,
                scheme,
                application,
                language,
                docSummaryLines
              )
            }
            className="min-h-[44px] px-4 py-2 rounded-lg bg-[#21865D] hover:bg-[#1A6E4C] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.applications.actions.downloadTxt}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-[#26343B] font-semibold text-sm cursor-pointer"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </AccessibleModal>
  );
};

import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { AccessibleModal } from './AccessibleModal';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  tone?: 'danger' | 'primary';
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
  tone = 'danger',
}) => {
  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onCancel}
      labelledBy="confirm-dialog-title"
      maxWidthClass="max-w-md"
    >
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2
                id="confirm-dialog-title"
                className="text-base font-medium text-[#26343B]"
              >
                {title}
              </h2>
              <p className="text-sm text-[#68777B] leading-relaxed">{message}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label={cancelLabel}
            className="w-9 h-9 rounded-lg border border-[#E6EBE5] flex items-center justify-center text-[#68777B] hover:bg-[#F5F7F2] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-4 py-2 rounded-lg border border-[#E6EBE5] bg-white hover:bg-[#F5F7F2] text-sm font-semibold text-[#26343B] cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold text-white cursor-pointer ${
              tone === 'danger'
                ? 'bg-red-700 hover:bg-red-800'
                : 'bg-[#173B35] hover:bg-[#112C27]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </AccessibleModal>
  );
};

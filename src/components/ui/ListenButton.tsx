import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Language } from '../../types/app';

interface ListenButtonProps {
  text: string;
  language: Language;
  listenLabel: string;
  stopLabel: string;
  variant?: 'light' | 'dark';
  className?: string;
}

const SPEECH_LANG_MAP: Record<Language, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
};

export const ListenButton: React.FC<ListenButtonProps> = ({
  text,
  language,
  listenLabel,
  stopLabel,
  variant = 'light',
  className = '',
}) => {
  const [speaking, setSpeaking] = useState(false);
  const supported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  useEffect(() => {
    return () => {
      if (supported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [supported, language, text]);

  if (!supported) {
    return null;
  }

  const handleToggle = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = SPEECH_LANG_MAP[language];
      utterance.rate = 0.94;

      const voices = window.speechSynthesis.getVoices();
      const targetPrefix = SPEECH_LANG_MAP[language].slice(0, 2).toLowerCase();
      const matchedVoice =
        voices.find((v) => v.lang.toLowerCase() === SPEECH_LANG_MAP[language].toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeaking(false);
    }
  };

  const styleClasses =
    variant === 'dark'
      ? speaking
        ? 'bg-[#F2B544] text-[#173B35] border-[#F2B544]'
        : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
      : speaking
      ? 'bg-[#173B35] text-white border-[#173B35]'
      : 'bg-[#F5F7F2] hover:bg-[#E6EBE5] text-[#173B35] border-[#E6EBE5]';

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={speaking}
      aria-label={speaking ? stopLabel : listenLabel}
      className={`no-print inline-flex items-center gap-2 min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.98] cursor-pointer shrink-0 whitespace-nowrap ${styleClasses} ${className}`}
    >
      {speaking ? (
        <VolumeX className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Volume2 className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      )}
      <span>{speaking ? stopLabel : listenLabel}</span>
    </button>
  );
};

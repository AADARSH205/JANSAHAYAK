import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  PhoneCall,
  Search,
  Sparkles,
} from 'lucide-react';
import { Language } from '../../types/app';
import { GLOSSARY_TERMS, SIMPLIFY_EXAMPLES } from '../../data/glossary';
import { TRANSLATIONS } from '../../i18n';
import { ListenButton } from '../ui/ListenButton';

interface HelpSupportScreenProps {
  language: Language;
  defaultPhone: string;
}

export const HelpSupportScreen: React.FC<HelpSupportScreenProps> = ({
  language,
  defaultPhone,
}) => {
  const t = TRANSLATIONS[language];
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [topic, setTopic] = useState('');
  const [phone, setPhone] = useState(defaultPhone);
  const [supportSent, setSupportSent] = useState(false);
  const [supportError, setSupportError] = useState(false);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (item) =>
        item.term[language].toLowerCase().includes(q) ||
        item.term.en.toLowerCase().includes(q) ||
        item.meaning[language].toLowerCase().includes(q)
    );
  }, [glossaryQuery, language]);

  const handleSubmitSupport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || phone.trim().length < 10) {
      setSupportError(true);
      return;
    }
    setSupportError(false);
    setSupportSent(true);
    setTopic('');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#26343B]">
          {t.help.heading}
        </h1>
        <p className="text-sm text-[#68777B] max-w-2xl">{t.help.subtitle}</p>
      </div>

      {/* Standout Feature: JanSahayak Simplify */}
      <section className="bg-white rounded-2xl border border-[#21865D]/40 p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F5F7F2] border border-[#E6EBE5] text-xs font-bold text-[#173B35]">
              <Sparkles className="w-3.5 h-3.5 text-[#21865D]" aria-hidden="true" />
              <span>JanSahayak Simplify</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#26343B] pt-1">
              {t.help.simplifyTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#68777B]">
              {t.help.simplifySubtitle}
            </p>
          </div>
        </div>

        <div className="space-y-3.5">
          {SIMPLIFY_EXAMPLES.map((pair) => (
            <div
              key={pair.id}
              className="rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
            >
              <div className="md:col-span-5 rounded-lg bg-white border border-[#E6EBE5] p-3 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#68777B]">
                  {t.help.beforeLabel}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#26343B]">
                  {pair.complex[language]}
                </p>
              </div>

              <div
                className="hidden md:flex md:col-span-1 justify-center text-[#21865D]"
                aria-hidden="true"
              >
                <ArrowRight className="w-5 h-5" />
              </div>

              <div className="md:col-span-6 rounded-lg bg-emerald-50/70 border border-emerald-200 p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[#173B35]">
                    {t.help.afterLabel}
                  </p>
                  <ListenButton
                    text={pair.simple[language]}
                    language={language}
                    listenLabel={t.accessibility.listen}
                    stopLabel={t.accessibility.stopListening}
                  />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#173B35]">
                  {pair.simple[language]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Searchable Glossary */}
      <section className="bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpenCheck className="w-5 h-5 text-[#21865D]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#26343B]">
              {t.help.glossaryTitle}
            </h2>
          </div>

          <div className="relative sm:w-72">
            <Search
              className="w-4 h-4 text-[#68777B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={t.help.glossarySearchPlaceholder}
              aria-label={t.help.glossarySearchPlaceholder}
              className="w-full min-h-[42px] pl-9 pr-3 py-1.5 rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] text-xs sm:text-sm text-[#26343B]"
            />
          </div>
        </div>

        {filteredGlossary.length === 0 ? (
          <p className="text-sm text-[#68777B] py-4">{t.help.glossaryEmpty}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredGlossary.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#173B35]">
                    {item.term[language]}
                  </h3>
                  <ListenButton
                    text={`${item.term[language]}. ${item.meaning[language]}. ${item.example[language]}`}
                    language={language}
                    listenLabel={t.accessibility.listen}
                    stopLabel={t.accessibility.stopListening}
                  />
                </div>
                <p className="text-xs sm:text-sm text-[#26343B] leading-relaxed">
                  {item.meaning[language]}
                </p>
                <p className="text-xs text-[#68777B]">
                  {item.example[language]}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* FAQs + Citizen Assistance Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#26343B]">{t.help.faqsTitle}</h2>
          <div className="space-y-2.5">
            {t.help.faqs.map((faq, idx) => {
              const open = openFaqIdx === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(open ? null : idx)}
                    aria-expanded={open}
                    className="w-full px-4 py-3 text-left flex items-center justify-between gap-2 text-sm font-bold text-[#26343B] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {open ? (
                      <ChevronUp className="w-4 h-4 text-[#68777B] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#68777B] shrink-0" />
                    )}
                  </button>
                  {open && (
                    <div className="px-4 pb-3.5 pt-2 bg-white border-t border-[#E6EBE5] text-xs sm:text-sm text-[#68777B] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 bg-white rounded-2xl border border-[#E6EBE5] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-[#21865D]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#26343B]">
              {t.help.supportTitle}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#68777B]">{t.help.supportDesc}</p>

          <div className="rounded-xl bg-[#F5F7F2] border border-[#E6EBE5] p-3.5 space-y-1 text-xs text-[#26343B]">
            <p className="font-bold text-[#173B35]">{t.help.helplineInfo}</p>
            <p>{t.help.hoursInfo}</p>
            <p className="text-[#68777B]">{t.help.cscInfo}</p>
          </div>

          {supportSent ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-2.5 text-sm text-[#173B35]">
              <CheckCircle2
                className="w-5 h-5 text-[#21865D] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{t.help.supportSuccess}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmitSupport} className="space-y-3">
              <textarea
                rows={3}
                value={topic}
                onChange={(e) => {
                  setSupportError(false);
                  setTopic(e.target.value);
                }}
                placeholder={t.help.callbackTopicPlaceholder}
                className="w-full rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] p-3 text-sm text-[#26343B]"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  setSupportError(false);
                  setPhone(e.target.value);
                }}
                placeholder={t.help.callbackPhonePlaceholder}
                className="w-full min-h-[44px] rounded-xl border border-[#E6EBE5] bg-[#F5F7F2] px-3 py-2 text-sm font-mono-tabular text-[#26343B]"
              />
              {supportError && (
                <p role="alert" className="text-xs font-semibold text-red-700">
                  {t.help.supportError}
                </p>
              )}
              <button
                type="submit"
                className="w-full min-h-[46px] rounded-xl bg-[#173B35] hover:bg-[#112C27] text-white text-sm font-semibold cursor-pointer"
              >
                {t.help.submitSupportBtn}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};

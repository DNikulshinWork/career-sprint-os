import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Database,
  HelpCircle,
  CheckCircle2,
  TriangleAlert,
  GitBranch
} from 'lucide-react';
import { verifiedFacts, knownDiscrepancies } from '../data/verifiedFacts';
import {
  trackBSummary,
  trackBDecisions,
  trackBBoundaries,
  trackBAllowed,
  openQuestions
} from '../data/parallelTrack';

type Section = 'facts' | 'discrepancies' | 'track';

/**
 * Экран «Факты и трек B»: чем можно подкреплять отклик и где документы расходятся.
 *
 * Смысл раздела — не мотивация, а сверка: цифра без источника не идёт в резюме,
 * а параллельный коммерческий трек виден там же, где план поиска работы.
 */
export const RealityCheck: React.FC = () => {
  const [section, setSection] = useState<Section>('facts');

  const sections: { id: Section; label: string; icon: typeof Database; count: number }[] = [
    { id: 'facts', label: 'Проверяемые цифры', icon: Database, count: verifiedFacts.length },
    { id: 'discrepancies', label: 'Расхождения', icon: TriangleAlert, count: knownDiscrepancies.length },
    { id: 'track', label: 'Трек B: продукт', icon: GitBranch, count: trackBDecisions.length + openQuestions.length }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Факты и трек B</h2>
            <p className="text-sm text-slate-400 mt-1 max-w-3xl">
              Здесь только то, что можно проверить командой или документом с датой. Цифру без источника
              в резюме и в отклик не берём: на собеседовании её проверят первым же вопросом.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {sections.map((s) => {
            const Icon = s.icon;
            const isActive = section === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{s.label}</span>
                <span className="font-mono text-[11px] text-slate-500">{s.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {section === 'facts' && (
        <div className="grid gap-3">
          {verifiedFacts.map((fact) => (
            <div key={fact.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="text-sm text-slate-400">{fact.label}</div>
                <div className="font-mono text-[11px] text-slate-500">на {fact.asOf}</div>
              </div>
              <div className="font-mono text-base font-semibold text-emerald-400 mt-1">{fact.value}</div>
              {fact.note && <p className="text-xs text-slate-400 mt-2">{fact.note}</p>}
              <p className="text-[11px] text-slate-500 mt-2 flex items-start gap-1.5">
                <Database className="w-3 h-3 mt-0.5 shrink-0" />
                <span>Источник: {fact.source}</span>
              </p>
            </div>
          ))}
        </div>
      )}

      {section === 'discrepancies' && (
        <div className="grid gap-3">
          {knownDiscrepancies.map((item, index) => (
            <div key={index} className="bg-slate-900 border border-amber-500/25 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-amber-400 text-sm font-semibold">
                <TriangleAlert className="w-4 h-4" />
                <span>{item.where}</span>
              </div>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex gap-2">
                  <dt className="text-slate-500 shrink-0 w-28 shrink-0 text-[11px] uppercase tracking-wide pt-0.5">Говорим</dt>
                  <dd className="text-slate-300">{item.says}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-slate-500 shrink-0 w-28 shrink-0 text-[11px] uppercase tracking-wide pt-0.5">На самом деле</dt>
                  <dd className="text-slate-300">{item.fact}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-slate-500 shrink-0 w-28 shrink-0 text-[11px] uppercase tracking-wide pt-0.5">Что сделать</dt>
                  <dd className="text-emerald-300">{item.action}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      )}

      {section === 'track' && (
        <div className="space-y-4">
          <div className="bg-slate-900 border border-cyan-500/25 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-cyan-300 text-sm font-semibold">
              <GitBranch className="w-4 h-4" />
              <span>Параллельный трек, который приоритетнее бирж</span>
            </div>
            <p className="text-sm text-slate-300 mt-2">{trackBSummary}</p>
            <p className="text-[11px] text-slate-500 mt-2">
              Источник: <code className="font-mono">~/projects/sandbox/product/STATE.md</code>, 22.11.2026
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Уже решено
            </h3>
            <div className="mt-3 space-y-3">
              {trackBDecisions.map((d) => (
                <div key={d.area} className="border-l-2 border-slate-700 pl-3">
                  <div className="text-xs uppercase tracking-wide text-slate-500">{d.area}</div>
                  <div className="text-sm text-slate-200 mt-0.5">{d.decision}</div>
                  <div className="text-xs text-slate-400 mt-1">→ {d.consequence}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 border border-red-500/25 rounded-2xl p-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-400" /> Границы: что нельзя
            </h3>
            <ul className="mt-3 space-y-2">
              {trackBBoundaries.map((rule, index) => (
                <li key={index} className="text-sm text-slate-300 flex gap-2">
                  <span className="text-red-400 font-mono shrink-0">×</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-800">
              <h4 className="text-xs uppercase tracking-wide text-slate-500">Что при этом можно</h4>
              <ul className="mt-2 space-y-2">
                {trackBAllowed.map((rule, index) => (
                  <li key={index} className="text-sm text-slate-300 flex gap-2">
                    <span className="text-emerald-400 font-mono shrink-0">✓</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-900 border border-amber-500/25 rounded-2xl p-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-amber-400" /> Открытые вопросы
            </h3>
            <div className="mt-3 space-y-3">
              {openQuestions.map((q, index) => (
                <div key={index} className="border-l-2 border-amber-500/40 pl-3">
                  <div className="text-sm text-slate-200">{q.question}</div>
                  <div className="text-xs text-slate-400 mt-1">{q.why}</div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-3">
              Ни один из этих вопросов не решён ни в кокпите, ни в выжимке по карьере — значит и план
              опираться на них не может.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useMemo } from 'react';
import { DOMAINS, MODULES, REPO_URL, isInDomain, notesUrl } from './catalog';
import { translations, Language } from './i18n';
import type { Question } from './types';

interface HomeProps {
  lang: Language;
  questions: Question[];
  history: Record<string, { selected: string[]; isCorrect: boolean }>;
  onStart: (filter?: { module?: string; domain?: string }) => void;
}

export const Home: React.FC<HomeProps> = ({ lang, questions, history, onStart }) => {
  const t = translations[lang];
  const answeredIds = Object.keys(history);
  const number = new Intl.NumberFormat(lang);

  const domainStats = useMemo(
    () =>
      DOMAINS.map(({ id }) => {
        const inDomain = questions.filter(q => isInDomain(q.domain, id));
        return { total: inDomain.length, answered: inDomain.filter(q => history[q.id]).length };
      }),
    [questions, history]
  );

  return (
    <main className="home">
      <section className="home-intro">
        <div className="home-pitch">
          <h1>{t.homeTitle}</h1>
          <p>{t.homeLead}</p>
          <div className="home-actions">
            <button className="nav-tool-btn btn-primary-action home-cta" onClick={() => onStart()}>
              {answeredIds.length > 0 ? t.homeContinue : t.homeStart}
            </button>
            <a className="home-link" href={`${REPO_URL}/tree/main/notes/${lang}`}>{t.homeReadNotes}</a>
          </div>
        </div>

        <div className="home-domains">
          <h2>{t.homeDomainsTitle}</h2>
          <ul>
            {DOMAINS.map((domain, i) => (
              <li key={domain.id}>
                <button onClick={() => onStart({ domain: domain.id })}>
                  <span className="home-domain-name">{t.domainNames[domain.id]}</span>
                  <span className="home-domain-weight">{t.percent(domain.weight)}</span>
                  <span className="home-domain-bar" aria-hidden="true">
                    <span style={{ width: `${(domain.weight / DOMAINS[0].weight) * 100}%` }} />
                  </span>
                  <span className="home-domain-count">
                    {questions.length > 0
                      ? t.homeAnswered(number.format(domainStats[i].answered), number.format(domainStats[i].total))
                      : t.loading}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="home-note">{t.homeDomainsNote}</p>
        </div>
      </section>

      <section className="home-modules">
        <h2>{t.homeModulesTitle}</h2>
        <ul>
          {MODULES.map(module => {
            const answered = answeredIds.filter(id => id.startsWith(`mod${Number(module.id)}-`)).length;
            return (
              <li key={module.id}>
                <div className="home-module-text">
                  <h3>{t.moduleInfo[module.id].title}</h3>
                  <p>{t.moduleInfo[module.id].desc}</p>
                </div>
                <span className="home-module-progress">
                  {t.homeAnswered(number.format(answered), number.format(module.count))}
                </span>
                <div className="home-module-actions">
                  <button className="nav-tool-btn" onClick={() => onStart({ module: module.id })}>
                    {t.homePractice}
                    <span className="sr-only">: {t.moduleInfo[module.id].title}</span>
                  </button>
                  <a className="home-link" href={notesUrl(lang, module.folder)}>
                    {t.homeNotes}
                    <span className="sr-only">: {t.moduleInfo[module.id].title}</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="home-details">
        <h2>{t.homeDetailsTitle}</h2>
        <dl>
          {t.homeDetails.map(({ term, desc }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{desc}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
};

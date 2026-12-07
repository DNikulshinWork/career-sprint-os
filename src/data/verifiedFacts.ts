/**
 * Проверяемые факты о профиле и о том, где цифры расходятся.
 *
 * Правило простое: то, что считается по API, здесь не запоминают, а берут из источника
 * с датой. Вписанные руками цифры устаревают молча — на dnikulshin.ru это уже проходили:
 * описание сайта и профиль GitHub расходились с фактом, поэтому сайт считает цифры
 * при каждой сборке (`src/services/github/stats.ts`).
 *
 * Использование: цитаты для резюме, отклика и питча. Если цифры нужны свежие — пересобери
 * сайт и возьми оттуда, а не отсюда.
 */

export interface VerifiedFact {
  id: string;
  label: string;
  value: string;
  source: string;
  asOf: string;
  note?: string;
}

export const verifiedFacts: VerifiedFact[] = [
  {
    id: 'public-repos',
    label: 'Публичных репозиториев (без форков)',
    value: '35',
    source: 'GitHub API через сборку dnikulshin.github.io (`src/services/github/stats.ts`)',
    asOf: '07.12.2026',
    note: 'Пересчитывается при каждой сборке сайта. Вписывать руками не нужно и вредно.'
  },
  {
    id: 'with-actions',
    label: 'Из них с GitHub Actions',
    value: '17',
    source: 'то же',
    asOf: '07.12.2026',
    note: 'Наличие workflow-файла, а не «настроен CI у всех».'
  },
  {
    id: 'with-tests',
    label: 'Из них с тестами',
    value: '17',
    source: 'то же',
    asOf: '07.12.2026',
    note: 'Определяется по путям файлов тестов. Покрытие не измерялось — так и говорить.'
  },
  {
    id: 'total-repos',
    label: 'Репозиториев в двух аккаунтах (DNikulshin + DNikulshinWork)',
    value: '124, из них 118 своих, 69 приватных',
    source: '`~/projects/sandbox/product/EXPERTISE.md` (разбор по GitHub API)',
    asOf: '22.11.2026'
  },
  {
    id: 'code-volume',
    label: 'Объём кода по разобранным 83 репозиториям',
    value: 'TypeScript 5,84 МБ · JavaScript 4,02 МБ · HTML 0,5 МБ',
    source: '`~/projects/sandbox/product/EXPERTISE.md`',
    asOf: '22.11.2026',
    note: 'Сумма байт по деревьям файлов; 35 репозиториев автоматически не разобраны.'
  },
  {
    id: 'migration',
    label: 'Перенос репозиториев между аккаунтами',
    value: '61 из 61 перенесён, набор ветвей и тегов совпадает по SHA',
    source: 'handoff портфеля, `.handoff-portfolio-2026-12-07.md`',
    asOf: '07.12.2026',
    note: 'Не перенесены `adm-notebook`, `home-codespaces` (трогались позже), `smetiq`, `ed-nextjs-tree` — решения не было.'
  },
  {
    id: 'flagships-alive',
    label: 'Флагманы живые',
    value: 'corporate-transport и docbrain — последний коммит 09.11.2026',
    source: 'GitHub API (`/repos/{owner}/{repo}/commits`)',
    asOf: '07.12.2026',
    note: 'Дата коммита — единственное доказательство «проект не заброшен». Скриншот README не считается.'
  }
];

export interface Discrepancy {
  where: string;
  says: string;
  fact: string;
  action: string;
}

/** Расхождения, которые видно за десять секунд и которые ломают доверие на собеседовании. */
export const knownDiscrepancies: Discrepancy[] = [
  {
    where: 'Шапка этого кокпита',
    says: '«Опыт 3+ года»',
    fact: 'В выжимке по карьере (2026-12) — «3,5+ года», в резюме цифра не зафиксирована',
    action: 'Выбрать одну цифру и поправить везде: кокпит, сайт, резюме, профиль GitHub'
  },
  {
    where: 'Позиционирование',
    says: '«Fullstack (Node.js/React/NestJS) & AI Integrator»',
    fact: 'На сайте — «Fullstack-разработчик», в выжимке — «Fullstack & AI Systems Engineer»',
    action: 'Один титул на все площадки; разные титулы читаются как разные люди'
  },
  {
    where: 'Резюме и аудит репозиториев',
    says: '«RAG на FastAPI, pgvector, LangChain» (docbrain)',
    fact: 'В `docbrain` LangChain нет: FastAPI + OpenRouter + pgvector (`backend/requirements.txt`)',
    action: 'Убрать LangChain. На интервью спросят про его API и про то, где именно он в пайплайне'
  },
  {
    where: 'Воронка вакансий в этом кокпите',
    says: 'Четыре заявки: SkyFleet, B2B DocuAI, Digital Core, Fintech Solutions',
    fact: 'Это демо-сид из `src/App.tsx`, реальных откликов не было',
    action: 'Не засчитывать в прогресс; очистить перед первым настоящим откликом'
  },
  {
    where: 'Упаковка GitHub (спринт 1)',
    says: 'README `corporate-transport` и `docbrain` не оформлены — задачи `s1-2`, `s1-3` открыты',
    fact: 'Оба репозитория менялись 09.11.2026, то есть работа шла, но статус в кокпите с 26.09 не двигался',
    action: 'Проверить README глазами и либо закрыть задачи, либо записать, чего в них не хватает'
  }
];

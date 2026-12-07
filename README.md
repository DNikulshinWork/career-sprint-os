# 🚀 CareerSprint OS — Менторский Кокпит Fullstack & AI

Интерактивная карьерная операционная система, пошаговый спринт-план, HR-стратегия, CRM воронка вакансий и тренажер собеседований для перехода на удаленную Fullstack разработку (NestJS / Next.js 15 / React / TypeScript + AI Integrations).

[![Deploy to GitHub Pages](https://github.com/DNikulshinWork/career-sprint-os/actions/workflows/deploy.yml/badge.svg)](https://github.com/DNikulshinWork/career-sprint-os/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-brightgreen)](https://dnikulshinwork.github.io/career-sprint-os/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 🌟 Ключевые возможности

1. **Спринт-План (Roadmap на 6 Спринтов / 12 Недель):**
   - Интерактивный трекинг перехода от первого Part-time дохода (50 000 – 120 000 ₽/мес) до устойчивой Full-time удаленки (220 000 – 280 000+ ₽/мес).
   - Чек-листы задач, дедлайны, артефакты, фильтры и сохранение прогресса в `localStorage`.

2. **Аудит Резюме 2.0 & GitHub Showcase:**
   - Детальный разбор слабых мест резюме с готовыми заменами по стандарту автономного Product Fullstack инженера.
   - Аудит репозиториев (`corporate-transport`, `docbrain`, `scan-agent`, `support-ticketing-system`).
   - Скрипты ответа на каверзные вопросы HR (возраст 41 год, переход, частичная занятость).

3. **Генератор Питчей и Холодных Писем:**
   - Персонализированные шаблоны для Telegram-аутрича к СТО и фаундерам студий, B2B продаж RAG-систем и сопроводительных писем на HH.ru / Хабр Карьере.
   - Каталог проверенных Telegram-каналов с прямыми контактами нанимателей.

4. **CRM Воронка Вакансий (Job Kanban):**
   - Управление циклом отклика: *В бэклоге → Отклик отправлен → Скрининг HR → Техническое интервью → Оффер*.

5. **Тренажер Техинтервью (Hard Skills Flashcards):**
   - База каверзных вопросов по Event Loop, жизненному циклу NestJS, React 19 / Server Actions в Next.js 15, индексам PostgreSQL, pgvector HNSW vs IVFFlat и System Design.

6. **Финансовый Калькулятор Перехода:**
   - Расчет часовой ставки, чистой прибыли после налога самозанятого (6% НПД), подушки безопасности и индекса готовности к безопасному переходу на Full-time.

7. **Факты и трек B (`src/data/verifiedFacts.ts`, `src/data/parallelTrack.ts`):**
   - Проверяемые цифры профиля с источником и датой, а не из памяти: 35 публичных репозиториев,
     17 с Actions, 17 с тестами (сборка сайта 07.12.2026).
   - Расхождения, которые ломают доверие на собеседовании: «3+ / 3,5+ года», три разных титула,
    LangChain, которого нет в `docbrain`, и демо-заявки в воронке.
   - Параллельный коммерческий трек B (свой service desk, пилот 150 000 ₽) с его границами:
     что нельзя делать на времени и данных работодателя и какие вопросы ещё не решены.

---

## 📌 Источник правды

Кокпит — план, а не источник фактов. Если план и реальность разошлись, правда — в этих файлах:

| Что | Где |
| --- | --- |
| Цифры про открытый код | сборка `dnikulshin.github.io` (`src/services/github/stats.ts`) и `src/data/verifiedFacts.ts` |
| Коммерческий трек B (продукт, цены, юридика) | `~/projects/sandbox/product/STATE.md`, `TRACK-B-COMMERCIAL.md` |
| Состав и объём кодовой базы | `~/projects/sandbox/product/EXPERTISE.md` |
| Задачи по репозиториям портфеля | `~/projects/.workspace/reports/tasks/latest.md` |

Демо-данные: заявки в `src/App.tsx` (`initialApplications`) — пример для интерфейса, а не реальные
отклики; перед первым настоящим откликом их надо очистить, иначе прогресс в воронке врёт.

---

## 🛠 Технологический стек

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Motion, Lucide React
- **Bundler & Tooling:** Vite 8, ES2022
- **CI/CD:** GitHub Actions (автоматический деплой на GitHub Pages)

---

## 💻 Локальный запуск

```bash
# Клонирование репозитория
git clone https://github.com/DNikulshinWork/career-sprint-os.git
cd career-sprint-os

# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev

# Сборка production билда
npm run build
```

---

## 👤 Автор

**Дмитрий Никульшин**
- GitHub: [@DNikulshin](https://github.com/DNikulshin) & [@DNikulshinWork](https://github.com/DNikulshinWork)
- Telegram: [@nikulshin_dev](https://t.me/nikulshin_dev)
- Портфолио: [dnikulshin.github.io](https://dnikulshin.github.io)

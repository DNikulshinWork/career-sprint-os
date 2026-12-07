import { Sprint } from '../types';

export const initialSprints: Sprint[] = [
  {
    id: 1,
    title: 'Спринт 1: Репозиционирование, Упаковка и Фундамент',
    subtitle: 'Превращаем опыт в убойное предложение для работодателей и заказчиков',
    duration: '2 недели (Недели 1–2)',
    goal: 'Сформировать продающее резюме без признаков «пет-проектов», упаковать топ-3 репозитория на GitHub с демо и схемами, настроить аккаунты на ключевых платформах.',
    status: 'in_progress',
    keyMetric: '3 оформленных репозитория с Live Demo + 2 версии резюме (HH/Хабр) + профиль в Telegram/LinkedIn',
    mentorTip: 'Главная ошибка разработчиков после 40 — выглядеть как неуверенный «джуниор-перебежчик». Твой реальный статус — зрелый, автономный Fullstack инженер, который берет бизнес-задачу и под ключ доводит до продакшна без нянек и лишней бюрократии. Мы переименовываем «фриланс/собственные проекты» в «B2B-разработка заказных сервисов и инфраструктуры».',
    tasks: [
      {
        id: 's1-1',
        title: 'Ребрендинг резюме на HH.ru и Хабр Карьере',
        description: 'Переписать блок «Независимая разработка»: акцент на бизнес-результаты, метрики, архитектуру и стек. Заменить общие фразы на конкретику: SLA, оптимизацию запросов, обработку WebSocket.',
        deliverable: 'Готовый текст резюме с 2 позиционированиями: «Fullstack разработчик (Node.js/React/NestJS)» и «Fullstack & AI Solutions Engineer».',
        completed: true,
        category: 'hr',
        priority: 'high',
        interactiveType: 'resume_edit',
        completedAt: '26.09.2026',
        artifactUrl: 'https://hh.ru',
        artifactNotes: 'Текст резюме переработан под стандарт Product Fullstack инженера.'
      },
      {
        id: 's1-2',
        title: 'Упаковка GitHub: Репозиторий Corporate Transport',
        description: 'Добавить интерактивное README: диаграмма архитектуры в Mermaid (PWA <-> WebSocket Gateway <-> Redis/Postgres <-> Expo), гифки работы оффлайн-очереди IndexedDB, бейджи и инструкцию Docker Compose в 1 команду.',
        deliverable: 'Обновленный README.md в corporate-transport с рабочей демонстрацией.',
        completed: false,
        category: 'github',
        priority: 'high',
        interactiveType: 'readme_corporate',
        artifactUrl: 'https://github.com/DNikulshin/corporate-transport'
      },
      {
        id: 's1-3',
        title: 'Упаковка GitHub: Репозиторий DocBrain (RAG-система)',
        description: 'DocBrain — твой золотой козырь. Сейчас RAG ищет каждая вторая компания. Оформить архитектурную схему: парсинг документов -> чанкинг -> эмбеддинги -> pgvector -> LLM context -> цитирование. Записать короткое 1-минутное видео работы.',
        deliverable: 'Полноценный production-ready README с описанием архитектуры и тестами.',
        completed: false,
        category: 'github',
        priority: 'high',
        interactiveType: 'readme_docbrain',
        artifactUrl: 'https://github.com/DNikulshin/docbrain'
      },
      {
        id: 's1-4',
        title: 'Упаковка GitHub: Scan-Agent (AI-автоматизация)',
        description: 'Показать, как этот агент решает прикладную задачу: мониторинг бирж/заказов + LLM фильтрация. Приложить логику scoring-системы и PWA-дашборд.',
        deliverable: 'Оформленный репозиторий с примером входящих заявок и скоринга.',
        completed: false,
        category: 'github',
        priority: 'medium',
        interactiveType: 'scan_agent',
        artifactUrl: 'https://github.com/DNikulshin/scan-agent'
      },
      {
        id: 's1-5',
        title: 'Оформление профессионального Telegram-аккаунта',
        description: 'Заполнить био в @nikulshin_dev: ссылка на портфолио/гитхаб, стек: Fullstack (NestJS/Next.js/React) + AI-интеграции (RAG/Агенты). Подключить каналы с вакансиями.',
        deliverable: 'Готовый Telegram-профиль, готовый принимать сообщения от фаундеров и лидов.',
        completed: true,
        category: 'hr',
        priority: 'medium',
        interactiveType: 'telegram_bio',
        completedAt: '26.09.2026',
        artifactUrl: 'https://t.me/nikulshin_dev'
      },
      {
        id: 's1-6',
        title: 'Сверить цифры в резюме и на сайте с проверяемыми',
        description: 'В резюме и в откликах остались цифры, которые нечем подтвердить за 10 секунд. Проверяемые: 35 публичных репозиториев, 17 с GitHub Actions, 17 с тестами (сборка сайта 07.12.2026), 61 из 61 перенесённый репозиторий сверен по SHA.',
        deliverable: 'В резюме и на всех площадках — только цифры из источника, с датой; расход «3+ / 3,5+ года» и разные титулы убраны.',
        completed: false,
        category: 'hr',
        priority: 'high',
        interactiveType: 'resume_edit'
      },
      {
        id: 's1-7',
        title: 'Проверить трудовой договор на служебные произведения и конфликт интересов',
        description: 'До первых откликов, а не после оффера: пункты о служебных произведениях, запрете коммерческой деятельности в интересах поставщиков/конкурентов и обязанности раскрывать конфликт интересов. Прямо связано с треком B (свой продукт, продажа работодателю как внешний поставщик).',
        deliverable: 'Письменная выжимка: что договором запрещено, что требует раскрытия, где нужна оговорка от работодателя.',
        completed: false,
        category: 'hr',
        priority: 'high',
        interactiveType: 'contract_checklist'
      }
    ]
  },
  {
    id: 2,
    title: 'Спринт 2: Запуск Воронки Part-Time & Первый Дополнительный Доход',
    subtitle: 'Выход на первые 40 000 – 100 000 ₽/мес на частичной занятости (15–20 ч/нед)',
    duration: '2 недели (Недели 3–4)',
    goal: 'Запустить автоматический и ручной поиск подработки / партайма / контрактов, выйти на 3–5 собеседований или переговоров с заказчиками, взять первый оплачиваемый проект.',
    status: 'not_started',
    keyMetric: 'Отправлено 40+ целевых питчей / откликов; закрыт 1-й контракт на разработку/доработку.',
    mentorTip: 'Не жди, пока на HH тебя найдут сами на part-time. На HH почти все вакансии — full-time 40 ч. Дополнительный доход быстрее всего берется через: 1) небольшие веб-студии и аутсорс-команды, перегруженные проектами на Next.js/NestJS; 2) прямые питчи в Telegram фаундерам («Сделаю RAG по базе знаний или PWA-админку под ключ»); 3) Хабр Фриланс и профильные чаты.',
    tasks: [
      {
        id: 's2-1',
        title: 'Запуск Scan-Agent для мониторинга заказов и вакансий',
        description: 'Настроить фильтры агента на ключевые слова: Next.js, React, Node.js, NestJS, FastAPI, RAG, Telegram bot, Part-time, Удаленно.',
        deliverable: 'Агент шлет в твой личный канал горячие лиды с бирж и Telegram-каналов.',
        completed: false,
        category: 'outreach',
        priority: 'high',
        interactiveType: 'scan_agent'
      },
      {
        id: 's2-2',
        title: 'Составление базы 30 контактов (студии, агентства, фаундеры)',
        description: 'Собрать список веб-продакшнов и небольших SaaS-проектов, которые используют стек React/Next.js/Node.js. Найти контакты лидов или CTO в Telegram.',
        deliverable: 'Таблица лидов с колонками: Компания, Контакт, Стек, Статус питча.',
        completed: false,
        category: 'outreach',
        priority: 'high',
        interactiveType: 'leads_database',
        metricCurrent: 0,
        metricTarget: 30
      },
      {
        id: 's2-3',
        title: 'Холодный аутрич с оффером «Part-time Fullstack / AI Внедрение»',
        description: 'Отправить 30 персонализированных сообщений: «Привет! Я Senior/Lead Fullstack (Node/React), специализируюсь на быстрых B2B-системах и внедрении LLM/RAG. Могу взять 15-20 часов в неделю под ваши горящие задачи/доработки».',
        deliverable: '30 отправленных питчей, минимум 4 ответа с интересом.',
        completed: false,
        category: 'outreach',
        priority: 'high',
        interactiveType: 'cold_pitch_counter',
        metricCurrent: 0,
        metricTarget: 30
      },
      {
        id: 's2-4',
        title: 'Юридическое и финансовое оформление (Самозанятость / НПД)',
        description: 'Убедиться, что статус самозанятого активен (приложение «Мой Налог»). Подготовить шаблон простого договора оказания услуг и акта приема-передачи работ для юрлиц и ИП.',
        deliverable: 'Готовые шаблоны документов для заключения сделок без трений.',
        completed: false,
        category: 'finance',
        priority: 'medium',
        interactiveType: 'contract_checklist'
      }
    ]
  },
  {
    id: 3,
    title: 'Спринт 3: Хард-скиллы & System Design к Собеседованиям',
    subtitle: 'Глубокая прокачка теории и лайвкодинга для Middle+/Senior Fullstack',
    duration: '2 недели (Недели 5–6)',
    goal: 'Закрыть все типичные слепые зоны собеседований: Event Loop, NestJS Architecture, React 19 / Next.js 15 internals, PostgreSQL индексы и транзакции, проектирование масштабируемых систем.',
    status: 'not_started',
    keyMetric: 'Решено 30 типовых задач + отрепетирован рассказ о 2 архитектурных кейсах (Fleet Tracking & RAG DocBrain).',
    mentorTip: 'Тебя будут оценивать не как студента, а как опытного инженера. Вопросы будут: «Почему здесь WebSocket, а не SSE?», «Как избежать дедлоков в PostgreSQL при росте трафика?», «Как устроен чанкинг и векторный поиск в RAG?». Ты должен оперировать не зубрежкой, а опытом построения своих систем.',
    tasks: [
      {
        id: 's3-1',
        title: 'Прокачка Node.js & NestJS ядра',
        description: 'Повторить фазы Event Loop (Timers, Pending, Poll, Check, Close), микротаски vs макротаски, Worker Threads, жизненный цикл запроса в NestJS (Middleware -> Guard -> Interceptor -> Pipe -> Controller -> Service -> Filter), управление пулом соединений в Prisma.',
        deliverable: 'Конспект ответов и отработанный лайвкодинг без шпаргалок.',
        completed: false,
        category: 'code',
        priority: 'high',
        interactiveType: 'event_loop_quiz'
      },
      {
        id: 's3-2',
        title: 'Next.js 15 & React 19 Архитектура',
        description: 'Server Components vs Client Components, механизм Server Actions, оптимистичные апдейты UI, кеширование в Next.js App Router (Request memoization, Data Cache, Full Route Cache, Router Cache).',
        deliverable: 'Четкое умение аргументировать выбор архитектуры на фронтенде.',
        completed: false,
        category: 'code',
        priority: 'high',
        interactiveType: 'nextjs_quiz'
      },
      {
        id: 's3-3',
        title: 'PostgreSQL & Базы Данных на Highload',
        description: 'Индексы (B-Tree, GIN, GiST), EXPLAIN ANALYZE, транзакции и уровни изоляции, предотвращение N+1 проблем в ORM, pgvector индексы (IVFFlat vs HNSW).',
        deliverable: 'Уверенные ответы по оптимизации тяжелых запросов.',
        completed: false,
        category: 'code',
        priority: 'medium',
        interactiveType: 'postgres_quiz'
      },
      {
        id: 's3-4',
        title: 'System Design Собеседование: Realtime Fleet Tracking',
        description: 'Подготовить схему System Design: 50,000 автомобилей шлют координаты каждую секунду по WebSocket. Как масштабировать? Redis Pub/Sub, балансировщик Nginx/Caddy, временные ряды (TimescaleDB / ClickHouse) и кеш.',
        deliverable: 'Готовый рассказ на 10 минут с архитектурной доской.',
        completed: false,
        category: 'interview',
        priority: 'high',
        interactiveType: 'system_design_fleet'
      }
    ]
  },
  {
    id: 4,
    title: 'Спринт 4: Массовая Воронка, Интервью и Первый Контракт',
    subtitle: 'Выходим в активный рынок: 10–15 откликов ежедневно, тестовые и офферы',
    duration: '2 недели (Недели 7–8)',
    goal: 'Провести 6–10 скринингов с HR, 3–5 технических интервью, получить первый стабильный оффер на парт-тайм / проектный контракт.',
    status: 'not_started',
    keyMetric: '150 отправленных целевых откликов, 8 скринингов, минимум 1 подписанный контракт.',
    mentorTip: 'Поиск работы — это чистая математика воронки конверсий: 150 откликов -> 15 ответов -> 6 скринингов -> 3 техинтервью -> 1-2 оффера. Никогда не прекращай откликаться, пока не подписан договор! Даже если первое собеседование прошло великолепно.',
    tasks: [
      {
        id: 's4-1',
        title: 'Ежедневный ритм: 10 откликов в день',
        description: 'Отклики на HH.ru, Хабр Карьере и в профильных Telegram-каналах (@devs_it, @fordev, @tproger_jobs, @remote_it, @job_react). Персонализированное сопроводительное письмо с ссылкой на демо.',
        deliverable: 'Трекинг в CRM-канбане всех откликов и статусов.',
        completed: false,
        category: 'outreach',
        priority: 'high',
        interactiveType: 'daily_counter',
        metricCurrent: 0,
        metricTarget: 10
      },
      {
        id: 's4-2',
        title: 'Отработка HR-скрининга: Вопросы про возраст и бэкграунд',
        description: 'Отрепетировать скрипт ответа: «Почему вы меняли стек? Как вы видите свой рабочий день?». Фокус: «Я опытный специалист с инженерным образованием МАМИ, умею автономно решать задачи от архитектуры до деплоя, не создаю проблем менеджменту, ценю результат».',
        deliverable: 'Железобетонная уверенность и дружелюбие на первом созвоне.',
        completed: false,
        category: 'interview',
        priority: 'high',
        interactiveType: 'interview_defense'
      },
      {
        id: 's4-3',
        title: 'Управление тестовыми заданиями: правило 4-х часов',
        description: 'Не брать тестовые задания объемом больше 4-6 часов без предварительного созвона с тимлидом. Если просят сделать бесплатно целую CRM — отправлять ссылку на готовые репозитории (corporate-transport или support-ticketing-system).',
        deliverable: 'Экономия времени и отсев неадекватных работодателей.',
        completed: false,
        category: 'hr',
        priority: 'medium',
        interactiveType: 'test_task_rule'
      },
      {
        id: 's4-4',
        title: 'Закрытие первого контракта на дополнительный доход',
        description: 'Согласование ставки: от 1,500 до 2,500 ₽/час (или 60,000 – 100,000 ₽/мес за 15-20 часов в неделю). Фиксация условий в договоре/задачнике.',
        deliverable: 'Подписанный контракт и предоплата/первый таск в трекере.',
        completed: false,
        category: 'finance',
        priority: 'high',
        interactiveType: 'first_contract'
      }
    ]
  },
  {
    id: 5,
    title: 'Спринт 5: Стабилизация Совмещения & Тайм-менеджмент',
    subtitle: 'Тестируем двойную нагрузку, автоматизируем рутину, избегаем выгорания',
    duration: '2 недели (Недели 9–10)',
    goal: 'Выстроить надежный график совмещения без ущерба здоровью и текущим делам, получать стабильный дополнительный доход, подготовить почву для перехода на full-time.',
    status: 'not_started',
    keyMetric: 'Выполнено 40+ часов проектных задач; получен первый платеж; выстроен режим дня.',
    mentorTip: 'Работать из дома на двух направлениях одновременно сложно психологически, если нет строгих границ. Выдели четкие слоты: например, утро с 07:00 до 09:30 и вечер с 19:00 до 21:00, либо фиксированные блоки в субботу/воскресенье. Никогда не жертвуй сном — выгорание остановит весь процесс.',
    tasks: [
      {
        id: 's5-1',
        title: 'Организация домашней рабочей среды и тайм-блоков',
        description: 'Настроить Pomodoro-трекер. Зафиксировать жесткие окна для задач коммерческого проекта. Вести лог выполненных задач.',
        deliverable: 'Стабильный недельный ритм без авралов.',
        completed: false,
        category: 'hr',
        priority: 'high',
        interactiveType: 'pomodoro'
      },
      {
        id: 's5-2',
        title: 'Сбор первого коммерческого отзыва / рекомендации',
        description: 'Показать высокое качество кода, закрыть спринт в срок. Попросить заказчика/лида оставить отзыв в LinkedIn или дать рекомендацию для будущих работодателей.',
        deliverable: 'Положительный кейс в портфолио с реальным заказчиком.',
        completed: false,
        category: 'hr',
        priority: 'medium',
        interactiveType: 'recommendation'
      },
      {
        id: 's5-3',
        title: 'Увеличение часовой ставки или объема работ',
        description: 'Если проект успешен — предложить расширить сотрудничество либо взять второй компактный проект. Повышение планки до 100,000 – 150,000 ₽/мес на подработке.',
        deliverable: 'Финансовая подушка безопасности сформирована на 2–3 месяца вперед.',
        completed: false,
        category: 'finance',
        priority: 'high',
        interactiveType: 'rate_scale'
      }
    ]
  },
  {
    id: 6,
    title: 'Спринт 6: Оффер на Основную Удаленку и Полный Переход',
    subtitle: 'Финальный шаг к постоянной удаленной работе Fullstack-инженером',
    duration: '2 недели (Недели 11–12)',
    goal: 'Получить 1–2 полноценных оффера на Full-time Remote с зарплатой 200 000 – 300 000 ₽/мес, безопасно завершить переход и сделать разработку основным источником дохода.',
    status: 'not_started',
    keyMetric: 'Оффер на Full-time Remote подписан; дата выхода зафиксирована.',
    mentorTip: 'Переход должен быть комфортным и безопасным. Имея финансовую подушку от дополнительного дохода и действующий контракт, ты идешь на финальные собеседования с позиции силы, а не нужды! Ты выбираешь команду, культуру и стек, а не соглашаешься на первое попавшееся предложение.',
    tasks: [
      {
        id: 's6-1',
        title: 'Таргетинг топовых удаленных IT-компаний',
        description: 'Откликнуться на вакансии Middle+/Senior Fullstack в распределенных командах (Финтех, EdTech, B2B SaaS, AI-стартапы).',
        deliverable: '3-4 финальных интервью с техническими директорами.',
        completed: false,
        category: 'outreach',
        priority: 'high',
        interactiveType: 'generic'
      },
      {
        id: 's6-2',
        title: 'Торг по условиям и зарплате (Negotiation)',
        description: 'Используя наличие текущего дохода и сторонних заказов, назвать целевую вилку: 220 000 – 280 000 ₽ net. Обговорить технику, график, отпуска и удаленный формат.',
        deliverable: 'Максимизация условий оффера.',
        completed: false,
        category: 'finance',
        priority: 'high',
        interactiveType: 'rate_scale'
      },
      {
        id: 's6-3',
        title: 'Безопасный транзишн и онбординг',
        description: 'Закрыть обязательства по предыдущей деятельности. Проектную подработку перевести в режим минимальной поддержки (5 ч/мес на саппорт) или передать коллеге. Полная концентрация на новой роли.',
        deliverable: 'Успешное прохождение испытательного срока на основном месте.',
        completed: false,
        category: 'hr',
        priority: 'high',
        interactiveType: 'offer_matrix'
      }
    ]
  }
];

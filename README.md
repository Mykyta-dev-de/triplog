
# ✈️ TripLog

TripLog — мобільний застосунок для планування подорожей, збереження спогадів та керування списками справ.

Проєкт розроблено в рамках навчального курсу з React Native.

## 📱 Основні можливості

- Створення та видалення поїздок.
- Перегляд детальної інформації про подорож.
- Автоматичний розрахунок тривалості поїздки.
- Сортування майбутніх та минулих подорожей.
- Створення та перегляд спогадів.
- Індивідуальний чекліст для кожної поїздки.
- Загальний список невиконаних завдань.
- Відображення прогресу виконання чекліста.
- Валідація введених даних.
- Локальне збереження даних та налаштувань.
- Обробка неіснуючих маршрутів та ідентифікаторів.
- Демонстраційні дані під час першого запуску.

## 🛠 Технології

| Технологія | Призначення |
|---|---|
| React Native | Розробка мобільного застосунку |
| Expo SDK 54 | Середовище розробки |
| TypeScript | Типізація коду |
| Expo Router | Навігація між екранами |
| Expo SQLite | Локальна база даних |
| Drizzle ORM | Робота з базою даних |
| Drizzle Kit | Створення міграцій |
| Zustand | Керування глобальним станом |
| AsyncStorage | Збереження налаштувань |
| Ionicons | Іконки інтерфейсу |
| StyleSheet | Стилізація компонентів |

## 🚀 Встановлення та запуск

Необхідно встановити Node.js, npm та Expo Go, сумісний з Expo SDK 54.

Клонування репозиторію:

```bash
git clone https://github.com/YOUR_USERNAME/triplog.git
cd triplog
```

Встановлення залежностей:

```bash
npm ci
```

Запуск застосунку:

```bash
npx expo start
```

Для запуску на Android Emulator натисніть `a`.

Для запуску на iOS Simulator натисніть `i` (потрібна macOS).

Міграції бази даних виконуються автоматично під час запуску застосунку.

## 🧭 Дерево навігації

```text
Root Stack
├── (tabs)
│   ├── (trips) — Stack
│   │   ├── index — Поїздки
│   │   └── trip/[id] — Деталі поїздки
│   └── checklist — Загальний чекліст
├── new-trip — Нова поїздка (Modal)
├── new-memory — Новий спогад (Modal)
└── +not-found — Сторінка 404
```

Навігація реалізована за допомогою Expo Router з використанням Tabs, Stack, динамічних маршрутів та модальних вікон.

## 🗄 База даних

Застосунок використовує локальну базу даних SQLite та Drizzle ORM.

### trips

| Поле | Тип |
|---|---|
| id | INTEGER, PRIMARY KEY |
| title | TEXT |
| destination | TEXT |
| startDate | TEXT |
| endDate | TEXT |
| coverUrl | TEXT, nullable |

### memories

| Поле | Тип |
|---|---|
| id | INTEGER, PRIMARY KEY |
| tripId | INTEGER, FOREIGN KEY |
| text | TEXT |
| date | TEXT |

### checklistItems (checklist_items)

| Поле | Тип |
|---|---|
| id | INTEGER, PRIMARY KEY |
| tripId | INTEGER, FOREIGN KEY |
| title | TEXT |
| done | INTEGER (boolean) |

### Зв'язки між таблицями

```text
trips
  │
  ├── 1 : N ── memories
  │
  └── 1 : N ── checklist_items
```

При видаленні поїздки пов'язані спогади та пункти чекліста видаляються каскадно (ON DELETE CASCADE).

Для реактивного читання даних використовується useLiveQuery.

### Міграції

У проєкті реалізовано дві міграції:

1. Створення основних таблиць бази даних.
2. Додавання поля coverUrl до таблиці trips.

## ⚙️ Керування станом

Для керування глобальними налаштуваннями використовується Zustand.

Порядок сортування поїздок зберігається за допомогою persist та AsyncStorage.

Splash Screen відображається до завершення міграцій, ініціалізації демонстраційних даних та відновлення налаштувань.

## 📂 Структура проєкту

```text
triplog/
├── app/
│   ├── (tabs)/
│   │   ├── (trips)/
│   │   │   ├── trip/
│   │   │   │   └── [id].tsx
│   │   │   ├── _layout.tsx
│   │   │   └── index.tsx
│   │   ├── _layout.tsx
│   │   └── checklist.tsx
│   ├── _layout.tsx
│   ├── +not-found.tsx
│   ├── new-trip.tsx
│   └── new-memory.tsx
├── assets/
├── drizzle/
├── screenshots/
├── src/
│   ├── db/
│   │   ├── index.ts
│   │   ├── schema.ts
│   │   ├── queries.ts
│   │   └── seed.ts
│   ├── lib/
│   │   └── dates.ts
│   └── store/
│       ├── settings.ts
│       └── storage.ts
├── app.json
├── babel.config.js
├── drizzle.config.ts
├── metro.config.js
├── package.json
└── README.md
```

## 📸 Скріншоти застосунку

| Список поїздок | Деталі поїздки | Загальний чекліст |
|:---:|:---:|:---:|
| <img src="screenshots/01-trips.png" width="240"> | <img src="screenshots/02-trip-details.png" width="240"> | <img src="screenshots/03-checklist.png" width="240"> |

| Нова поїздка | Новий спогад | Сторінка 404 |
|:---:|:---:|:---:|
| <img src="screenshots/04-new-trip.png" width="240"> | <img src="screenshots/05-new-memory.png" width="240"> | <img src="screenshots/06-not-found.png" width="240"> |

## 🧪 Перевірка проєкту

Перевірка TypeScript:

```bash
npx tsc --noEmit
```

Перевірка конфігурації та залежностей Expo:

```bash
npx expo-doctor
```

## 👨‍💻 Автор

Микита Шевченко

Навчальний проєкт — React Native, IT STEP Academy.

Домашнє завдання №2.
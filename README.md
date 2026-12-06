# MatchLab

MatchLab — футбольный статистический агрегатор для Android.

## Стек
- Mobile: Expo SDK 58, React Native 0.88, TypeScript, Expo Router
- API: Node.js, Fastify, TypeScript
- Shared contracts: TypeScript

## Структура
- `apps/mobile` — мобильное приложение
- `services/api` — HTTP API
- `packages/shared` — общие типы
- `docs` — архитектура, источники данных и план

## Быстрый старт
Требования: Node.js 22.13+ и pnpm 10+.

```bash
pnpm install
pnpm dev:mobile
```

Запуск API отдельно:
```bash
pnpm dev:api
```

## Статус
Начальный каркас. Матчи и турниры пока используют демонстрационные данные; реальные источники и синхронизация будут подключены отдельным этапом.

## Сборка Android
После установки зависимостей и настройки Android build profile:
```bash
cd apps/mobile
npx expo run:android
```
Для облачной сборки можно настроить EAS Build. Не публикуйте API-ключи в репозитории.

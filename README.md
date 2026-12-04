# Монтаж Albert Genau

Мобильное приложение-инструкция по монтажу систем Albert Genau (Expo / React Native).

## Текущая система
- SliderNext — All Glass (на основе каталога `каталоги/SLIDING_NEXT_FLAT_ALL_GLASS.pdf`)

## Структура
- `app/` — Expo-приложение
- `app/src/data/guides.ts` — данные систем/шагов (добавлять новые системы сюда)
- `app/assets/guide/<system>/` — иллюстрации шагов
- `каталоги/` — исходные PDF/материалы

## Добавить новую систему
1. Положить PDF/материалы в `каталоги/`.
2. Добавить картинки в `app/assets/guide/<id>/`.
3. Добавить объект системы в `app/src/data/guides.ts` (overview, инструменты, шаги, безопасность).

## Запуск
```bash
cd app
npm install
npx expo start
```

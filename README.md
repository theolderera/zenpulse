# ZenPulse: AI Meditation App

A prototype mobile application built with React Native (Expo Router) showcasing UI layouts, state management (Subscription logic), and a mock AI feature.

## Features

- **Meditations Screen**: List of available sessions. Locked premium sessions lead to the Paywall.
- **Paywall Screen**: Highlights Premium features with monthly/yearly pricing toggles and a "Try for free" mock subscription button.
- **AI Mood of the Day**: A vibe-feature allowing the user to select their mood and generate a dynamic meditation/affirmation snippet (mocking LLM request).

## Tech Stack
- Expo SDK 52 (React Native)
- Expo Router (File-based routing)
- React Native Paper (Material Design UI components)
- Context API (State tracking for `isSubscribed`)

## Запуск проекта

1. Установите зависимости:
   ```bash
   npm install
   ```
2. Запустите проект:
   ```bash
   npx expo start
   ```
3. Для открытия на устройстве отсканируйте QR-код через приложение Expo Go. Для эмулятора нажмите \`a\` (Android) или \`i\` (iOS).

---

## 6. Контрольный вопрос

**Вопрос:** С какими специфическими проблемами мобильной верстки ИИ справляется хуже всего и как ты контролировал его работу, чтобы приложение не сломалось на маленьких экранах (iPhone SE vs Pro Max)?

**Ответ:** 
ИИ при генерации кода часто допускает следующие ошибки в мобильной специфике:
1. **Игнорирование SafeArea (Челки смартфонов и Dynamic Island):** ИИ часто позиционирует элементы `position: 'absolute'; top: 0`, из-за чего на iOS текст залезает под системный статус-бар. 
   **Решение:** Я заставил использовать `react-native-safe-area-context` (`useSafeAreaInsets()`) и добавлял динамический `paddingTop` для верхних контейнеров, чтобы шапка сдвигалась ровно под вырез на любом девайсе.
2. **Переполнение (Overflow) на маленьких экранах (iPhone SE):** ИИ может жестко задавать высоту блоков (`height: 300`) или использовать `marginBottom`, который ломает верстку на коротких экранах (клавиатура перекрывает кнопки, контент не скроллится).
   **Решение:** Для Paywall и Mood-скринов был использован `ScrollView` со свойством `contentContainerStyle={{ flexGrow: 1 }}`, чтобы контент сжимался адаптивно через Flexbox, а кнопка снизу оставалась доступной.
3. **Размер тап-зоны (Touch targets):** Часто ИИ рисует маленькие иконки (например, крестик закрытия экрана) без отступов вокруг, по которым невозможно попасть пальцем.
   **Решение:** Я добавил обертки `TouchableOpacity` с минимальными размерами площади `40x40` или `44x44` поинтов (гайдлайны Apple/Android).

В результате мы получили адаптивный, "дорогой" интерфейс, который мягко скейлится от iPhone SE до iPhone Pro Max.

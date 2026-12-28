# Подготовка карточки Numify для Google Play Console

Все графические файлы находятся в этой же папке `store-assets/google-play/`:
- `icon-512x512.png` — иконка приложения **512×512 px (PNG)**
- `feature-graphic-1024x500-ru.png` — баннер (Feature Graphic) **1024×500 px** для русской локализации
- `feature-graphic-1024x500-en.png` — баннер (Feature Graphic) **1024×500 px** для английской локализации

---

## 1. Тексты для карточки в магазине (Store Listing)

### Русский (ru-RU)

**Название приложения** *(макс. 30 символов — здесь 21)*:
```text
Numify — Устный счёт
```

**Краткое описание** *(макс. 80 символов — здесь 74)*:
```text
Тренажёр устного счёта: сложение, вычитание, умножение и деление без рекламы
```

**Полное описание** *(макс. 4000 символов)*:
```text
Numify — простой и эффективный тренажёр устного счёта для детей и взрослых.

Приложение помогает довести до автоматизма сложение, вычитание, умножение и деление за счёт многократного повторения примеров. Сначала вы считаете ответ, затем снова проверяете себя, а через несколько повторений нужные примеры запоминаются сами собой.

Что умеет Numify:
• 4 операции и смешанный режим: сложение, вычитание, умножение, деление или «Все» сразу.
• Гибкий выбор заданий: выберите конкретные числа (например, таблицу умножения на 7 и 8) или задайте диапазон чисел.
• Цель тренировки: укажите нужное количество успешных попыток (например, 20, 50 или 100) и отслеживайте прогресс.
• Статистика в реальном времени: всего примеров, верных и неверных ответов.
• Встроенная цифровая клавиатура и подсказки, если нужно скорректировать настройки.
• Поддержка русского и английского языков.
• Без рекламы, подписок и отвлекающих элементов — ничего лишнего, только тренировка счёта.

Подходит школьникам для закрепления таблицы умножения и базовой арифметики, а также взрослым для ежедневной разминки ума.
```

---

### Английский (en-US)

**App name** *(max 30 chars — 20 chars)*:
```text
Numify — Mental Math
```

**Short description** *(max 80 chars — 74 chars)*:
```text
Mental math trainer for addition, subtraction, multiplication & division
```

**Full description** *(max 4000 chars)*:
```text
Numify is a clean and effective mental math trainer for kids and adults.

The app helps you memorize addition, subtraction, multiplication, and division through repeated practice. The first time you calculate the answer, the second time you reinforce it, and after a few repetitions the result sticks naturally.

Key features:
• 4 operations & mixed mode: practice addition, subtraction, multiplication, division, or all operations together.
• Flexible number selection: pick specific numbers (such as times tables for 7 and 8) or set a custom number range.
• Custom session goal: choose your target number of correct answers (e.g., 20, 50, or 100) and track your progress.
• Live session stats: total attempts, correct answers, and mistakes.
• Built-in numeric keypad and instant feedback.
• English and Russian interface languages.
• No ads, no subscriptions, and no distractions — just focused math practice.

Great for students mastering arithmetic and times tables, as well as adults who want a quick daily brain workout.
```

---

## 2. Категория и теги

- **Тип приложения**: Приложение (App)
- **Категория**: Образование (Education)
- **Бесплатное / платное**: Бесплатное (Free)

---

## 3. Политика конфиденциальности (Privacy Policy)

В репозитории уже создана готовая двуязычная страница с вашим email (`evakerrigan@gmail.com`):
- `docs/privacy-policy.html`
- `docs/index.html`

### Как бесплатно получить публичную ссылку за 1 минуту (GitHub Pages):
1. Сделайте `git add docs && git commit -m "Add privacy policy for GitHub Pages" && git push`.
2. Откройте репозиторий на GitHub → **Settings** → **Pages**.
3. В разделе **Build and deployment** выберите:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main`, папка `/docs` → нажмите **Save**.
4. Через 1–2 минуты ссылка станет доступна по адресу:
   `https://evakerrigan.github.io/numify/privacy-policy.html`

Эту ссылку вставьте в Google Play Console в разделе **Политика конфиденциальности (Privacy policy)**.

---

## 4. Раздел «Контент приложения» (App content)

### А. Доступ к приложению (App access)
- Выберите: **Все функции доступны без ограничений** (*All functionality is available without special access*).

### Б. Реклама (Ads)
- Выберите: **Нет, в приложении нет рекламы** (*No, my app does not contain ads*).

### В. Безопасность данных (Data Safety)
В приложении используется только `@react-native-async-storage/async-storage` для локального сохранения выбранного языка (`numify-language`). Никакие данные не отправляются на серверы и не передаются третьим лицам.

Ответы в форме Data Safety:
1. **Собирает ли приложение данные пользователей или передаёт ли их третьим лицам?**
   → **Нет** (*No*).
2. После выбора «Нет» форма сразу предложит сохранить декларацию (дополнительные таблицы типов данных заполнять не нужно).

### Г. Возрастной рейтинг (IARC / Content rating)
При заполнении анкеты (категория — **Справочник, новости или образование / Reference, News, or Educational** или **Игра / Game**, здесь лучше **Образование / Другое**):
- Насилие (Violence): **Нет**
- Сексуальный контент / нагота (Sexuality): **Нет**
- Ненормативная лексика (Language): **Нет**
- Наркотики, алкоголь, табак (Controlled Substances): **Нет**
- Взаимодействие пользователей / чат / обмен контентом (Users interact): **Нет**
- Передача геоданных (Shares location): **Нет**
- Встроенные покупки (Digital purchases): **Нет**
- Свастики / азартные игры и т. п.: **Нет**

Ожидаемый рейтинг: **3+ (PEGI 3 / Everyone / USK 0)**.

### Д. Целевая аудитория и программа Designed for Families (Target audience)
- Поскольку это тренажёр устного счёта, вы можете указать возрастные группы, включая детей (например, **6–8, 9–12, 13–15, 16–17, 18+**), либо **9–12 и старше / 13+** (если не хотите проходить дополнительную ручную проверку Designed for Families — при указании только `13+` или `18+` проверка Families не запускается; но для детского тренажёра `6–8` и `9–12` вполне логичны).
- Если выбираете детскую аудиторию (до 13 лет):
  - **Привлекает ли приложение детей (Appeal to children)**: **Да**.
  - Google проверит отсутствие рекламы, аналитики/трекинга и сторонних ссылок в самом приложении — **Numify** этим требованиям полностью соответствует (в приложении нет рекламы, покупок и трекеров).

---

## 5. Скриншоты (минимум 2 с телефона или эмулятора)

Требования Google Play к скриншотам телефона:
- Формат: PNG или JPEG, без прозрачности.
- Соотношение сторон: от 16:9 до 9:16, минимальная сторона от 320 px (обычно скриншот экрана телефона `1080×2400` или `1080×1920` подходит идеально).

Рекомендуем снять **3–4 скриншота**:
1. **Экран настройки тренировки** — выбор операции, чисел/диапазона и количества попыток.
2. **Процесс решения примера** — крупный пример, статистика (`Всего / Успешно / Неудачно`) и встроенная цифровая клавиатура.
3. **Экран поздравления / завершения серии** — модальное окно успеха.
4. *(Опционально)* **Инструкция** — экран с описанием методики повторений.

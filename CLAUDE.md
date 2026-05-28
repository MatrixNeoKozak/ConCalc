# Tikinti — PWA для учёта бюджета строительства

## Что это
Мобильное PWA приложение для прорабов и хозяев строительства. Позволяет вести учёт этапов, позиций, работ, материалов и подрядчиков. Основная аудитория — частное строительство в Азербайджане/СНГ.

## Сайт
https://demohi6.github.io/ConCalc/

## Технический стек
- **Один файл**: `index.html` (~157KB) — весь HTML, CSS и JS в одном файле
- **Хранилище**: IndexedDB (основное) + localStorage (fallback)
- **Деплой**: GitHub Actions → GitHub Pages (автоматически при каждом коммите в main)
- **Шрифты**: Unbounded, Mulish, DM Mono (Google Fonts)
- **Язык**: Vanilla JS, без фреймворков

## Структура данных
```
DB → objects[] → stages[] → positions[] → works[] + mats[]
```
- **Object**: id, name, icon, totalBudget, stages[]
- **Stage**: id, name, icon, color, status, positions[], endDate, note
- **Position**: id, name, status, works[], mats[]
- **Work**: id, name, contractAmount, paid, contractor, phone, startDate, endDate, note, done
- **Mat**: id, name, qty, unit, price, note

## Ключевые функции
- Многоязычность: RU / AZ / EN (функция `t(key)`)
- Переводы шаблонов: `tr(key)` через словарь `TPL_TR`
- IndexedDB: `idbSave()`, `idbLoad()`, `initDB()`
- Расчёт долга: `stageDebt(s)`, `posDebt(p)`, `stagePaid(s)`, `stageContract(s)`
- Просрочка: `isOverdue(w)`, `posHasOverdue(p)`, `stageHasOverdue(s)`
- Автостатус этапа: `autoStageStatus(stageId)`
- PDF экспорт: `exportPDF()`
- База подрядчиков: `loadContractors()`, `saveContractors()`, `upsertContractor()`, `searchContractors()`

## Навигация (3 страницы)
- `pageDash` — дашборд со списком этапов
- `pageDetail` — страница этапа со списком позиций
- `pagePos` — страница позиции с работами и материалами

## Таб бар (ТЕКУЩАЯ ЗАДАЧА)
Добавлен HTML таб бар внизу экрана:
```html
<div class="tab-bar" id="tabBar">
  🏠 Главная | 👷 Мастера | ➕ | 📁 Проекты | ••• Ещё
</div>
```
**ПРОБЛЕМА**: `document.querySelector('.tab-bar')` возвращает `null` хотя 
`document.body.innerHTML.includes('tab-bar')` возвращает `true`.
Нужно разобраться почему элемент не находится через querySelector.

## CSS переменные
```css
--bg: #0D0F14
--bg2: #13161C
--bg3: #1A1E27
--gold: #C9AA7C
--green: #80C89A
--red: #CC7B7B
--blue: #7BB8CC
--text: #EAE6DE
--text2: rgba(234,230,222,.55)
--text3: rgba(234,230,222,.28)
```

## Важные правила при редактировании
1. **Всегда проверять синтаксис JS**: извлечь JS из `<script>` тега и проверить через `node --check`
2. **Осторожно с кавычками**: JS строки с HTML внутри легко ломаются — использовать data-атрибуты вместо onclick с параметрами
3. **После изменений**: `git add . && git commit -m "описание" && git push` — GitHub Actions сам задеплоит
4. **Бэкап перед большими изменениями**: обновить `index_backup.html`

## Цели проекта (ROADMAP)
1. ✅ UX и функционал (в работе)
2. 🔄 База подрядчиков (добавлена, нужна доработка)
3. ⏳ Таб бар (добавлен, нужно починить)
4. ⏳ Роли (прораб/хозяин/мастер/бухгалтер)
5. ⏳ Аккаунты + Firebase облако
6. ⏳ Рейтинг и маркетплейс
7. ⏳ Кроссплатформ (Capacitor для APK, Tauri для desktop)

## Что нужно сделать прямо сейчас
1. Починить таб бар — разобраться почему querySelector не находит элемент
2. Почистить код от мусора старых версий (ringHTML, неиспользуемые CSS классы)
3. Разбить index.html на отдельные файлы (app.js, style.css) для удобства

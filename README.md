# Ukraine tax indicators 2025–2027 · Податкові показники України

Open dataset (JSON/CSV) and a tiny dependency-free JS library with Ukrainian tax indicators:
minimum wage, ESV (social contribution), PDFO, military levy, single tax for FOP (sole proprietors) groups 1–3 and income limits.

Відкритий набір даних і JS-функції: **мінімальна зарплата, ЄСВ, ПДФО, військовий збір, єдиний податок ФОП 1–3 груп і ліміти доходу** на 2025, 2026 і 2027 роки.

> 2027 — за проєктом Держбюджету-2027 (законопроєкт №16000, перше читання). Після ухвалення закону дані буде оновлено.

## Показники / Indicators

| Показник | 2025 | 2026 | 2027 (проєкт) |
|---|---:|---:|---:|
| Мінімальна зарплата, грн | 8 000 | 8 647 | 9 546 |
| Мінімалка на руки (−23%), грн | 6 160,00 | 6 658,19 | 7 350,42 |
| Прожитковий мінімум для працездатних, грн | 3 028 | 3 328 | 3 691 |
| Мінімальний ЄСВ на місяць, грн | 1 760,00 | 1 902,34 | 2 100,12 |
| ЄСВ за квартал, грн | 5 280,00 | 5 707,02 | 6 300,36 |
| Максимальна база ЄСВ (20 МЗП), грн | 160 000 | 172 940 | 190 920 |
| Єдиний податок 1 група (10% ПМ), грн | 302,80 | 332,80 | 369,10 |
| Єдиний податок 2 група (20% МЗП), грн | 1 600,00 | 1 729,40 | 1 909,20 |
| Військовий збір ФОП 1–2 груп (10% МЗП), грн | 800,00 | 864,70 | 954,60 |
| Ліміт доходу 1 група (167 МЗП), грн | 1 336 000 | 1 444 049 | 1 594 182 |
| Ліміт доходу 2 група (834 МЗП), грн | 6 672 000 | 7 211 598 | 7 961 364 |
| Ліміт доходу 3 група (1167 МЗП), грн | 9 336 000 | 10 091 049 | 11 140 182 |

Ставки: ПДФО 18%, військовий збір 5% (з зарплати), ЄСВ 22%; ФОП 3 групи — 5% (або 3% з ПДВ) + військовий збір 1%.

## Онлайн-калькулятори / Online calculators

- [Податки ФОП 2027 — калькулятор 1, 2, 3 групи](https://podatkyua.com/fop/2027/?ref=github)
- [Мінімальна зарплата 2027 — скільки на руки](https://podatkyua.com/minimalna-zarplata-2027/?ref=github)
- [ЄСВ для ФОП у 2027 році](https://podatkyua.com/esv-2027/?ref=github)
- [Прожитковий мінімум 2027 за категоріями](https://podatkyua.com/prozhytkovyi-minimum-2027/?ref=github)
- [Податкова соціальна пільга 2027](https://podatkyua.com/podatkova-sotsialna-pilha-2027/?ref=github)
- [Зарплата на руки 2026](https://podatkyua.com/zarplata/?ref=github)
- [Калькулятор ФОП 2026](https://podatkyua.com/fop/?ref=github)
- [Розмитнення авто 2026](https://podatkyua.com/rozmytnennia-avto/?ref=github)

## Віджети для сайту / Embeddable widgets

Безкоштовні iframe-віджети з актуальними ставками (оновлюються автоматично): податки ФОП 1–3 групи (ЄП, ВЗ, ЄСВ) і зарплата на руки. Free iframe widgets with up-to-date rates — code and preview: **[podatkyua.com/vidzhet](https://podatkyua.com/vidzhet/?ref=github)**

```html
<iframe src="https://podatkyua.com/vidzhet/fop/" width="100%" height="520" loading="lazy" style="border:0;max-width:520px" title="Калькулятор податків ФОП"></iframe>
```

## Використання / Usage

Дані: [`data/indicators.json`](data/indicators.json), [`data/indicators.csv`](data/indicators.csv).

```js
const tax = require("./index.js");

tax.salary(20000, 2027);
// { gross: 20000, pdfo: 3600, levy: 1000, net: 15400, employerEsv: 4400, employerCost: 24400 }

tax.fop(1, 0, 2027).total;      // 3423.82 — ФОП 1 група на місяць
tax.fop(3, 50000, 2027);        // { singleTax: 2500, levy: 500, esv: 2100.12, total: 5100.12, ... }
tax.get(2027).min_wage;         // 9546
```

Raw JSON via CDN: `https://cdn.jsdelivr.net/gh/kraiwen23/ukraine-tax-indicators/data/indicators.json`

## Джерела / Sources

Податковий кодекс України (ст. 291–293, підрозділ 10 розділу XX), Закон «Про збір та облік ЄСВ», закони про Державний бюджет
на 2025 і 2026 роки, проєкт закону про Держбюджет-2027 №16000. Довідкові дані, не є податковою консультацією.
Знайшли помилку — відкрийте issue.

## License

MIT

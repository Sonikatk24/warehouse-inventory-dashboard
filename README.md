# Warehouse Inventory Dashboard

> React app with two dashboards: Categories and Stock Health.

## About

Tracks units by category and stock level. It starts with made-up sample data, and new records are saved in the browser.

## Features

- Two switchable dashboards
- Summary cards and bar chart
- Add records and view them in a table

## Tech stack

React 18, Vite, JavaScript, Node test runner

## Project structure

```text
warehouse-inventory-dashboard/
├── index.html
├── package.json
├── src/
├── tests/
└── results/
```

## How to run

```bash
npm install
npm run dev
npm test
```

## Results

### Dashboard 1: Categories

![Categories](results/dashboard-1.png)

### Dashboard 2: Stock Health

![Stock Health](results/dashboard-2.png)

<details>
<summary>Test output</summary>

```text
TAP version 13
# Subtest: totals and grouping
ok 1 - totals and grouping
  ---
  duration_ms: 2.187137
  type: 'test'
  ...
1..1
# tests 1
# suites 0
# pass 1
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 104.568775
```

</details>

## License

MIT

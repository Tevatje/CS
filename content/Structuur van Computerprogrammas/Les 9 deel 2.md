---
title: "Les 9 (deel 2) – Abstracte data"
vak: Structuur van Computerprogramma's
les: 9
tags:
  - structuur-van-computerprogrammas
  - scheme
  - abstracte-data
  - r7rs
  - libraries
---

## 1. R7RS

- We gebruiken even een ander dialect van Scheme: **R7RS**
  - **libraries**

Een R7RS-programma bestaat uit:
- verschillende **libraries**
- **main** (hier doen we imports)

## 2. Eigen libraries

- Je kan zelf een library maken:
  - `export`
  - `import`
  - → grote projecten maken
- Een library kan libraries importeren.

> [!note] Je kan niet 2× dezelfde procedurenaam importeren/hebben → **name clash**.

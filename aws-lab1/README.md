# Cloud Lab Portal — практична робота №1 (AWS)

Аналог місії SAP BTP «Set Up SAP BTP for Fiori/SAPUI5 and create a Hello World app», виконаний на AWS.

| SAP BTP | AWS |
| --- | --- |
| SAP Build Work Zone (сайт із плитками) | Портал `index.html` з плитками `sap.m.GenericTile`, AWS Amplify Hosting |
| HTML5 Application Repository | AWS Amplify Hosting |
| Destination до Northwind | Amazon API Gateway (HTTP API) + rewrite `/northwind/*` в Amplify |
| SAP Continuous Integration & Delivery | GitHub Actions (CI: перевірка) + Amplify (CD: деплой після push) |

## Структура

- `index.html`, `portal/` — портал із двома плитками
- `hello/` — SAPUI5 Hello World App
- `suppliers/` — SAPUI5 Suppliers App (OData V2, сутність `Suppliers`)
- `amplify.yml` — налаштування збірки Amplify
- `.github/workflows/ci.yml` — перевірка маніфестів і XML-представлень

## Розгортання

1. API Gateway (eu-north-1, API `northwind-destination`) → HTTP API → інтеграція HTTP `ANY https://services.odata.org/{proxy}`, маршрут `ANY /northwind/{proxy+}`.
2. Amplify → Host web app → GitHub → цей репозиторій, гілка `main`.
3. Amplify → Rewrites and redirects: `/northwind/<*>` → `https://q8t493lg68.execute-api.eu-north-1.amazonaws.com/northwind/<*>`, тип `200 (Rewrite)`.
4. Кожен push у `main` запускає перевірку в GitHub Actions і новий деплой в Amplify.

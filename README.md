# Fundación Manitos Que Ayudan — Portal Web Institucional

Página web institucional y canal solidario de **Fundación Manitos Que Ayudan** (Tena, Napo, Ecuador · RUC `1591727784001` · Resolución MIES `Nro. 0007-2019-CZ-2-DDT-MIES`).

Repositorio oficial en GitHub: `https://github.com/RonaldRuales/fundacion_manitos`

## Ejecución Local Rápida (Windows PowerShell)
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\serve-local.ps1 -Port 4173
```
Luego abre `http://127.0.0.1:4173/` en tu navegador.

## Estructura del Proyecto
- `index.html`: Documento principal semántico y accesible (WCAG 2.2 AA).
- `css/`: Sistema de diseño con variables (`tokens.css`, `base.css`, `layout.css`) y botones azules 2D (`#0057B8`).
- `js/data/foundation-data.js`: Datos institucionales 100% verificados de documentos MIES/SRI.
- `js/config/payments.config.js`: Configuración de **PayPhone** y **Nuvei Ecuador**.
- `js/services/payment-gateways.js`: Validación y adaptadores de pago sin simulaciones.
- `docs/pdf/`: Documentos oficiales originales en PDF.
- `.agents/memory/`: Memoria persistente (`PROJECT_MEMORY.md`) y decisiones de arquitectura (`DECISIONS.md`).
- `CHANGELOG.md`: Historial cronológico de cambios en español.

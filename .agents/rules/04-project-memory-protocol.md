---
description: Protocolo obligatorio de memoria persistente e historial para proyectos y agentes.
---

# Regla 04: Memoria Persistente e Historial del Proyecto

1. **Inicio de sesión**: Antes de editar código, leer `GEMINI.md`, `.agents/memory/PROJECT_MEMORY.md` y `.agents/memory/DECISIONS.md` del proyecto activo.
2. **Registro continuo**:
   - Cada cambio relevante debe quedar registrado en `CHANGELOG.md` (solo agregar entradas nuevas con fecha, nunca borrar el historial previo).
   - Toda decisión arquitectónica o cambio de pasarela/diseño debe documentarse como ADR en `.agents/memory/DECISIONS.md`.
   - Mantener actualizada la lista de hechos verificados, pendientes e integraciones en `.agents/memory/PROJECT_MEMORY.md`.

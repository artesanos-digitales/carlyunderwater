---
name: auditoria-ortografia-copy
description: >
  Audita ortografía en español, puntuación, consistencia terminológica y detección de palabras o frases repetidas en sitios web y catálogos (TS/TSX/JSON/MD). Úsala siempre antes de publicar cambios de texto o cuando el usuario pida revisar ortografía, tildes, redacción o evitar palabras repetidas.
---

# Auditoría de Ortografía y Repetición de Palabras

Skill especializada para auditar el copy visible de aplicaciones web en español (México / normas RAE) y garantizar textos limpios, naturales y sin palabras ni fragmentos repetidos.

## Cuándo usarla

- Antes de desplegar cambios en catálogos, fichas de producto, políticas, encabezados o mensajes de WhatsApp.
- Cuando el usuario pida revisar ortografía, tildes, puntuación, coherencia o eliminar palabras repetidas.

## Procedimiento de auditoría

### 1. Ejecutar el analizador automatizado

Corre el script incluido desde la raíz del proyecto:

```bash
python3 .agents/skills/auditoria-ortografia-copy/scripts/audit_copy.py src
```

O mediante npm:

```bash
npm run audit:copy
```

El script inspecciona los textos visibles en `src/` (ignorando imports, rutas, URLs y clases CSS/Tailwind) y reporta:

1. **Palabras consecutivas duplicadas** (ej. `el el`, `de de`, `para para`).
2. **Segmentos duplicados separados por `·`, `•`, `|`, `,`, `/`** (ej. `Doble vista · Doble vista`, `Veracruz, Veracruz`), incluyendo la **composición real de tarjetas y modales** (`subtitle · coverageNote` y `categoryLabel • coverageNote`).
3. **Repetición cercana de palabras de contenido** dentro de una misma oración (palabras de ≥ 4 letras repetidas a corta distancia que generen cacofonía o redundancia).
4. **Ortografía y tildes frecuentes en español** (imperativos con enclítico como `úsalo`, `combínala`, `contáctanos`; interrogativos; palabras esdrújulas y agudas comunes).
5. **Signos de puntuación en español**:
   - Signos de cierre `?` o `!` sin apertura `¿` o `¡`.
   - Dobles espacios accidentales.
   - Mayúsculas innecesarias tras cifras (`1 Buceo` → `1 buceo`, `4 Días` → `4 días`).
   - Unidades pegadas al número (`88cm` → `88 cm`).
   - Falta de punto final en ítems de lista o descripciones largas.
6. **Consistencia terminológica y de marca**:
   - Variantes incoherentes (ej. `sexi` vs. `sexy`, `Tela` vs. `Diseño`, `Boca del Río, Veracruz`).

### 2. Revisión editorial humana (criterios RAE + voz de marca)

Complementa la salida del script verificando:

- **Voz intacta:** corrige errores sin volver rígido ni artificial el tono cálido de la marca.
- **Concordancia:** revisa género y número entre sujeto, artículo y adjetivo, especialmente en textos de varias piezas vs. una sola pieza.
- **Términos aprobados por el cliente:** respeta la terminología oficial del proyecto (`Diseño blanco`, `Diseño azul`, `Boca del Río, Veracruz`, precios exactos y nombres propios de modelos).
- **Cero repeticiones en vistas compuestas:** confirma siempre cómo se concatenan props en tarjetas, encabezados, modales y mensajes de WhatsApp.

### 3. Verificación posterior

Vuelve a ejecutar el script tras aplicar las correcciones y confirma `0 errores críticos` antes de compilar (`npm run build`).

## Formato de reporte

Entrega al usuario una tabla o lista breve agrupada en:

1. **Repeticiones eliminadas** (palabras o segmentos duplicados).
2. **Correcciones de ortografía y puntuación** (tildes, signos, mayúsculas, puntos finales, espacios).
3. **Consistencia y claridad** (términos unificados y concordancia).
4. **Resultado final de la auditoría** (conteo de hallazgos restantes = 0).

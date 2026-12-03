#!/usr/bin/env python3
"""
Auditoría automatizada de ortografía en español y repetición de palabras
para proyectos Next.js / React / TypeScript.

Uso:
  python3 .agents/skills/auditoria-ortografia-copy/scripts/audit_copy.py src
"""

from __future__ import annotations

import os
import re
import sys
from dataclasses import dataclass
from pathlib import Path

# Archivos excluidos o no visibles en la interfaz principal
EXCLUDED_FILENAMES = {
    "GridMotion.tsx",
    "MarineIcons.tsx",
    "SmoothScroll.tsx",
    "DiveScrollExperience.tsx",
    "WelcomePromoModal.tsx",
}

# Palabras funcionales en español que pueden repetirse naturalmente en una oración
STOPWORDS = {
    "para", "como", "pero", "este", "esta", "estos", "estas", "todo", "toda",
    "todos", "todas", "sobre", "desde", "hasta", "entre", "hacia", "donde",
    "cuando", "quien", "cual", "porque", "aunque", "mientras", "también",
    "tambien", "antes", "después", "despues", "cada", "otro", "otra", "otros",
    "otras", "mismo", "misma", "más", "mas", "menos", "muy", "solo", "sólo",
    "bajo", "unos", "unas", "tuyo", "tuya", "nuestro", "nuestra", "nuestros",
    "nuestras", "puedes", "puede", "tienen", "tiene", "hacer", "hace",
    "usar", "diseño", "diseno", "blanco", "azul", "tiburón", "tiburon",
    "ballena", "veracruz", "méxico", "mexico", "carly", "whatsapp",
}

# Errores frecuentes de tildes / ortografía en español de e-commerce y buceo
COMMON_TYPOS = {
    r"\busalo\b": "úsalo",
    r"\busala\b": "úsala",
    r"\bcontactanos\b": "contáctanos",
    r"\bcombinala\b": "combínala",
    r"\bcombinalo\b": "combínalo",
    r"\bescribeme\b": "escríbeme",
    r"\bsumergete\b": "sumérgete",
    r"\benvio\b": "envío",
    r"\benvios\b": "envíos",
    r"\bproteccion\b": "protección",
    r"\bcertificacion\b": "certificación",
    r"\bcertificaciones\b": "certificaciones",
    r"\biniciacion\b": "iniciación",
    r"\bbitacora\b": "bitácora",
    r"\bclasico\b": "clásico",
    r"\bclasica\b": "clásica",
    r"\belastica\b": "elástica",
    r"\belastico\b": "elástico",
    r"\bgluteo\b": "glúteo",
    r"\bgluteos\b": "glúteos",
    r"\bcalzon\b": "calzón",
    r"\bdiseno\b": "diseño",
    r"\bdisenos\b": "diseños",
    r"\boceano\b": "océano",
    r"\btiburon\b": "tiburón",
    r"\bmexico\b": "México",
    r"\bbano\b": "baño",
    r"\bguia\b": "guía",
    r"\bpagina\b": "página",
    r"\bnumero\b": "número",
    r"\bcodigo\b": "código",
    r"\bdireccion\b": "dirección",
    r"\btelefono\b": "teléfono",
    r"\belectronico\b": "electrónico",
    r"\bdia\b": "día",
    r"\bdias\b": "días",
    r"\bfotografia\b": "fotografía",
    r"\bfotografias\b": "fotografías",
    r"\bvolovan\b": "volován",
    r"\bautonomia\b": "autonomía",
    r"\bteorica\b": "teórica",
    r"\bteoricas\b": "teóricas",
    r"\basperas\b": "ásperas",
    r"\brapida\b": "rápida",
    r"\brapido\b": "rápido",
    r"\bunicamente\b": "únicamente",
    r"\bespecificamente\b": "específicamente",
    r"\bautomaticamente\b": "automáticamente",
    r"\bproximo\b": "próximo",
    r"\bproxima\b": "próxima",
    r"\bmaximo\b": "máximo",
    r"\bminimo\b": "mínimo",
    r"\bvalido\b": "válido",
    r"\bvalida\b": "válida",
    r"\bsegun\b": "según",
    r"\bmas\b": "más",
    r"\btodavia\b": "todavía",
    r"\bvacio\b": "vacío",
    r"\brepublica\b": "República",
    r"\bbio?loga\b": "bióloga",
    r"\bmenu\b": "menú",
    r"\bcatalogo\b": "catálogo",
    r"\binformacion\b": "información",
    r"\bpolitica\b": "política",
    r"\bpoliticas\b": "políticas",
    r"\btramites\b": "trámites",
    r"\blinea\b": "línea",
    r"\bcumpleanero\b": "cumpleañero",
    r"\bcumpleanera\b": "cumpleañera",
    r"\baprieta\b": "aprieta",
}

# Palabras que se ignoran en detección de tildes si aparecen en identificadores o inglés
IGNORE_TYPO_CONTEXT = {"envio", "mas", "dia", "dias", "linea", "menu", "guia"}

# Propiedades de TS/JSX que NO contienen texto visible al usuario
CODE_ATTR_PREFIXES = (
    "className=", "id=", "href=", "src=", "key=", "type=", "inputMode=",
    "viewBox=", "d=", "fill=", "stroke=", "rel=", "target=", "htmlFor=",
    "objectPosition:", "badgeTone:", "levelTone:", "category:", "id:",
    "defaultPrintId:", "heroPortadaVideo", "heroMantaVideo", "divingScrollVideo",
    "whatsappNumber:", "instagramUrl:", "tiktokUrl:", "instagramHandle:",
    "tiktokHandle:", "swatch:", "swatchAccent:", "swatchImage:", "defaultImage:",
    "hoverImage:", "defaultPosition:", "hoverPosition:", "image:", "video:",
    "mediaPosition:", "brandName:",
)


@dataclass
class Finding:
    severity: str  # "ERROR" | "WARN"
    category: str
    file: str
    line: int
    message: str
    snippet: str


# Expresiones idiomáticas válidas en español donde una palabra se repite intencionalmente
ALLOWED_IDIOMS = (
    "paso a paso",
    "día a día",
    "mano a mano",
    "poco a poco",
    "cara a cara",
    "lado a lado",
)

# Cadenas técnicas de librerías (Framer Motion, CSS, etc.) que no son texto visible
IGNORED_TECHNICAL_STRINGS = {
    "start start",
    "start end",
    "end start",
    "end end",
    "center center",
}


def is_likely_code_string(text: str, line_raw: str) -> bool:
    s = text.strip()
    if not s or len(s) < 2:
        return True
    if s.lower() in IGNORED_TECHNICAL_STRINGS:
        return True
    if any(p in line_raw for p in ("import ", "from \"", "from '", "use client", "https://", "http://", "/assets/", "/images/", ".webp", ".png", ".mp4", ".webm", "offset:")):
        return True
    if s.startswith(("#", "/", ".", "rgba(", "linear-gradient", "0 ", "M1", "M2", "50%", "44%", "45%")):
        return True
    # Clases CSS / Tailwind
    if re.search(r"\b(flex|grid|bg-|text-|px-|py-|mt-|mb-|mx-|w-|h-|size-|rounded-|border-|hover:|sm:|md:|lg:|z-\d|aspect-|object-)\b", s):
        return True
    # Identificadores slug o snake/kebab-case sin espacios
    if " " not in s and ("-" in s or "_" in s or s.islower() and s.isascii()):
        return True
    return False


def normalize_word(w: str) -> str:
    return re.sub(r"[^\wáéíóúüñÁÉÍÓÚÜÑ]", "", w).lower()


def check_text_segment(text: str, rel_path: str, line_no: int, findings: list[Finding]) -> None:
    clean = re.sub(r"\s+", " ", text).strip()
    if not clean or len(clean) < 3:
        return

    # 1. Dobles espacios dentro de una misma cadena
    if "  " in text and not text.strip().startswith("•"):
        findings.append(
            Finding("WARN", "ESPACIADO", rel_path, line_no, "Doble espacio detectado.", clean[:100])
        )

    # 2. Palabras consecutivas repetidas ("el el", "de de", "vista vista")
    for m in re.finditer(r"\b([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]{2,})\s+\1\b", clean, flags=re.IGNORECASE):
        findings.append(
            Finding(
                "ERROR",
                "REPETICIÓN",
                rel_path,
                line_no,
                f"Palabra consecutiva repetida: '{m.group(0)}'",
                clean[:110],
            )
        )

    # 3. Segmentos duplicados separados por ·, •, |, /, ,
    if any(sep in clean for sep in ("·", "•", "|", ", ")):
        parts = [p.strip() for p in re.split(r"\s*(?:·|•|\||,)\s*", clean) if p.strip()]
        seen: dict[str, str] = {}
        for part in parts:
            norm = re.sub(r"[^\wáéíóúüñ\s]", "", part.lower()).strip()
            if len(norm) >= 4 and norm in seen:
                findings.append(
                    Finding(
                        "ERROR",
                        "REPETICIÓN",
                        rel_path,
                        line_no,
                        f"Segmento duplicado: '{part}'",
                        clean[:110],
                    )
                )
            elif len(norm) >= 4:
                seen[norm] = part

    # 4. Repetición cercana de la misma palabra de contenido en la misma oración
    sentences = re.split(r"[.!?]+", clean)
    for sent in sentences:
        sent_sanitized = sent.lower()
        for idiom in ALLOWED_IDIOMS:
            sent_sanitized = sent_sanitized.replace(idiom, "")
        words = [normalize_word(w) for w in sent_sanitized.split() if normalize_word(w)]
        for idx, w in enumerate(words):
            if len(w) < 4 or w in STOPWORDS or w.isdigit():
                continue
            window = words[idx + 1 : idx + 11]
            if w in window:
                findings.append(
                    Finding(
                        "WARN",
                        "REPETICIÓN_CERCANA",
                        rel_path,
                        line_no,
                        f"Palabra '{w}' repetida muy cerca en la misma oración.",
                        sent.strip()[:110],
                    )
                )
                break

    # 5. Repetición de preposición 'para ... para' en la misma oración
    for sent in sentences:
        if len(re.findall(r"\bpara\b", sent, flags=re.IGNORECASE)) >= 2:
            findings.append(
                Finding(
                    "WARN",
                    "ESTILO",
                    rel_path,
                    line_no,
                    "Repetición de 'para' en la misma oración; considera simplificar.",
                    sent.strip()[:110],
                )
            )

    # 6. Unidades pegadas al número (ej. 88cm, 8m)
    for m in re.finditer(r"\b\d+(cm|mm|kg|km)\b", clean):
        findings.append(
            Finding(
                "WARN",
                "ESPACIADO",
                rel_path,
                line_no,
                f"Falta espacio entre número y unidad: '{m.group(0)}'",
                clean[:100],
            )
        )

    # 7. Mayúscula innecesaria tras cifra en español (ej. "1 Buceo", "4 Días")
    for m in re.finditer(r"\b\d+\s+([A-ZÁÉÍÓÚÑ][a-záéíóúñ]{2,})\b", clean):
        word = m.group(1)
        if word not in {"MXN", "SNSI", "ISO", "WRSTC", "Carly", "Veracruz", "México"}:
            findings.append(
                Finding(
                    "WARN",
                    "MAYÚSCULA",
                    rel_path,
                    line_no,
                    f"Mayúscula innecesaria tras número en español: '{m.group(0)}'",
                    clean[:100],
                )
            )

    # 8. Signos de cierre ? o ! sin signo de apertura ¿ o ¡
    if "?" in clean and "¿" not in clean and "http" not in clean and "v=" not in clean:
        findings.append(
            Finding("ERROR", "PUNTUACIÓN", rel_path, line_no, "Signo '?' sin apertura '¿'.", clean[:100])
        )
    if "!" in clean and "¡" not in clean and not clean.startswith("!"):
        findings.append(
            Finding("ERROR", "PUNTUACIÓN", rel_path, line_no, "Signo '!' sin apertura '¡'.", clean[:100])
        )

    # 9. Errores frecuentes de tildes / ortografía
    for pattern, suggestion in COMMON_TYPOS.items():
        if re.search(pattern, clean, flags=re.IGNORECASE):
            raw_match = re.search(pattern, clean, flags=re.IGNORECASE).group(0)
            if raw_match.lower() in IGNORE_TYPO_CONTEXT and raw_match.islower() and " " not in clean:
                continue
            if raw_match != suggestion and raw_match.lower() != suggestion.lower():
                findings.append(
                    Finding(
                        "ERROR",
                        "ORTOGRAFÍA",
                        rel_path,
                        line_no,
                        f"Posible tilde/ortografía: '{raw_match}' → '{suggestion}'",
                        clean[:100],
                    )
                )

    # 10. Uso de ampersand '&' en textos en español
    if " & " in clean or "&amp;" in clean:
        findings.append(
            Finding(
                "WARN",
                "ORTOGRAFÍA",
                rel_path,
                line_no,
                "Uso de '&' en español; se recomienda usar 'y'.",
                clean[:100],
            )
        )


def check_catalog_compositions(catalog_path: Path, root: Path, findings: list[Finding]) -> None:
    """Verifica concatenaciones reales en tarjetas/modales (subtitle · coverageNote y categoryLabel • coverageNote)."""
    if not catalog_path.exists():
        return
    content = catalog_path.read_text(encoding="utf-8")
    rel = str(catalog_path.relative_to(root))

    # Extrae bloques de productos de SWIMWEAR_PRODUCTS
    prod_blocks = re.findall(
        r'id:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"[\s\S]*?subtitle:\s*"([^"]+)"[\s\S]*?categoryLabel:\s*"([^"]+)"[\s\S]*?coverageNote:\s*"([^"]+)"',
        content,
    )
    for pid, name, subtitle, cat_label, cov_note in prod_blocks:
        line_no = content[: content.find(f'id: "{pid}"')].count("\n") + 1
        card_line = f"{subtitle} · {cov_note}"
        modal_line = f"{cat_label} • {cov_note}"
        check_text_segment(card_line, f"{rel} [Tarjeta {name}]", line_no, findings)
        check_text_segment(modal_line, f"{rel} [Modal {name}]", line_no, findings)


def audit_file(path: Path, root: Path, findings: list[Finding]) -> None:
    rel = str(path.relative_to(root))
    lines = path.read_text(encoding="utf-8").splitlines()

    # Ignora bloques de comentarios de documentación /* ... */
    in_block_comment = False

    for idx, raw_line in enumerate(lines, start=1):
        stripped = raw_line.strip()
        if "/*" in stripped:
            in_block_comment = True
        if in_block_comment:
            if "*/" in stripped:
                in_block_comment = False
            continue
        if stripped.startswith("//") or stripped.startswith("*"):
            continue
        if any(stripped.startswith(pref) for pref in CODE_ATTR_PREFIXES):
            continue

        # 1) Cadenas entre comillas dobles en propiedades de texto / TS
        for m in re.finditer(r'"([^"\\]*(?:\\.[^"\\]*)*)"', raw_line):
            val = m.group(1)
            # Evita valores asignados a atributos de código en la misma línea
            prefix = raw_line[: m.start()].rstrip()
            if any(prefix.endswith(k) for k in ("className=", "id=", "href=", "src=", "key=", "type=", "d=", "viewBox=", "stroke=", "fill=", "rel=", "target=", "htmlFor=", "inputMode=", "style=")):
                continue
            if not is_likely_code_string(val, raw_line):
                check_text_segment(val, rel, idx, findings)

        # 2) Texto JSX directo entre > ... <
        for m in re.finditer(r">([^<>{}]+)<", raw_line):
            txt = m.group(1).strip()
            if txt and not is_likely_code_string(txt, raw_line):
                check_text_segment(txt, rel, idx, findings)


def main() -> int:
    target = Path(sys.argv[1] if len(sys.argv) > 1 else "src").resolve()
    root = target.parent if target.name == "src" else target
    findings: list[Finding] = []

    for dirpath, _, filenames in os.walk(target):
        for fname in sorted(filenames):
            if not fname.endswith((".ts", ".tsx")):
                continue
            if fname in EXCLUDED_FILENAMES:
                continue
            fpath = Path(dirpath) / fname
            audit_file(fpath, root, findings)

    check_catalog_compositions(target / "data" / "catalog.ts", root, findings)

    # Deduplicar hallazgos idénticos
    unique: list[Finding] = []
    seen = set()
    for f in findings:
        k = (f.severity, f.category, f.file, f.line, f.message)
        if k not in seen:
            seen.add(k)
            unique.append(f)

    errors = [f for f in unique if f.severity == "ERROR"]
    warns = [f for f in unique if f.severity == "WARN"]

    print(f"=== AUDITORÍA DE ORTOGRAFÍA Y REPETICIÓN ({target}) ===")
    print(f"Errores críticos: {len(errors)} | Advertencias de estilo/ortografía: {len(warns)}\n")

    for f in unique:
        print(f"[{f.severity}] ({f.category}) {f.file}:{f.line}")
        print(f"  -> {f.message}")
        print(f"     \"{f.snippet}\"")

    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())

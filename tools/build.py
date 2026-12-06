#!/usr/bin/env python3
"""Prepara «Una noche en Burbuja» para compartir. Solo usa la biblioteca estándar de Python 3.

    python3 tools/build.py

1. fonts/fonts.js: incrusta Inter y Manrope (fonts/*.woff2, licencia OFL) como datos dentro de un
   script clásico. Así las fuentes funcionan también al abrir index.html con doble clic (file://),
   donde los navegadores no dejan cargar fuentes sueltas.
2. dist/una-noche-en-burbuja.html: un único archivo con todo dentro (estilos, fuentes, datos y
   lógica). Se puede mandar por correo, subir a Classroom, Moodle o Drive, o llevar en un USB,
   y se abre sin conexión con doble clic.
"""
import base64
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = [
    # (familia, archivo, rango de pesos)
    ("Inter", "inter-latin-wght-normal.woff2", "100 900"),
    ("Manrope", "manrope-latin-wght-normal.woff2", "200 800"),
]


def build_fonts() -> str:
    rules = []
    for family, name, weights in FONTS:
        data = base64.b64encode((ROOT / "fonts" / name).read_bytes()).decode("ascii")
        rules.append(
            "@font-face{font-family:%s;font-style:normal;font-display:swap;font-weight:%s;"
            "src:url(data:font/woff2;base64,%s) format('woff2')}" % (family, weights, data)
        )
    js = (
        "/* Fuentes incrustadas: Inter y Manrope (SIL Open Font License 1.1, ver fonts/OFL.txt).\n"
        "   Archivo generado por tools/build.py a partir de los .woff2 de esta carpeta: no lo edites a mano.\n"
        "   Van como datos dentro del script para que funcionen al abrir index.html con doble clic. */\n"
        "(function () { var s = document.createElement(\"style\"); s.textContent = \"%s\"; "
        "(document.head || document.documentElement).appendChild(s); })();\n" % "".join(rules)
    )
    (ROOT / "fonts" / "fonts.js").write_text(js, encoding="utf-8")
    return js


def inline_scripts(html: str) -> str:
    def repl(m: re.Match) -> str:
        src = m.group(1)
        path = ROOT / src
        if not path.is_file():
            sys.exit(f"No encuentro {src}")
        code = path.read_text(encoding="utf-8").replace("</script", "<\\/script")
        return f"<script>/* {src} */\n{code}\n</script>"

    return re.sub(r'<script src="([^"]+)"></script>', repl, html)


def build_dist() -> pathlib.Path:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    out = inline_scripts(html)
    if re.search(r'<(script|link)[^>]+(src|href)="(?!https?:|#|data:)', out):
        sys.exit("Queda algún archivo enlazado sin incrustar")
    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    target = dist / "una-noche-en-burbuja.html"
    target.write_text(out, encoding="utf-8")
    return target


if __name__ == "__main__":
    build_fonts()
    t = build_dist()
    print(f"fonts/fonts.js y {t.relative_to(ROOT)} ({t.stat().st_size // 1024} KB) listos.")

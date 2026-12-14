#!/usr/bin/env python3
"""Builds dist/index.html (host anywhere) and dist/page.html (claude.ai artifact body)."""
from pathlib import Path
root = Path(__file__).parent
src = lambda n: (root / "src" / n).read_text()
title = "<title>ADWAIT. studio archive</title>"
search = '<meta name="claude:search" content="ADWAIT. personal portfolio with an interactive 3D studio room, art gallery, quant lab and synth deck inside the room, internships, electronics board, project case studies, meteor cursor and an in-browser archive editor. Dark monochrome, chrome and editorial type.">'
fonts = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap">'
style = f"<style>\n{src('styles.css')}</style>"
three = '<script src="https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js"></script>'
js = lambda *names: "".join(f"<script>\n{src(n)}</script>\n" for n in names)
scripts = three + "\n" + js("scenes.js", "data.js", "core.js", "room.js", "sections.js", "labs.js", "cms.js", "hero.js", "fx.js", "main.js")
(root / "dist").mkdir(exist_ok=True)
page = f'{title}\n{search}\n<meta name="claude:viewport-fit-sides" content="cover">\n{fonts}\n{style}\n{src("body.html")}\n{scripts}'
(root / "dist/page.html").write_text(page)
reset = "<style>:root{padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>"
(root / "dist/index.html").write_text(
    f'<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
    f'<title>ADWAIT.</title>\n<meta name="description" content="An interactive archive of systems engineering, hardware, quantitative finance, art, sound and sport.">\n'
    f'{reset}\n{fonts}\n{style}\n</head>\n<body>\n{src("body.html")}\n<script>window.ADWAIT_STANDALONE=true</script>\n{scripts}</body>\n</html>\n')
print("built", len(page))

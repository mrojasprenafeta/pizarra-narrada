# Atajo para agregar lecciones rápido:  python d.py <<'EOF'
# título | frase que se dice
# Título grande
# caja uno > caja dos > caja tres      (fila con flechas)
# - texto suelto        + en azul        x en rojo
# EOF
import json, sys, io

lineas = [l.strip() for l in io.TextIOWrapper(sys.stdin.buffer, encoding='utf-8') if l.strip()]
titulo, say = (x.strip() for x in lineas[0].split('|', 1))
filas = lineas[1:]
draw, alto = [], 540 / max(len(filas), 1)
for i, f in enumerate(filas):
    y = int(30 + alto * i + alto / 2)
    if '>' in f:
        cajas = [c.strip() for c in f.split('>')]
        paso = 960 // len(cajas)
        ancho = paso - 45
        for k, c in enumerate(cajas):
            x = 20 + paso * k
            draw.append({"t": "box", "p": [x, y - 40, ancho, 80], "text": c, "size": 22})
            if k < len(cajas) - 1:
                draw.append({"t": "arrow", "p": [x + ancho + 4, y, x + paso - 4, y]})
    else:
        color = {'+': 'ok', 'x': 'bad', '-': 'ink'}.get(f[:1]) if f[1:2] == ' ' else None
        draw.append({"t": "text", "p": [500, y + 10], "text": f[2:] if color else f,
                     "anchor": "middle", "size": 32, "c": color or 'ink'})
leccion = {"title": titulo, "steps": [{"say": say, "clear": True, "draw": draw}]}
s = open('lecciones.js', encoding='utf-8-sig').read()
j = s.index('// LECCIÓN NUEVA AQUÍ')
s = s[:j] + ',' + json.dumps(leccion, ensure_ascii=False) + '\n' + s[j:]
open('lecciones.js', 'w', encoding='utf-8').write(s)
print('ok', titulo)

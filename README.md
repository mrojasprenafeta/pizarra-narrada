# Pizarra narrada

Una pizarra en el navegador que dibuja a mano alzada mientras se explica un tema. Nació para estudiar con
[Claude Code](https://claude.com/claude-code): se le pide una explicación, escribe la lección y la página la dibuja
sola, sin recargar. También sirve sin asistente, escribiendo las lecciones a mano.

## Uso

```bash
python -m http.server 8767
```

Abre http://localhost:8767, elige un tema y pulsa **Repetir**. Necesita internet: las librerías de dibujo
(rough.js, lucide, mermaid) se cargan desde un CDN con verificación de integridad.

Para agregar una lección rápida:

```bash
python d.py <<'FIN'
Mi tema | La frase que acompaña el dibujo
entrada > proceso > salida
+ una nota en azul
FIN
```

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | Motor de dibujo, voz del navegador y controles |
| `lecciones.js` | Las lecciones; la página lo relee mientras está abierta |
| `d.py` | Atajo para agregar una lección desde texto |
| `senal.ps1` | Opcional, solo Windows: avisa cuando suena audio para dibujar al ritmo de una llamada de voz. Mide el nivel, no graba |
| `CLAUDE.md` | Instrucciones para que Claude Code use la pizarra |

Hecho con apoyo de Claude Code.

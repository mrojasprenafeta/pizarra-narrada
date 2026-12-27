/* LECCIONES DE LA PIZARRA. La página abierta relee este archivo cada 2 s:
   al agregar un paso o una lección, se dibuja sola, sin recargar.
   Lienzo: 1000 x 570, (0,0) arriba a la izquierda. El título de cada lección debe ser único.

   Paso: {say:"frase", clear:true (borra antes), base:[aparece de golpe], draw:[aparece mientras habla]}
   Momento de cada dibujo (opcional): on:"palabra de la frase", o at:0..1. Sin eso, se reparten solos.
   Color c: ink soft ok(azul) bad(rojo) rule(morado) hi(naranja)
     {t:"text",    p:[x,y], text:"una línea\notra", size:20, anchor:"start|middle|end", bold:true, rot:-90}
     {t:"icon",    p:[centroX,centroY], name:"database", size:72, text:"etiqueta debajo"}   nombres: lucide.dev/icons
     {t:"box",     p:[x,y,ancho,alto], text:"opcional", size:24, fill:true|false|"hachure"}
     {t:"ellipse", p:[centroX,centroY,ancho,alto], text:"opcional", fill:...}
     {t:"arrow",   p:[x1,y1,x2,y2], bend:40}   (bend curva la flecha; negativo = hacia el otro lado)
     {t:"line",    p:[x1,y1,x2,y2], dash:true, bend:0}
     {t:"path",    d:"M0 0 Q50 50 100 0", fill:true, stroke:false}   (forma o curva SVG libre)
     {t:"dot"|"cross"|"ring", pts:[[x,y],...], r:18}
     {mermaid:"flowchart LR\n A[Uno] --> B[Dos]", p:[x,y,ancho,alto]}   (p opcional; úsalo en un paso con clear:true)
   Íconos útiles: user users database server cloud brain-circuit bot cpu file-text search message-square image mic
     shield-check shield-alert lock bell refresh-cw eye settings target tag layers boxes workflow clock dollar-sign
     credit-card landmark laptop smartphone plane chart-line triangle-alert circle-check circle-x lightbulb book-open  */
window.LECCIONES = [
{"title": "Pizarra", "steps": [{"say": "Pizarra en blanco.", "clear": true, "draw": []}]}
,{"title": "Cómo funciona un RAG", "steps": [{"say": "Un RAG primero busca en tus documentos.", "clear": true, "draw": [{"t": "box", "p": [60, 120, 240, 90], "text": "pregunta"}, {"t": "arrow", "p": [305, 165, 375, 165]}, {"t": "box", "p": [380, 120, 240, 90], "text": "buscador"}, {"t": "arrow", "p": [625, 165, 695, 165]}, {"t": "box", "p": [700, 120, 240, 90], "text": "trozos"}]}, {"say": "Después el modelo responde solo con lo que encontró.", "draw": [{"t": "arrow", "p": [820, 215, 820, 325]}, {"t": "box", "p": [700, 330, 240, 90], "text": "LLM"}, {"t": "arrow", "p": [695, 375, 625, 375]}, {"t": "box", "p": [380, 330, 240, 90], "text": "respuesta"}]}]}
// LECCIÓN NUEVA AQUÍ
];

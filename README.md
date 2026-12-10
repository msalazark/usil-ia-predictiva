# Laboratorio de Casos de IA Predictiva · sesiones 1 a 4 para Netlify

## Contenido
- `public/index.html`: índice con enlaces a las sesiones y a cada sección.
- `public/nav.js`: barra de sesiones y botones anterior/siguiente (conserva `?sala=`).
- `public/sesion-1.html`: laboratorio de la sesión 1 (no usa votos).
- `public/sesion-2.html`: Dinámicas 2 (Personas) y 3 (Finanzas) + pestaña Grupo.
- `public/sesion-3.html`: Dinámicas de Operaciones y autopsia + pestaña Grupo.
- `public/sesion-4.html`: Del caso al agente: anatomía, autopsia exprés, taller con ficha de seis pasos y descarga de instrucciones (.md), prueba cruzada y playbook del aula.
- `netlify/functions/votos.mjs`: guarda y lee las decisiones del aula con Netlify Blobs.

## Publicar
La función necesita instalar `@netlify/blobs`, así que **no uses el arrastrar y soltar de Netlify Drop**.
1. Sube esta carpeta a un repositorio de GitHub y conéctalo en Netlify (Add new site > Import an existing project),
   o desde esta carpeta ejecuta: `npm install` y luego `npx netlify-cli deploy --prod`.
2. No hace falta configurar nada más: `netlify.toml` ya indica la carpeta `public` y la de funciones.

## Uso en clase
- Cada participante abre el enlace, juega y pulsa "Enviar mi decisión". La pestaña Grupo se actualiza cada 3 segundos.
- Salas: `sesion-2.html?sala=grupo-a` separa los votos por grupo o por fecha. Sin parámetro se usa la sala `general`.
- Rondas: la pestaña Grupo tiene rondas 1, 2 y 3; cada ronda y cada sesión guardan votos por separado.
- Sesión 4: la ficha y las instrucciones de cada equipo se guardan solo en su navegador; al aula se envían la autopsia y la prueba cruzada.
- Para empezar de cero, usa un nombre de sala nuevo (por ejemplo `?sala=usil-2026-12-11`).
- Si la página se abre como archivo suelto (sin Netlify), funciona igual, pero las decisiones no se comparten.

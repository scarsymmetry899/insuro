# Mockup source

HTML/CSS used to render the approved-direction lighter mockups in \`../screens/\`.

- \`bare_NN_*.html\`: each screen, self-contained (includes \`base.css\` inline). Open in a browser to inspect exact markup, colours and spacing. Image paths point to \`../assets/3d/\`.
- \`base.css\`: shared design tokens and component classes.
- \`overview.html\`, \`hero.html\`: the overview board and hero compositions.
- \`build.py\`, \`compose.py\`: the Python generators that produced the HTML (icon SVG paths and the logo mark are in \`build.py\`). They were written for the original folder layout; adjust paths if you re-run them.

These are design references, not app code. Build the app in Next.js + Tailwind.

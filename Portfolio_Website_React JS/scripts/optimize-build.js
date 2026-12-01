// Runs after `react-scripts build` (see the "postbuild" script in package.json).
//
// 1. Inlines the main stylesheet into index.html. The CSS is small, and an
//    external stylesheet blocks the first paint for a whole extra round trip.
// 2. Preloads the Inter latin font, so the text is not drawn in a fallback font
//    first. The file name is hashed per build, so it has to be found here.
//
// Both steps are skipped, with a message, if the files are not where expected,
// so a failed optimization never breaks the build.

const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, '..', 'build');
const indexPath = path.join(buildDir, 'index.html');

let html = fs.readFileSync(indexPath, 'utf8');

// 1. Inline the stylesheet
const cssLink = html.match(/<link href="(\/static\/css\/main\.[a-f0-9]+\.css)" rel="stylesheet"\s*\/?>/);
if (cssLink) {
    const cssFile = path.join(buildDir, cssLink[1]);
    const css = fs.readFileSync(cssFile, 'utf8').replace(/\/\*# sourceMappingURL=.*?\*\//g, '');
    html = html.replace(cssLink[0], () => `<style>${css}</style>`);
    console.log(`optimize-build: inlined ${cssLink[1]} (${(css.length / 1024).toFixed(1)} KB)`);
} else {
    console.log('optimize-build: stylesheet link not found, skipped inlining');
}

// 2. Preload the main font
const mediaDir = path.join(buildDir, 'static', 'media');
const inter = fs.existsSync(mediaDir)
    ? fs.readdirSync(mediaDir).find((name) => /^inter-latin-wght-normal\.[a-f0-9]+\.woff2$/.test(name))
    : null;
if (inter) {
    const tag = `<link rel="preload" href="/static/media/${inter}" as="font" type="font/woff2" crossorigin>`;
    html = html.replace('</head>', () => `${tag}</head>`);
    console.log(`optimize-build: preloading ${inter}`);
} else {
    console.log('optimize-build: Inter font file not found, skipped preload');
}

fs.writeFileSync(indexPath, html);

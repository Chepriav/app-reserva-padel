/**
 * Script para inyectar meta tags de PWA en el HTML generado por Expo
 * iOS Safari requiere estos meta tags para modo standalone
 */

const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'dist', 'index.html');

const metaTags = `
    <!-- PWA iOS Meta Tags -->
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="Reserva Pádel" />

    <!-- iOS 26 tints the status bar area and its soft edge with the page
         background colour: make it the header navy instead of white/grey -->
    <style>html, body { background-color: #1a365d; }</style>

    <!-- PWA Icons -->
    <link rel="manifest" href="/manifest.json" />
    <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/icon-180.png" />
`;

try {
  let html = fs.readFileSync(indexPath, 'utf8');

  // Inyectar después de </title>
  html = html.replace('</title>', '</title>' + metaTags);

  // viewport-fit=cover enables env(safe-area-inset-*) so the tab bar can
  // stay clear of the iPhone home indicator in the installed PWA
  html = html.replace(
    /<meta name="viewport" content="([^"]*)"/,
    (match, content) => (content.includes('viewport-fit')
      ? match
      : `<meta name="viewport" content="${content}, viewport-fit=cover"`),
  );

  fs.writeFileSync(indexPath, html);
  console.log('PWA meta tags injected successfully');
} catch (error) {
  console.error('Error injecting PWA meta tags:', error);
  process.exit(1);
}

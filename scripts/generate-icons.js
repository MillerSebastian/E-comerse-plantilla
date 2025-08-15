import fs from "fs";
import path from "path";

// Crear directorio scripts si no existe
const scriptsDir = path.join(process.cwd(), "scripts");
if (!fs.existsSync(scriptsDir)) {
  fs.mkdirSync(scriptsDir);
}

// Crear iconos básicos usando Canvas API (simulado)
const iconSizes = [72, 96, 128, 144, 152, 192, 384, 512];

console.log("🎨 Generando iconos para PWA...");

// Crear iconos básicos como SVG y convertirlos a PNG
iconSizes.forEach((size) => {
  const svgContent = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="${size}" height="${size}" rx="${size * 0.25}" fill="#f59e0b"/>
    <rect x="${size * 0.2}" y="${size * 0.3}" width="${size * 0.6}" height="${
    size * 0.1
  }" rx="${size * 0.05}" fill="white"/>
    <rect x="${size * 0.2}" y="${size * 0.45}" width="${size * 0.6}" height="${
    size * 0.1
  }" rx="${size * 0.05}" fill="white"/>
    <rect x="${size * 0.2}" y="${size * 0.6}" width="${size * 0.4}" height="${
    size * 0.1
  }" rx="${size * 0.05}" fill="white"/>
    <circle cx="${size * 0.75}" cy="${size * 0.25}" r="${
    size * 0.125
  }" fill="#f97316"/>
    <path d="M${size * 0.6875} ${size * 0.1875}l${size * 0.125} ${
    size * 0.125
  } ${size * 0.125}-${size * 0.125}" stroke="white" stroke-width="${
    size * 0.02
  }" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

  // Guardar como SVG temporal
  const svgPath = path.join(
    process.cwd(),
    "public",
    `icon-${size}x${size}.svg`
  );
  fs.writeFileSync(svgPath, svgContent);

  console.log(`✅ Icono ${size}x${size} generado`);
});

// Crear favicon PNG
const faviconSizes = [16, 32];
faviconSizes.forEach((size) => {
  const svgContent = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="${size}" height="${size}" rx="${size * 0.25}" fill="#f59e0b"/>
    <rect x="${size * 0.2}" y="${size * 0.3}" width="${size * 0.6}" height="${
    size * 0.1
  }" rx="${size * 0.05}" fill="white"/>
    <rect x="${size * 0.2}" y="${size * 0.45}" width="${size * 0.6}" height="${
    size * 0.1
  }" rx="${size * 0.05}" fill="white"/>
    <rect x="${size * 0.2}" y="${size * 0.6}" width="${size * 0.4}" height="${
    size * 0.1
  }" rx="${size * 0.05}" fill="white"/>
    <circle cx="${size * 0.75}" cy="${size * 0.25}" r="${
    size * 0.125
  }" fill="#f97316"/>
    <path d="M${size * 0.6875} ${size * 0.1875}l${size * 0.125} ${
    size * 0.125
  } ${size * 0.125}-${size * 0.125}" stroke="white" stroke-width="${
    size * 0.02
  }" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

  const svgPath = path.join(
    process.cwd(),
    "public",
    `favicon-${size}x${size}.svg`
  );
  fs.writeFileSync(svgPath, svgContent);

  console.log(`✅ Favicon ${size}x${size} generado`);
});

// Crear apple-touch-icon
const appleTouchIconSvg = `<svg width="180" height="180" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="180" height="180" rx="45" fill="#f59e0b"/>
  <rect x="36" y="54" width="108" height="18" rx="9" fill="white"/>
  <rect x="36" y="81" width="108" height="18" rx="9" fill="white"/>
  <rect x="36" y="108" width="72" height="18" rx="9" fill="white"/>
  <circle cx="135" cy="45" r="22.5" fill="#f97316"/>
  <path d="M123.75 33.75l22.5 22.5 22.5-22.5" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const appleTouchIconPath = path.join(
  process.cwd(),
  "public",
  "apple-touch-icon.svg"
);
fs.writeFileSync(appleTouchIconPath, appleTouchIconSvg);

console.log("✅ Apple Touch Icon generado");

// Crear safari-pinned-tab
const safariPinnedTabSvg = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 0C3.6 0 0 3.6 0 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 14c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6z" fill="#f59e0b"/>
  <path d="M6 6h4v1H6V6zm0 2h4v1H6V8zm0 2h3v1H6v-1z" fill="white"/>
</svg>`;

const safariPinnedTabPath = path.join(
  process.cwd(),
  "public",
  "safari-pinned-tab.svg"
);
fs.writeFileSync(safariPinnedTabPath, safariPinnedTabSvg);

console.log("✅ Safari Pinned Tab generado");

console.log("🎉 Todos los iconos han sido generados!");
console.log(
  "📝 Nota: Estos son iconos SVG. Para producción, considera convertir a PNG usando herramientas como:"
);
console.log("   - https://realfavicongenerator.net/");
console.log("   - https://www.pwabuilder.com/imageGenerator");
console.log("   - https://favicon.io/");

const fs = require('fs');
const path = require('path');

// Target paths
const dataFile = path.join(__dirname, '../js/data.js');
const logoDir = path.join(__dirname, '../assets/logos');
const svgDir = path.join(logoDir, 'svg');

if (!fs.existsSync(svgDir)) {
    fs.mkdirSync(svgDir, { recursive: true });
}

// Read data.js as a string and extract the array
const dataText = fs.readFileSync(dataFile, 'utf8');
const brandsMatch = dataText.match(/const BRANDS\s*=\s*(\[[\s\S]*?\]);/);

if (!brandsMatch) {
    console.error("Could not find BRANDS array in data.js");
    process.exit(1);
}

let brands = [];
try {
    // We can evaluate the array part directly if it's pure JSON-like
    brands = eval(brandsMatch[1]);
} catch (e) {
    console.error("Failed to parse BRANDS array:", e);
    process.exit(1);
}

let pngCount = 0;
let svgCount = 0;
let brokenCount = 0;

console.log(`Starting audit of ${brands.length} brands...`);

brands.forEach(brand => {
    const pngPath = path.join(__dirname, '..', brand.logo_url);
    const svgPath = path.join(__dirname, '..', brand.logo_svg);
    
    let hasPng = false;
    if (fs.existsSync(pngPath)) {
        const stats = fs.statSync(pngPath);
        if (stats.size > 500) {
            hasPng = true;
            pngCount++;
        }
    }
    
    if (!hasPng) {
        // Check if SVG exists
        if (fs.existsSync(svgPath)) {
            svgCount++;
        } else {
            // Generate fallback SVG (Tier 5)
            const initials = brand.name_en.substring(0, 2).toUpperCase();
            const svgContent = `
<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <rect width="100" height="100" rx="12" fill="#f0f0f0"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="40" font-weight="bold" fill="#333">${initials}</text>
</svg>`.trim();
            fs.writeFileSync(svgPath, svgContent);
            svgCount++;
            brokenCount++;
        }
    }
});

console.log("--- Audit Results ---");
console.log(`Verified Real PNGs: ${pngCount}`);
console.log(`SVG Fallbacks: ${svgCount}`);
console.log(`Corrected/Missing: ${brokenCount}`);
console.log(`Total Brands Checked: ${brands.length}`);

if (pngCount + svgCount !== brands.length) {
    console.error("Mismatch in total counts!");
}

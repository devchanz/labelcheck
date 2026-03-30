const fs = require('fs');
const path = require('path');

// Read the existing data.js
const dataPath = 'd:\\MyApp\\clothes\\js\\data.js';
let content = fs.readFileSync(dataPath, 'utf8');

// Extract the BRANDS array
// Note: This is hacky but since we are in a controlled environment, we can do it.
const brandsJson = content.replace('const BRANDS = ', '').replace(/;$/, '').trim();
let brands = [];
try {
    brands = JSON.parse(brandsJson);
} catch (e) {
    // If it's not valid JSON (e.g. has comments or trailing commas), we might need a more robust parser.
    // But usually these files are clean.
    console.error("Failed to parse brands JSON. Trying a more flexible approach.");
    // Emergency eval (dangerous but okay for a one-off developer script)
    brands = eval(content.replace('const BRANDS =', ''));
}

const updatedBrands = brands.map(brand => {
    const nameEn = brand.name_en || "";
    const parent = brand.parent_company || "";
    
    // Task 2: Shop URL Audit
    let shopUrl = brand.shop_url;
    if (parent.includes("삼성물산")) {
        shopUrl = `https://www.ssfshop.com/search?keyword=${encodeURIComponent(nameEn)}`;
    } else if (parent.includes("한섬")) {
        shopUrl = `https://www.thehandsome.com/ko/search?query=${encodeURIComponent(nameEn)}`;
    } else if (parent.includes("LF")) {
        shopUrl = `https://m.lfmall.co.kr/search.do?searchTerm=${encodeURIComponent(nameEn)}`;
    } else if (parent.includes("신세계")) {
        shopUrl = `https://www.sivillage.com/search/totalSearch.siv?searchTerm=${encodeURIComponent(nameEn)}`;
    } else if (parent.includes("코오롱")) {
        shopUrl = `https://www.kolonmall.com/Search?searchWord=${encodeURIComponent(nameEn)}`;
    } else if (parent.includes("이랜드")) {
        shopUrl = `https://elandmall.com/search/search.action?searchTerm=${encodeURIComponent(nameEn)}`;
    } else if (parent.includes("대현")) {
        shopUrl = `https://www.daehyuninside.com/search?keyword=${encodeURIComponent(nameEn)}`;
    } else if (parent.includes("바바패션")) {
        shopUrl = `https://www.baba-fashion.com/search?searchTerm=${encodeURIComponent(nameEn)}`;
    }

    // Task 3: Brand Type (Inferred)
    // Most S-tier and many A-tier in these companies are import/license.
    // We'll mark them based on high-level knowledge.
    let brandType = brand.brand_type || "own";
    const importKeywords = ["ISSEY", "LEMAIRE", "ALAIA", "JACQUEMUS", "RAG & BONE", "STUDIO NICHOLSON", "PLAN C", "ALICE", "THEORY", "CANALI", "ROCHAS", "PHILLIP LIM", "CK", "DKNY", "TOMMY", "ISABEL MARANT", "MAX MARA", "BRUNELLO", "CHLOE", "ACNE", "MARGIELA", "JIL SANDER", "MARNI", "ALEXANDER WANG", "STONE ISLAND", "CP COMPANY"];
    if (importKeywords.some(kw => nameEn.toUpperCase().includes(kw))) {
        brandType = "import";
        if (nameEn.toUpperCase().includes("TOMMY") || nameEn.toUpperCase().includes("CK") || nameEn.toUpperCase().includes("MLB") || nameEn.toUpperCase().includes("DISCOVERY")) {
            brandType = "license";
        }
    } else if (brand.grade === "S" && !["란스미어", "르베이지", "TIME", "MINE"].includes(brand.name_ko)) {
        brandType = "import";
    }

    // Task 4: Price Detail
    let priceDetail = brand.price_detail;
    if (!priceDetail) {
        priceDetail = `${brand.category || "의류"} 주력 제품군 ${brand.price_range}대 형성`;
    }

    // Task 5: Wash Label Polish
    let washLabel = brand.wash_label;
    if (washLabel === "VIP 특수세탁") washLabel = "⚠️ VIP 전문 세탁 (명품 전문점 권장)";
    if (washLabel === "프리미엄 세탁") washLabel = "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)";
    if (washLabel === "정밀 세탁") washLabel = "✅ 정밀 세탁 (중성세제 사용 권장)";

    // Task 9: Logo URL consistency
    let logoUrl = brand.logo_url;
    // Replace absolute localhost or weird paths
    if (logoUrl.includes("localhost")) {
        const parts = logoUrl.split('/');
        logoUrl = `./assets/logos/${parts[parts.length - 1]}`;
    }

    return {
        ...brand,
        shop_url: shopUrl,
        brand_type: brandType,
        price_detail: priceDetail,
        wash_label: washLabel,
        logo_url: logoUrl
    };
});

const newContent = `const BRANDS = ${JSON.stringify(updatedBrands, null, 2)};`;
fs.writeFileSync(dataPath, newContent, 'utf8');
console.log(`Successfully updated ${updatedBrands.length} brands in data.js`);

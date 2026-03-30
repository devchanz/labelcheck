const BRANDS = [
  {
    "id": "ss_lansmere",
    "name_ko": "란스미어",
    "name_en": "LANSMERE",
    "parent_company": "삼성물산 패션부문",
    "grade": "S",
    "price_range": "200~500만원",
    "price_detail": "MTM 수트 300~500만원대 / 기성복 자켓 150~300만원대",
    "brand_type": "own",
    "category": "남성복",
    "sub_lines": [
      "Bespoke",
      "MTM",
      "Premium Ready"
    ],
    "risk_materials": [
      "cashmere",
      "silk",
      "vicuña"
    ],
    "wash_label": "⚠️ 100% 수작업 공정 — 반드시 하이엔드 전문 세탁점 의뢰",
    "logo_url": "./assets/logos/ss_lansmere.png",
    "logo_fallback": "initial",
    "notes": "최고급 남성 수트, 해외 고가 원단 편집숍 겸업",
    "chosung": "ㄹㅅㅁㅇ",
    "search_keywords": "란스미어lansmereㄹㅅㅁㅇ삼성물산패션부문bespokemtmpremiumready 란스미어 lansmere ㄹㅅㅁㅇ 삼성물산 패션부문 bespoke mtm premium ready",
    "shop_url": "https://www.ssfshop.com/search?keyword=LANSMERE",
    "logo_svg": "./assets/logos/svg/ss_lansmere.svg"
  },
  {
    "id": "ss_lebeige",
    "name_ko": "르베이지",
    "name_en": "LE BEIGE",
    "parent_company": "삼성물산 패션부문",
    "grade": "S",
    "price_range": "150~400만원",
    "price_detail": "코트 200~400만원대 / 원피스 100~150만원대",
    "brand_type": "own",
    "category": "여성복",
    "sub_lines": [
      "Premium Women's"
    ],
    "risk_materials": [
      "cashmere",
      "silk"
    ],
    "wash_label": "⚠️ 고가 천연소재(캐시미어/실크) 비중 매우 높음 — 스팀 주의",
    "logo_url": "./assets/logos/ss_lebeige.png",
    "logo_fallback": "initial",
    "notes": "시니어 타겟 고급 여성복",
    "chosung": "ㄹㅂㅇㅈ",
    "search_keywords": "르베이지lebeigeㄹㅂㅇㅈ삼성물산패션부문premiumwomen's 르베이지 le beige ㄹㅂㅇㅈ 삼성물산 패션부문 premium women's",
    "shop_url": "https://www.ssfshop.com/search?keyword=LE%20BEIGE",
    "logo_svg": "./assets/logos/svg/ss_lebeige.svg"
  },
  {
    "id": "ss_alaïa",
    "name_ko": "알라이아",
    "name_en": "ALAÏA",
    "parent_company": "삼성물산 패션부문",
    "grade": "S",
    "price_range": "200~800만원",
    "price_detail": "니트 원피스 200~500만원대 / 가방 150~300만원대",
    "brand_type": "import",
    "category": "여성복",
    "sub_lines": [
      "RTW",
      "Knit",
      "Accessories"
    ],
    "risk_materials": [
      "silk",
      "leather",
      "knit"
    ],
    "wash_label": "⚠️ 특수 펀칭 가죽 및 고밀도 니트 — 마찰 및 올풀림 주의",
    "logo_url": "./assets/logos/svg/ss_alaïa.svg",
    "logo_fallback": "initial",
    "notes": "파리 쿠튀르 하우스, 니트·바디컨 전문",
    "chosung": "ㅇㄹㅇㅇ",
    "search_keywords": "알라이아alaïaㅇㄹㅇㅇ삼성물산패션부문rtwknitaccessories 알라이아 alaïa ㅇㄹㅇㅇ 삼성물산 패션부문 rtw knit accessories",
    "shop_url": "https://www.ssfshop.com/search?keyword=ALA%C3%8FA",
    "logo_svg": "./assets/logos/svg/ss_alaïa.svg"
  },
  {
    "id": "ss_lemaire",
    "name_ko": "르메르",
    "name_en": "LEMAIRE",
    "parent_company": "삼성물산 패션부문",
    "grade": "S",
    "price_range": "100~300만원",
    "price_detail": "코트 150~300만원대 / 범백 100~200만원대",
    "brand_type": "import",
    "category": "캐주얼",
    "sub_lines": [
      "Men",
      "Women",
      "Accessories"
    ],
    "risk_materials": [
      "wool",
      "silk"
    ],
    "wash_label": "⚠️ 드라이클리닝 편차 주의 — 가죽 트리밍 이염 주의",
    "logo_url": "./assets/logos/svg/ss_lemaire.svg",
    "logo_fallback": "clearbit",
    "notes": "미니멀 프렌치 컨템포러리",
    "chosung": "ㄹㅁㄹ",
    "search_keywords": "르메르lemaireㄹㅁㄹ삼성물산패션부문menwomenaccessories 르메르 lemaire ㄹㅁㄹ 삼성물산 패션부문 men women accessories",
    "shop_url": "https://www.ssfshop.com/search?keyword=LEMAIRE",
    "logo_svg": "./assets/logos/svg/ss_lemaire.svg"
  },
  {
    "id": "ss_commedesgarçons",
    "name_ko": "꼼데가르송",
    "name_en": "COMME des GARÇONS",
    "parent_company": "삼성물산 패션부문",
    "grade": "S",
    "price_range": "80~500만원",
    "price_detail": "셔츠 30~50만원대 / 재킷 80~200만원대 / 가디건 35~50만원대",
    "brand_type": "import",
    "category": "캐주얼",
    "sub_lines": [
      "PLAY",
      "Homme",
      "Homme Plus",
      "Shirt",
      "Girl"
    ],
    "risk_materials": [
      "wool",
      "special fabrics"
    ],
    "wash_label": "⚠️ 하트 와펜 및 특수 프린팅 — 건조기 및 고온 다림질 절대 금지",
    "logo_url": "./assets/logos/svg/ss_commedesgarçons.svg",
    "logo_fallback": "clearbit",
    "notes": "아방가르드 패션의 대명사",
    "chosung": "ㄲㄷㄱㄹㅅ",
    "search_keywords": "꼼데가르송commedesgarçonsㄲㄷㄱㄹㅅ삼성물산패션부문playhommehommeplusshirtgirl 꼼데가르송 comme des garçons ㄲㄷㄱㄹㅅ 삼성물산 패션부문 play homme homme plus shirt girl",
    "shop_url": "https://www.ssfshop.com/search?keyword=COMME%20des%20GAR%C3%87ONS",
    "logo_svg": "./assets/logos/svg/ss_commedesgarçons.svg"
  },
  {
    "id": "ss_isseymiyake",
    "name_ko": "이세이미야케",
    "name_en": "ISSEY MIYAKE",
    "parent_company": "삼성물산 패션부문",
    "grade": "S",
    "price_range": "80~400만원",
    "price_detail": "플리츠 플리즈 40~100만원대 / 바오바오 50~120만원대",
    "brand_type": "import",
    "category": "여성복",
    "sub_lines": [
      "Pleats Please",
      "HOMME PLISSÉ",
      "BAO BAO",
      "me ISSEY MIYAKE"
    ],
    "risk_materials": [
      "pleats polyester",
      "special textiles"
    ],
    "wash_label": "⚠️ 플리츠 가공 — 열에 매우 취약함. 건조기/다림질 절대 금지",
    "logo_url": "./assets/logos/ss_isseymiyake.png",
    "logo_fallback": "clearbit",
    "notes": "플리츠 소재 변형 주의, 다림질 금지",
    "chosung": "ㅇㅅㅇㅁㅇㅋ",
    "search_keywords": "이세이미야케isseymiyakeㅇㅅㅇㅁㅇㅋ삼성물산패션부문pleatspleasehommeplissébaobaomeisseymiyake 이세이미야케 issey miyake ㅇㅅㅇㅁㅇㅋ 삼성물산 패션부문 pleats please homme plissé bao bao me issey miyake",
    "shop_url": "https://www.ssfshop.com/search?keyword=ISSEY%20MIYAKE",
    "logo_svg": "./assets/logos/svg/ss_isseymiyake.svg"
  },
  {
    "id": "ss_jacquemus",
    "name_ko": "자크뮈스",
    "name_en": "JACQUEMUS",
    "parent_company": "삼성물산 패션부문",
    "grade": "S",
    "price_range": "80~300만원",
    "price_detail": "가방 80~150만원대 / 의류 50~150만원대",
    "brand_type": "import",
    "category": "여성복",
    "sub_lines": [
      "Women",
      "Men",
      "Accessories",
      "Le Chouchou"
    ],
    "risk_materials": [
      "linen",
      "silk",
      "leather"
    ],
    "wash_label": "⚠️ 린넨 소재 변형 주의 — 밝은 색상 오염 복구 어려움",
    "logo_url": "./assets/logos/svg/ss_jacquemus.svg",
    "logo_fallback": "clearbit",
    "notes": "남프랑스 감성 모던 럭셔리",
    "chosung": "ㅈㅋㅁㅅ",
    "search_keywords": "자크뮈스jacquemusㅈㅋㅁㅅ삼성물산패션부문womenmenaccessorieslechouchou 자크뮈스 jacquemus ㅈㅋㅁㅅ 삼성물산 패션부문 women men accessories le chouchou",
    "shop_url": "https://www.ssfshop.com/search?keyword=JACQUEMUS",
    "logo_svg": "./assets/logos/svg/ss_jacquemus.svg"
  },
  {
    "id": "ss_juunj",
    "name_ko": "준지",
    "name_en": "JUUN.J",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "50~200만원",
    "price_detail": "스웨트셔츠 30~50만원대 / 아우터 80~200만원대",
    "brand_type": "own",
    "category": "남성복",
    "sub_lines": [
      "Men",
      "Women",
      "Accessories"
    ],
    "risk_materials": [
      "wool",
      "technical fabrics"
    ],
    "wash_label": "⚠️ 오버사이즈 실루엣 복원 — 보관 시 늘어남 주의",
    "logo_url": "./assets/logos/svg/ss_juunj.svg",
    "logo_fallback": "initial",
    "notes": "정욱준 디자이너 브랜드",
    "chosung": "ㅈㅈ",
    "search_keywords": "준지juun.jㅈㅈ삼성물산패션부문menwomenaccessories 준지 juun.j ㅈㅈ 삼성물산 패션부문 men women accessories",
    "shop_url": "https://www.ssfshop.com/search?keyword=JUUN.J",
    "logo_svg": "./assets/logos/svg/ss_juunj.svg"
  },
  {
    "id": "ss_galaxy",
    "name_ko": "갤럭시",
    "name_en": "GALAXY",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "50~200만원",
    "price_detail": "수트 80~180만원대 / 자켓 50~100만원대",
    "brand_type": "own",
    "category": "남성복",
    "sub_lines": [
      "Raum",
      "Classic",
      "MTM"
    ],
    "risk_materials": [
      "wool",
      "cashmere blend"
    ],
    "wash_label": "✅ 고난도 테일러링 — 수트 형태 무너짐 주의",
    "logo_url": "./assets/logos/svg/ss_galaxy.svg",
    "logo_fallback": "initial",
    "notes": "1983 런칭, 한국 대표 남성복",
    "chosung": "ㄱㄹㅅ",
    "search_keywords": "갤럭시galaxyㄱㄹㅅ삼성물산패션부문raumclassicmtm 갤럭시 galaxy ㄱㄹㅅ 삼성물산 패션부문 raum classic mtm",
    "shop_url": "https://www.ssfshop.com/search?keyword=GALAXY",
    "logo_svg": "./assets/logos/svg/ss_galaxy.svg"
  },
  {
    "id": "ss_kuho",
    "name_ko": "구호",
    "name_en": "KUHO",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "40~150만원",
    "price_detail": "코트 100~200만원대 / 블라우스 40~60만원대",
    "brand_type": "own",
    "category": "여성복",
    "sub_lines": [
      "Main",
      "Edition"
    ],
    "risk_materials": [
      "silk",
      "wool"
    ],
    "wash_label": "✅ 직선적인 실루엣 유지 — 스팀 시 원단 처짐 주의",
    "logo_url": "./assets/logos/svg/ss_kuho.svg",
    "logo_fallback": "initial",
    "notes": "한국 대표 여성복",
    "chosung": "ㄱㅎ",
    "search_keywords": "구호kuhoㄱㅎ삼성물산패션부문mainedition 구호 kuho ㄱㅎ 삼성물산 패션부문 main edition",
    "shop_url": "https://www.ssfshop.com/search?keyword=KUHO",
    "logo_svg": "./assets/logos/svg/ss_kuho.svg"
  },
  {
    "id": "ss_kuhoplus",
    "name_ko": "구호플러스",
    "name_en": "kuho plus",
    "parent_company": "삼성물산 패션부문",
    "grade": "B",
    "price_range": "20~80만원",
    "price_detail": "코트 30~60만원대 / 재킷 20~40만원대",
    "brand_type": "own",
    "category": "여성복",
    "sub_lines": [
      "Women Contemporary"
    ],
    "risk_materials": [
      "wool blend"
    ],
    "wash_label": "✅ 가성비 소재 — 물세탁 가능 항목 확인 (케어라벨 참조)",
    "logo_url": "./assets/logos/ss_kuhoplus.png",
    "logo_fallback": "initial",
    "notes": "밀레니얼 세대 타겟 2019 런칭",
    "chosung": "ㄱㅎㅍㄹㅅ",
    "search_keywords": "구호플러스kuhoplusㄱㅎㅍㄹㅅ삼성물산패션부문womencontemporary 구호플러스 kuho plus ㄱㅎㅍㄹㅅ 삼성물산 패션부문 women contemporary",
    "shop_url": "https://www.ssfshop.com/search?keyword=kuho%20plus",
    "logo_svg": "./assets/logos/svg/ss_kuhoplus.svg"
  },
  {
    "id": "ss_beanpole",
    "name_ko": "빈폴",
    "name_en": "BEANPOLE",
    "parent_company": "삼성물산 패션부문",
    "grade": "B",
    "price_range": "15~60만원",
    "price_detail": "피케 티셔츠 15~25만원대 / 아우터 40~80만원대",
    "brand_type": "own",
    "category": "캐주얼",
    "sub_lines": [
      "Men",
      "Ladies",
      "Golf",
      "Kids",
      "Accessories",
      "Sport"
    ],
    "risk_materials": [
      "cotton",
      "wool blend"
    ],
    "wash_label": "✅ 클래식 트래디셔널 — 과도한 세탁 시 색빠짐 주의",
    "logo_url": "./assets/logos/ss_beanpole.png",
    "logo_fallback": "initial",
    "notes": "한국 대표 캐주얼, 6개 서브 라인",
    "chosung": "ㅂㅍ",
    "search_keywords": "빈폴beanpoleㅂㅍ삼성물산패션부문menladiesgolfkidsaccessoriessport 빈폴 beanpole ㅂㅍ 삼성물산 패션부문 men ladies golf kids accessories sport",
    "shop_url": "https://www.ssfshop.com/search?keyword=BEANPOLE",
    "logo_svg": "./assets/logos/svg/ss_beanpole.svg"
  },
  {
    "id": "ss_rogatis",
    "name_ko": "로가디스",
    "name_en": "ROGATIS",
    "parent_company": "삼성물산 패션부문",
    "grade": "B",
    "price_range": "20~80만원",
    "price_detail": "수트 40~80만원대 / 자켓 20~50만원대",
    "brand_type": "own",
    "category": "남성복",
    "sub_lines": [
      "Classic",
      "Modern",
      "Smart Suit"
    ],
    "risk_materials": [
      "wool blend"
    ],
    "wash_label": "✅ 실용적 비즈니스 수트 — 잦은 마찰에 의한 광택 발생 주의",
    "logo_url": "./assets/logos/ss_rogatis.png",
    "logo_fallback": "initial",
    "notes": "1980 런칭, 스마트 수트 강점",
    "chosung": "ㄹㄱㄷㅅ",
    "search_keywords": "로가디스rogatisㄹㄱㄷㅅ삼성물산패션부문classicmodernsmartsuit 로가디스 rogatis ㄹㄱㄷㅅ 삼성물산 패션부문 classic modern smart suit",
    "shop_url": "https://www.ssfshop.com/search?keyword=ROGATIS",
    "logo_svg": "./assets/logos/svg/ss_rogatis.svg"
  },
  {
    "id": "ss_theaperture",
    "name_ko": "디 애퍼처",
    "name_en": "the aperture",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "40~150만원",
    "price_detail": "원피스 30~50만원대 / 재킷 40~60만원대",
    "brand_type": "own",
    "category": "여성복",
    "sub_lines": [
      "New Classic"
    ],
    "risk_materials": [
      "wool",
      "silk"
    ],
    "wash_label": "✅ 빈티지 아카이브 복각 — 특수 단추 및 장식 손상 주의",
    "logo_url": "./assets/logos/svg/ss_theaperture.svg",
    "logo_fallback": "initial",
    "notes": "뉴 클래식 컨셉",
    "chosung": "ㄷㅇㅍㅊ",
    "search_keywords": "디애퍼처theapertureㄷㅇㅍㅊ삼성물산패션부문newclassic 디 애퍼처 the aperture ㄷㅇㅍㅊ 삼성물산 패션부문 new classic",
    "shop_url": "https://www.ssfshop.com/search?keyword=the%20aperture",
    "logo_svg": "./assets/logos/svg/ss_theaperture.svg"
  },
  {
    "id": "ss_labelc",
    "name_ko": "라벨씨",
    "name_en": "Label C",
    "parent_company": "삼성물산 패션부문",
    "grade": "B",
    "price_range": "20~70만원",
    "price_detail": "의류 20~50만원대 / 뷰티 5~15만원대",
    "brand_type": "import",
    "category": "여성복",
    "sub_lines": [
      "Women"
    ],
    "risk_materials": [
      "blend"
    ],
    "wash_label": "✅ 클린 뷰티 & 라이프스타일 — 친환경 소재 세탁법 준수",
    "logo_url": "./assets/logos/ss_labelc.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄹㅂㅆ",
    "search_keywords": "라벨씨labelcㄹㅂㅆ삼성물산패션부문women 라벨씨 label c ㄹㅂㅆ 삼성물산 패션부문 women",
    "shop_url": "https://www.ssfshop.com/search?keyword=Label%20C",
    "logo_svg": "./assets/logos/svg/ss_labelc.svg"
  },
  {
    "id": "ss_beaker",
    "name_ko": "비이커",
    "name_en": "BEAKER",
    "parent_company": "삼성물산 패션부문",
    "grade": "B",
    "price_range": "30~150만원",
    "price_detail": "편집숍 입점 브랜드별 상이 (평균 30~80만원대)",
    "brand_type": "import",
    "category": "편집숍",
    "sub_lines": [
      "Multi-brand Contemporary"
    ],
    "risk_materials": [
      "varies"
    ],
    "wash_label": "⚠️ 해외 수입 브랜드별 케어라벨 필수 확인",
    "logo_url": "./assets/logos/ss_beaker.png",
    "logo_fallback": "initial",
    "notes": "컨템포러리 편집숍",
    "chosung": "ㅂㅇㅋ",
    "search_keywords": "비이커beakerㅂㅇㅋ삼성물산패션부문multi-brandcontemporary 비이커 beaker ㅂㅇㅋ 삼성물산 패션부문 multi-brand contemporary",
    "shop_url": "https://www.ssfshop.com/search?keyword=BEAKER",
    "logo_svg": "./assets/logos/svg/ss_beaker.svg"
  },
  {
    "id": "ss_10corsocomo",
    "name_ko": "10 꼬르소 꼬모",
    "name_en": "10 CORSO COMO",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "50~300만원",
    "price_detail": "티셔츠 15~30만원대 / 굿즈 5~20만원대",
    "brand_type": "import",
    "category": "편집숍",
    "sub_lines": [
      "Multi-brand Concept Store",
      "Café"
    ],
    "risk_materials": [
      "varies"
    ],
    "wash_label": "⚠️ 전용 로고 프린트 및 특수 패키징 — 전문 세탁 권장",
    "logo_url": "./assets/logos/svg/ss_10corsocomo.svg",
    "logo_fallback": "initial",
    "notes": "밀라노 본점, 청담동 위치",
    "chosung": "10ㄲㄹㅅㄲㅁ",
    "search_keywords": "10꼬르소꼬모10corsocomo10ㄲㄹㅅㄲㅁ삼성물산패션부문multi-brandconceptstorecafé 10 꼬르소 꼬모 10 corso como 10ㄲㄹㅅㄲㅁ 삼성물산 패션부문 multi-brand concept store café",
    "shop_url": "https://www.ssfshop.com/search?keyword=10%20CORSO%20COMO",
    "logo_svg": "./assets/logos/svg/ss_10corsocomo.svg"
  },
  {
    "id": "ss_ragbone",
    "name_ko": "랙앤본",
    "name_en": "rag & bone",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "30~100만원",
    "price_detail": "데님 30~50만원대 / 티셔츠 15~25만원대",
    "brand_type": "import",
    "category": "캐주얼",
    "sub_lines": [
      "Men",
      "Women",
      "Denim"
    ],
    "risk_materials": [
      "denim",
      "leather"
    ],
    "wash_label": "⚠️ 프리미엄 데님 — 이염 방지를 위한 단독 세탁 권장",
    "logo_url": "./assets/logos/ss_ragbone.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㄹㅇㅂ",
    "search_keywords": "랙앤본rag&boneㄹㅇㅂ삼성물산패션부문menwomendenim 랙앤본 rag & bone ㄹㅇㅂ 삼성물산 패션부문 men women denim",
    "shop_url": "https://www.ssfshop.com/search?keyword=rag%20%26%20bone",
    "logo_svg": "./assets/logos/svg/ss_ragbone.svg"
  },
  {
    "id": "ss_studionicholson",
    "name_ko": "스튜디오니콜슨",
    "name_en": "Studio Nicholson",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "40~120만원",
    "price_detail": "팬츠 40~60만원대 / 아우터 80~150만원대",
    "brand_type": "import",
    "category": "캐주얼",
    "sub_lines": [
      "Women",
      "Men"
    ],
    "risk_materials": [
      "wool",
      "cotton"
    ],
    "wash_label": "⚠️ 고밀도 면/울 소재 — 주름 및 수축 주의 (전문 세탁)",
    "logo_url": "./assets/logos/ss_studionicholson.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅅㅌㄷㅇㄴㅋㅅ",
    "search_keywords": "스튜디오니콜슨studionicholsonㅅㅌㄷㅇㄴㅋㅅ삼성물산패션부문womenmen 스튜디오니콜슨 studio nicholson ㅅㅌㄷㅇㄴㅋㅅ 삼성물산 패션부문 women men",
    "shop_url": "https://www.ssfshop.com/search?keyword=Studio%20Nicholson",
    "logo_svg": "./assets/logos/svg/ss_studionicholson.svg"
  },
  {
    "id": "ss_suitsupply",
    "name_ko": "수트서플라이",
    "name_en": "SUIT SUPPLY",
    "parent_company": "삼성물산 패션부문",
    "grade": "B",
    "price_range": "30~100만원",
    "price_detail": "수트 60~120만원대 / 셔츠 10~20만원대",
    "brand_type": "license",
    "category": "남성복",
    "sub_lines": [
      "Suits",
      "Jackets",
      "Shirts",
      "Shoes"
    ],
    "risk_materials": [
      "wool"
    ],
    "wash_label": "✅ 나폴리탄 테일러링 — 어깨 패드 및 심지 변형 주의",
    "logo_url": "./assets/logos/ss_suitsupply.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅅㅌㅅㅍㄹㅇ",
    "search_keywords": "수트서플라이suitsupplyㅅㅌㅅㅍㄹㅇ삼성물산패션부문suitsjacketsshirtsshoes 수트서플라이 suit supply ㅅㅌㅅㅍㄹㅇ 삼성물산 패션부문 suits jackets shirts shoes",
    "shop_url": "https://www.ssfshop.com/search?keyword=SUIT%20SUPPLY",
    "logo_svg": "./assets/logos/svg/ss_suitsupply.svg"
  },
  {
    "id": "ss_slowear",
    "name_ko": "슬로웨어",
    "name_en": "SLOWEAR",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "30~100만원",
    "price_detail": "팬츠 40~60만원대 / 니트 40~80만원대",
    "brand_type": "import",
    "category": "남성복",
    "sub_lines": [
      "Incotex",
      "Zanone",
      "Montedoro",
      "Glanshirt"
    ],
    "risk_materials": [
      "cashmere blend",
      "fine cotton"
    ],
    "wash_label": "⚠️ 이탈리아 팬츠 거장 — 가먼트 다잉 물빠짐 주의",
    "logo_url": "./assets/logos/svg/ss_slowear.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅅㄹㅇㅇ",
    "search_keywords": "슬로웨어slowearㅅㄹㅇㅇ삼성물산패션부문incotexzanonemontedoroglanshirt 슬로웨어 slowear ㅅㄹㅇㅇ 삼성물산 패션부문 incotex zanone montedoro glanshirt",
    "shop_url": "https://www.ssfshop.com/search?keyword=SLOWEAR",
    "logo_svg": "./assets/logos/svg/ss_slowear.svg"
  },
  {
    "id": "ss_aspesi",
    "name_ko": "아스페시",
    "name_en": "ASPESI",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "30~100만원",
    "price_detail": "팬츠 30~50만원대 / 재킷 60~100만원대",
    "brand_type": "import",
    "category": "캐주얼",
    "sub_lines": [
      "Men",
      "Women",
      "Outerwear"
    ],
    "risk_materials": [
      "nylon",
      "cotton"
    ],
    "wash_label": "✅ 뉴욕 심플리시티 — 스트레치 원단 탄력 저하 주의",
    "logo_url": "./assets/logos/svg/ss_aspesi.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㅅㅍㅅ",
    "search_keywords": "아스페시aspesiㅇㅅㅍㅅ삼성물산패션부문menwomenouterwear 아스페시 aspesi ㅇㅅㅍㅅ 삼성물산 패션부문 men women outerwear",
    "shop_url": "https://www.ssfshop.com/search?keyword=ASPESI",
    "logo_svg": "./assets/logos/svg/ss_aspesi.svg"
  },
  {
    "id": "ss_planc",
    "name_ko": "플랜씨",
    "name_en": "PLAN C",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "50~150만원",
    "category": "여성복",
    "sub_lines": [
      "Women RTW"
    ],
    "risk_materials": [
      "silk",
      "wool"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/ss_planc.svg",
    "logo_fallback": "initial",
    "notes": "마르니 창립자 딸 캐롤리나 카스틸리오니",
    "chosung": "ㅍㄹㅆ",
    "search_keywords": "플랜씨plancㅍㄹㅆ삼성물산패션부문womenrtw 플랜씨 plan c ㅍㄹㅆ 삼성물산 패션부문 women rtw",
    "shop_url": "https://www.ssfshop.com/search?keyword=PLAN%20C",
    "logo_svg": "./assets/logos/svg/ss_planc.svg",
    "brand_type": "import",
    "price_detail": "여성복 주력 제품군 50~150만원대 형성"
  },
  {
    "id": "ss_aliceolivia",
    "name_ko": "앨리스앤올리비아",
    "name_en": "Alice + Olivia",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "30~100만원",
    "category": "여성복",
    "sub_lines": [
      "Dresses",
      "Tops",
      "Outerwear"
    ],
    "risk_materials": [
      "silk",
      "sequins"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/ss_aliceolivia.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅇㄹㅅㅇㅇㄹㅂㅇ",
    "search_keywords": "앨리스앤올리비아alice+oliviaㅇㄹㅅㅇㅇㄹㅂㅇ삼성물산패션부문dressestopsouterwear 앨리스앤올리비아 alice + olivia ㅇㄹㅅㅇㅇㄹㅂㅇ 삼성물산 패션부문 dresses tops outerwear",
    "shop_url": "https://www.ssfshop.com/search?keyword=Alice%20%2B%20Olivia",
    "logo_svg": "./assets/logos/svg/ss_aliceolivia.svg",
    "brand_type": "import",
    "price_detail": "여성복 주력 제품군 30~100만원대 형성"
  },
  {
    "id": "ss_ami",
    "name_ko": "아미",
    "name_en": "AMI",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "30~120만원",
    "category": "캐주얼",
    "sub_lines": [
      "Men",
      "Women",
      "Accessories",
      "AMI de Coeur"
    ],
    "risk_materials": [
      "wool",
      "cashmere blend"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/ss_ami.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅇㅁ",
    "search_keywords": "아미amiㅇㅁ삼성물산패션부문menwomenaccessoriesamidecoeur 아미 ami ㅇㅁ 삼성물산 패션부문 men women accessories ami de coeur",
    "shop_url": "https://www.ssfshop.com/search?keyword=AMI",
    "logo_svg": "./assets/logos/svg/ss_ami.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 30~120만원대 형성"
  },
  {
    "id": "ss_maisonkitsuné",
    "name_ko": "메종키츠네",
    "name_en": "Maison Kitsuné",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "20~80만원",
    "category": "캐주얼",
    "sub_lines": [
      "Men",
      "Women",
      "Café Kitsuné"
    ],
    "risk_materials": [
      "cotton",
      "wool"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/ss_maisonkitsuné.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅁㅈㅋㅊㄴ",
    "search_keywords": "메종키츠네maisonkitsunéㅁㅈㅋㅊㄴ삼성물산패션부문menwomencafékitsuné 메종키츠네 maison kitsuné ㅁㅈㅋㅊㄴ 삼성물산 패션부문 men women café kitsuné",
    "shop_url": "https://www.ssfshop.com/search?keyword=Maison%20Kitsun%C3%A9",
    "logo_svg": "./assets/logos/svg/ss_maisonkitsuné.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 20~80만원대 형성"
  },
  {
    "id": "ss_theory",
    "name_ko": "띠어리",
    "name_en": "Theory",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "20~80만원",
    "category": "캐주얼",
    "sub_lines": [
      "Men",
      "Women"
    ],
    "risk_materials": [
      "wool blend",
      "stretch"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/ss_theory.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㄸㅇㄹ",
    "search_keywords": "띠어리theoryㄸㅇㄹ삼성물산패션부문menwomen 띠어리 theory ㄸㅇㄹ 삼성물산 패션부문 men women",
    "shop_url": "https://www.ssfshop.com/search?keyword=Theory",
    "logo_svg": "./assets/logos/svg/ss_theory.svg",
    "brand_type": "import",
    "price_detail": "캐주얼 주력 제품군 20~80만원대 형성"
  },
  {
    "id": "ss_ganni",
    "name_ko": "가니",
    "name_en": "GANNI",
    "parent_company": "삼성물산 패션부문",
    "grade": "A",
    "price_range": "20~80만원",
    "category": "여성복",
    "sub_lines": [
      "Women",
      "Accessories",
      "Denim"
    ],
    "risk_materials": [
      "organic cotton",
      "recycled"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/ss_ganni.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㄱㄴ",
    "search_keywords": "가니ganniㄱㄴ삼성물산패션부문womenaccessoriesdenim 가니 ganni ㄱㄴ 삼성물산 패션부문 women accessories denim",
    "shop_url": "https://www.ssfshop.com/search?keyword=GANNI",
    "logo_svg": "./assets/logos/svg/ss_ganni.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 20~80만원대 형성"
  },
  {
    "id": "ss_8seconds",
    "name_ko": "에잇세컨즈",
    "name_en": "8seconds",
    "parent_company": "삼성물산 패션부문",
    "grade": "D",
    "price_range": "2~8만원",
    "category": "SPA",
    "sub_lines": [
      "Men",
      "Women",
      "Kids"
    ],
    "risk_materials": [
      "cotton",
      "polyester"
    ],
    "wash_label": "일반 세탁",
    "logo_url": "./assets/logos/ss_8seconds.png",
    "logo_fallback": "initial",
    "notes": "삼성물산 SPA 브랜드",
    "chosung": "ㅇㅇㅅㅋㅈ",
    "search_keywords": "에잇세컨즈8secondsㅇㅇㅅㅋㅈ삼성물산패션부문menwomenkids 에잇세컨즈 8seconds ㅇㅇㅅㅋㅈ 삼성물산 패션부문 men women kids",
    "shop_url": "https://www.ssfshop.com/search?keyword=8seconds",
    "logo_svg": "./assets/logos/svg/ss_8seconds.svg",
    "brand_type": "own",
    "price_detail": "SPA 주력 제품군 2~8만원대 형성"
  },
  {
    "id": "ss_rapido",
    "name_ko": "라피도",
    "name_en": "RAPIDO",
    "parent_company": "삼성물산 패션부문",
    "grade": "C",
    "price_range": "5~20만원",
    "category": "스포츠",
    "sub_lines": [
      "Sports"
    ],
    "risk_materials": [
      "polyester",
      "nylon"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/ss_rapido.png",
    "logo_fallback": "initial",
    "notes": "현재 중국 시장 중심",
    "chosung": "ㄹㅍㄷ",
    "search_keywords": "라피도rapidoㄹㅍㄷ삼성물산패션부문sports 라피도 rapido ㄹㅍㄷ 삼성물산 패션부문 sports",
    "shop_url": "https://www.ssfshop.com/search?keyword=RAPIDO",
    "logo_svg": "./assets/logos/svg/ss_rapido.svg",
    "brand_type": "own",
    "price_detail": "스포츠 주력 제품군 5~20만원대 형성"
  },
  {
    "id": "ss_heartist",
    "name_ko": "하티스트",
    "name_en": "HEARTIST",
    "parent_company": "삼성물산 패션부문",
    "grade": "C",
    "price_range": "5~15만원",
    "category": "캐주얼",
    "sub_lines": [
      "Inclusive Fashion"
    ],
    "risk_materials": [
      "cotton"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/ss_heartist.png",
    "logo_fallback": "initial",
    "notes": "장애인 전용 패션 브랜드",
    "chosung": "ㅎㅌㅅㅌ",
    "search_keywords": "하티스트heartistㅎㅌㅅㅌ삼성물산패션부문inclusivefashion 하티스트 heartist ㅎㅌㅅㅌ 삼성물산 패션부문 inclusive fashion",
    "shop_url": "https://www.ssfshop.com/search?keyword=HEARTIST",
    "logo_svg": "./assets/logos/svg/ss_heartist.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 5~15만원대 형성"
  },
  {
    "id": "hs_time",
    "name_ko": "타임",
    "name_en": "TIME",
    "parent_company": "한섬",
    "grade": "S",
    "price_range": "80~300만원",
    "category": "여성복",
    "sub_lines": [
      "TIME",
      "Edition",
      "Opera"
    ],
    "risk_materials": [
      "cashmere",
      "silk",
      "premium wool"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/svg/hs_time.svg",
    "logo_fallback": "initial",
    "notes": "Futuristic Modernity, 26년 부동 마니아층",
    "chosung": "ㅌㅇ",
    "search_keywords": "타임timeㅌㅇ한섬timeeditionopera 타임 time ㅌㅇ 한섬 time edition opera",
    "shop_url": "https://www.thehandsome.com/ko/search?query=TIME",
    "logo_svg": "./assets/logos/svg/hs_time.svg",
    "brand_type": "import",
    "price_detail": "여성복 주력 제품군 80~300만원대 형성"
  },
  {
    "id": "hs_mine",
    "name_ko": "마인",
    "name_en": "MINE",
    "parent_company": "한섬",
    "grade": "S",
    "price_range": "80~250만원",
    "category": "여성복",
    "sub_lines": [
      "Main",
      "Code MINE",
      "FACET"
    ],
    "risk_materials": [
      "silk",
      "lace",
      "cashmere"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/svg/hs_mine.svg",
    "logo_fallback": "initial",
    "notes": "1988 런칭, 국내 최초 캐릭터 브랜드",
    "chosung": "ㅁㅇ",
    "search_keywords": "마인mineㅁㅇ한섬maincodeminefacet 마인 mine ㅁㅇ 한섬 main code mine facet",
    "shop_url": "https://www.thehandsome.com/ko/search?query=MINE",
    "logo_svg": "./assets/logos/svg/hs_mine.svg",
    "brand_type": "import",
    "price_detail": "여성복 주력 제품군 80~250만원대 형성"
  },
  {
    "id": "hs_thecashmere",
    "name_ko": "더캐시미어",
    "name_en": "the CASHMERE",
    "parent_company": "한섬",
    "grade": "S",
    "price_range": "50~200만원",
    "category": "캐주얼",
    "sub_lines": [
      "Cashmere Essentials",
      "Home",
      "Travel"
    ],
    "risk_materials": [
      "cashmere 70%+",
      "Italian yarn"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/svg/hs_thecashmere.svg",
    "logo_fallback": "initial",
    "notes": "이태리/스코틀랜드 캐시미어 원사 70% 이상",
    "chosung": "ㄷㅋㅅㅁㅇ",
    "search_keywords": "더캐시미어thecashmereㄷㅋㅅㅁㅇ한섬cashmereessentialshometravel 더캐시미어 the cashmere ㄷㅋㅅㅁㅇ 한섬 cashmere essentials home travel",
    "shop_url": "https://www.thehandsome.com/ko/search?query=the%20CASHMERE",
    "logo_svg": "./assets/logos/svg/hs_thecashmere.svg",
    "brand_type": "import",
    "price_detail": "캐주얼 주력 제품군 50~200만원대 형성"
  },
  {
    "id": "hs_lanvin",
    "name_ko": "랑방",
    "name_en": "LANVIN",
    "parent_company": "한섬",
    "grade": "S",
    "price_range": "100~500만원",
    "category": "여성복",
    "sub_lines": [
      "Paris RTW",
      "Accessories",
      "Homme"
    ],
    "risk_materials": [
      "silk",
      "lace",
      "embroidery"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/svg/hs_lanvin.svg",
    "logo_fallback": "clearbit",
    "notes": "1889 창립, 프렌치 꾸띄르",
    "chosung": "ㄹㅂ",
    "search_keywords": "랑방lanvinㄹㅂ한섬parisrtwaccessorieshomme 랑방 lanvin ㄹㅂ 한섬 paris rtw accessories homme",
    "shop_url": "https://www.thehandsome.com/ko/search?query=LANVIN",
    "logo_svg": "./assets/logos/svg/hs_lanvin.svg",
    "brand_type": "import",
    "price_detail": "여성복 주력 제품군 100~500만원대 형성"
  },
  {
    "id": "hs_lanvincollection",
    "name_ko": "랑방컬렉션",
    "name_en": "LANVIN COLLECTION",
    "parent_company": "한섬",
    "grade": "A",
    "price_range": "40~150만원",
    "category": "여성복",
    "sub_lines": [
      "Women RTW (License)"
    ],
    "risk_materials": [
      "silk blend",
      "wool"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/hs_lanvincollection.svg",
    "logo_fallback": "initial",
    "notes": "한섬 전개 라이선스 브랜드",
    "chosung": "ㄹㅂㅋㄹㅅ",
    "search_keywords": "랑방컬렉션lanvincollectionㄹㅂㅋㄹㅅ한섬womenrtw(license) 랑방컬렉션 lanvin collection ㄹㅂㅋㄹㅅ 한섬 women rtw (license)",
    "shop_url": "https://www.thehandsome.com/ko/search?query=LANVIN%20COLLECTION",
    "logo_svg": "./assets/logos/svg/hs_lanvincollection.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 40~150만원대 형성"
  },
  {
    "id": "hs_bally",
    "name_ko": "발리",
    "name_en": "BALLY",
    "parent_company": "한섬",
    "grade": "S",
    "price_range": "80~300만원",
    "category": "액세서리",
    "sub_lines": [
      "Leather Goods",
      "RTW",
      "Shoes"
    ],
    "risk_materials": [
      "premium leather",
      "suede"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/hs_bally.png",
    "logo_fallback": "clearbit",
    "notes": "1851 스위스, 최고급 가죽",
    "chosung": "ㅂㄹ",
    "search_keywords": "발리ballyㅂㄹ한섬leathergoodsrtwshoes 발리 bally ㅂㄹ 한섬 leather goods rtw shoes",
    "shop_url": "https://www.thehandsome.com/ko/search?query=BALLY",
    "logo_svg": "./assets/logos/svg/hs_bally.svg",
    "brand_type": "import",
    "price_detail": "액세서리 주력 제품군 80~300만원대 형성"
  },
  {
    "id": "hs_canali",
    "name_ko": "까날리",
    "name_en": "CANALI",
    "parent_company": "한섬",
    "grade": "S",
    "price_range": "100~400만원",
    "category": "남성복",
    "sub_lines": [
      "Su Misura",
      "1934",
      "Exclusive",
      "Kei"
    ],
    "risk_materials": [
      "cashmere",
      "silk",
      "super wool"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/svg/hs_canali.svg",
    "logo_fallback": "clearbit",
    "notes": "100% Made in Italy, 전 세계 100개 부티크",
    "chosung": "ㄲㄴㄹ",
    "search_keywords": "까날리canaliㄲㄴㄹ한섬sumisura1934exclusivekei 까날리 canali ㄲㄴㄹ 한섬 su misura 1934 exclusive kei",
    "shop_url": "https://www.thehandsome.com/ko/search?query=CANALI",
    "logo_svg": "./assets/logos/svg/hs_canali.svg",
    "brand_type": "import",
    "price_detail": "남성복 주력 제품군 100~400만원대 형성"
  },
  {
    "id": "hs_rochas",
    "name_ko": "로샤스",
    "name_en": "ROCHAS",
    "parent_company": "한섬",
    "grade": "A",
    "price_range": "50~200만원",
    "category": "여성복",
    "sub_lines": [
      "RTW",
      "Accessories"
    ],
    "risk_materials": [
      "silk",
      "lace"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/hs_rochas.png",
    "logo_fallback": "clearbit",
    "notes": "1925 파리, 글래머러스 & 실용적",
    "chosung": "ㄹㅅㅅ",
    "search_keywords": "로샤스rochasㄹㅅㅅ한섬rtwaccessories 로샤스 rochas ㄹㅅㅅ 한섬 rtw accessories",
    "shop_url": "https://www.thehandsome.com/ko/search?query=ROCHAS",
    "logo_svg": "./assets/logos/svg/hs_rochas.svg",
    "brand_type": "import",
    "price_detail": "여성복 주력 제품군 50~200만원대 형성"
  },
  {
    "id": "hs_31philliplim",
    "name_ko": "필립림",
    "name_en": "3.1 Phillip Lim",
    "parent_company": "한섬",
    "grade": "A",
    "price_range": "40~150만원",
    "category": "캐주얼",
    "sub_lines": [
      "Women RTW",
      "Men",
      "Bags"
    ],
    "risk_materials": [
      "leather",
      "silk"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/hs_31philliplim.svg",
    "logo_fallback": "clearbit",
    "notes": "미니멀·클래식·모던 경계",
    "chosung": "ㅍㄹㄹ",
    "search_keywords": "필립림3.1philliplimㅍㄹㄹ한섬womenrtwmenbags 필립림 3.1 phillip lim ㅍㄹㄹ 한섬 women rtw men bags",
    "shop_url": "https://www.thehandsome.com/ko/search?query=3.1%20Phillip%20Lim",
    "logo_svg": "./assets/logos/svg/hs_31philliplim.svg",
    "brand_type": "import",
    "price_detail": "캐주얼 주력 제품군 40~150만원대 형성"
  },
  {
    "id": "hs_calvinklein",
    "name_ko": "캘빈클라인",
    "name_en": "CALVIN KLEIN",
    "parent_company": "한섬",
    "grade": "A",
    "price_range": "20~80만원",
    "category": "캐주얼",
    "sub_lines": [
      "CK",
      "Jeans",
      "Underwear",
      "Sport",
      "Home"
    ],
    "risk_materials": [
      "denim",
      "cotton blend"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/hs_calvinklein.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅋㅂㅋㄹㅇ",
    "search_keywords": "캘빈클라인calvinkleinㅋㅂㅋㄹㅇ한섬ckjeansunderwearsporthome 캘빈클라인 calvin klein ㅋㅂㅋㄹㅇ 한섬 ck jeans underwear sport home",
    "shop_url": "https://www.thehandsome.com/ko/search?query=CALVIN%20KLEIN",
    "logo_svg": "./assets/logos/svg/hs_calvinklein.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 20~80만원대 형성"
  },
  {
    "id": "hs_dkny",
    "name_ko": "디케이엔와이",
    "name_en": "DKNY",
    "parent_company": "한섬",
    "grade": "A",
    "price_range": "20~60만원",
    "category": "캐주얼",
    "sub_lines": [
      "Women",
      "Men",
      "Active",
      "Bags"
    ],
    "risk_materials": [
      "wool blend",
      "nylon"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/hs_dkny.svg",
    "logo_fallback": "clearbit",
    "notes": "세계 25개국 240개 스토어",
    "chosung": "ㄷㅋㅇㅇㅇㅇ",
    "search_keywords": "디케이엔와이dknyㄷㅋㅇㅇㅇㅇ한섬womenmenactivebags 디케이엔와이 dkny ㄷㅋㅇㅇㅇㅇ 한섬 women men active bags",
    "shop_url": "https://www.thehandsome.com/ko/search?query=DKNY",
    "logo_svg": "./assets/logos/svg/hs_dkny.svg",
    "brand_type": "import",
    "price_detail": "캐주얼 주력 제품군 20~60만원대 형성"
  },
  {
    "id": "hs_clubmonaco",
    "name_ko": "클럽모나코",
    "name_en": "CLUB MONACO",
    "parent_company": "한섬",
    "grade": "A",
    "price_range": "15~50만원",
    "category": "캐주얼",
    "sub_lines": [
      "Men",
      "Women"
    ],
    "risk_materials": [
      "cashmere blend",
      "silk blend"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/hs_clubmonaco.svg",
    "logo_fallback": "clearbit",
    "notes": "1985 뉴욕 컨템포러리",
    "chosung": "ㅋㄹㅁㄴㅋ",
    "search_keywords": "클럽모나코clubmonacoㅋㄹㅁㄴㅋ한섬menwomen 클럽모나코 club monaco ㅋㄹㅁㄴㅋ 한섬 men women",
    "shop_url": "https://www.thehandsome.com/ko/search?query=CLUB%20MONACO",
    "logo_svg": "./assets/logos/svg/hs_clubmonaco.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "hs_tommyhilfiger",
    "name_ko": "타미힐피거",
    "name_en": "TOMMY HILFIGER",
    "parent_company": "한섬",
    "grade": "A",
    "price_range": "15~50만원",
    "category": "캐주얼",
    "sub_lines": [
      "Men",
      "Women",
      "Kids",
      "Denim",
      "Sport"
    ],
    "risk_materials": [
      "cotton",
      "denim"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/hs_tommyhilfiger.svg",
    "logo_fallback": "clearbit",
    "notes": "65개국 900개 스토어",
    "chosung": "ㅌㅁㅎㅍㄱ",
    "search_keywords": "타미힐피거tommyhilfigerㅌㅁㅎㅍㄱ한섬menwomenkidsdenimsport 타미힐피거 tommy hilfiger ㅌㅁㅎㅍㄱ 한섬 men women kids denim sport",
    "shop_url": "https://www.thehandsome.com/ko/search?query=TOMMY%20HILFIGER",
    "logo_svg": "./assets/logos/svg/hs_tommyhilfiger.svg",
    "brand_type": "license",
    "price_detail": "캐주얼 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "hs_tommyjeans",
    "name_ko": "타미진스",
    "name_en": "TOMMY JEANS",
    "parent_company": "한섬",
    "grade": "C",
    "price_range": "8~25만원",
    "category": "캐주얼",
    "sub_lines": [
      "Denim",
      "Men",
      "Women"
    ],
    "risk_materials": [
      "denim",
      "cotton"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/hs_tommyjeans.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅌㅁㅈㅅ",
    "search_keywords": "타미진스tommyjeansㅌㅁㅈㅅ한섬denimmenwomen 타미진스 tommy jeans ㅌㅁㅈㅅ 한섬 denim men women",
    "shop_url": "https://www.thehandsome.com/ko/search?query=TOMMY%20JEANS",
    "logo_svg": "./assets/logos/svg/hs_tommyjeans.svg",
    "brand_type": "license",
    "price_detail": "캐주얼 주력 제품군 8~25만원대 형성"
  },
  {
    "id": "hs_americaneagle",
    "name_ko": "아메리칸이글",
    "name_en": "AMERICAN EAGLE",
    "parent_company": "한섬",
    "grade": "C",
    "price_range": "5~15만원",
    "category": "캐주얼",
    "sub_lines": [
      "Men",
      "Women",
      "Aerie"
    ],
    "risk_materials": [
      "denim",
      "cotton"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/hs_americaneagle.png",
    "logo_fallback": "clearbit",
    "notes": "17개국 100개+ 스토어",
    "chosung": "ㅇㅁㄹㅋㅇㄱ",
    "search_keywords": "아메리칸이글americaneagleㅇㅁㄹㅋㅇㄱ한섬menwomenaerie 아메리칸이글 american eagle ㅇㅁㄹㅋㅇㄱ 한섬 men women aerie",
    "shop_url": "https://www.thehandsome.com/ko/search?query=AMERICAN%20EAGLE",
    "logo_svg": "./assets/logos/svg/hs_americaneagle.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 5~15만원대 형성"
  },
  {
    "id": "hs_system",
    "name_ko": "시스템",
    "name_en": "SYSTEM",
    "parent_company": "한섬",
    "grade": "B",
    "price_range": "25~80만원",
    "category": "여성복",
    "sub_lines": [
      "Women",
      "Atelier"
    ],
    "risk_materials": [
      "wool blend",
      "technical fabrics"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/hs_system.png",
    "logo_fallback": "initial",
    "notes": "Mix Match Layer 컨셉",
    "chosung": "ㅅㅅㅌ",
    "search_keywords": "시스템systemㅅㅅㅌ한섬womenatelier 시스템 system ㅅㅅㅌ 한섬 women atelier",
    "shop_url": "https://www.thehandsome.com/ko/search?query=SYSTEM",
    "logo_svg": "./assets/logos/svg/hs_system.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 25~80만원대 형성"
  },
  {
    "id": "hs_systemhomme",
    "name_ko": "시스템옴므",
    "name_en": "SYSTEM HOMME",
    "parent_company": "한섬",
    "grade": "B",
    "price_range": "25~80만원",
    "category": "남성복",
    "sub_lines": [
      "Men Slim",
      "Suits",
      "Casual"
    ],
    "risk_materials": [
      "wool blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/hs_systemhomme.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅅㅅㅌㅇㅁ",
    "search_keywords": "시스템옴므systemhommeㅅㅅㅌㅇㅁ한섬menslimsuitscasual 시스템옴므 system homme ㅅㅅㅌㅇㅁ 한섬 men slim suits casual",
    "shop_url": "https://www.thehandsome.com/ko/search?query=SYSTEM%20HOMME",
    "logo_svg": "./assets/logos/svg/hs_systemhomme.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 25~80만원대 형성"
  },
  {
    "id": "hs_sjsj",
    "name_ko": "에스제이에스제이",
    "name_en": "SJSJ",
    "parent_company": "한섬",
    "grade": "B",
    "price_range": "20~60만원",
    "category": "여성복",
    "sub_lines": [
      "Women Artistic Casual"
    ],
    "risk_materials": [
      "cotton blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/hs_sjsj.png",
    "logo_fallback": "initial",
    "notes": "1997 런칭, 아트적 감성",
    "chosung": "ㅇㅅㅈㅇㅇㅅㅈㅇ",
    "search_keywords": "에스제이에스제이sjsjㅇㅅㅈㅇㅇㅅㅈㅇ한섬womenartisticcasual 에스제이에스제이 sjsj ㅇㅅㅈㅇㅇㅅㅈㅇ 한섬 women artistic casual",
    "shop_url": "https://www.thehandsome.com/ko/search?query=SJSJ",
    "logo_svg": "./assets/logos/svg/hs_sjsj.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 20~60만원대 형성"
  },
  {
    "id": "hs_sjyp",
    "name_ko": "에스제이와이피",
    "name_en": "SJYP",
    "parent_company": "한섬",
    "grade": "B",
    "price_range": "15~40만원",
    "category": "캐주얼",
    "sub_lines": [
      "Denim",
      "Contemporary"
    ],
    "risk_materials": [
      "denim"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/hs_sjyp.svg",
    "logo_fallback": "initial",
    "notes": "뉴 컨템포러리 데님 레이블",
    "chosung": "ㅇㅅㅈㅇㅇㅇㅍ",
    "search_keywords": "에스제이와이피sjypㅇㅅㅈㅇㅇㅇㅍ한섬denimcontemporary 에스제이와이피 sjyp ㅇㅅㅈㅇㅇㅇㅍ 한섬 denim contemporary",
    "shop_url": "https://www.thehandsome.com/ko/search?query=SJYP",
    "logo_svg": "./assets/logos/svg/hs_sjyp.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 15~40만원대 형성"
  },
  {
    "id": "hs_décke",
    "name_ko": "데케",
    "name_en": "DÉCKE",
    "parent_company": "한섬",
    "grade": "A",
    "price_range": "30~100만원",
    "category": "액세서리",
    "sub_lines": [
      "Handbags",
      "Jewelry"
    ],
    "risk_materials": [
      "premium leather"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/hs_décke.svg",
    "logo_fallback": "initial",
    "notes": "Alternative Luxury",
    "chosung": "ㄷㅋ",
    "search_keywords": "데케déckeㄷㅋ한섬handbagsjewelry 데케 décke ㄷㅋ 한섬 handbags jewelry",
    "shop_url": "https://www.thehandsome.com/ko/search?query=D%C3%89CKE",
    "logo_svg": "./assets/logos/svg/hs_décke.svg",
    "brand_type": "license",
    "price_detail": "액세서리 주력 제품군 30~100만원대 형성"
  },
  {
    "id": "hs_lättbyt",
    "name_ko": "래트바이티",
    "name_en": "LÄTT BY T",
    "parent_company": "한섬",
    "grade": "B",
    "price_range": "20~60만원",
    "category": "여성복",
    "sub_lines": [
      "Women Practical Luxe"
    ],
    "risk_materials": [
      "wool blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/hs_lättbyt.svg",
    "logo_fallback": "initial",
    "notes": "2016 런칭",
    "chosung": "ㄹㅌㅂㅇㅌ",
    "search_keywords": "래트바이티lättbytㄹㅌㅂㅇㅌ한섬womenpracticalluxe 래트바이티 lätt by t ㄹㅌㅂㅇㅌ 한섬 women practical luxe",
    "shop_url": "https://www.thehandsome.com/ko/search?query=L%C3%84TT%20BY%20T",
    "logo_svg": "./assets/logos/svg/hs_lättbyt.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 20~60만원대 형성"
  },
  {
    "id": "hs_obzéé",
    "name_ko": "오브제",
    "name_en": "OBZÉÉ",
    "parent_company": "한섬",
    "grade": "A",
    "price_range": "40~120만원",
    "category": "여성복",
    "sub_lines": [
      "Women Luxury",
      "China"
    ],
    "risk_materials": [
      "silk",
      "wool"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/hs_obzéé.svg",
    "logo_fallback": "initial",
    "notes": "1993 런칭, 중국 진출 성공",
    "chosung": "ㅇㅂㅈ",
    "search_keywords": "오브제obzééㅇㅂㅈ한섬womenluxurychina 오브제 obzéé ㅇㅂㅈ 한섬 women luxury china",
    "shop_url": "https://www.thehandsome.com/ko/search?query=OBZ%C3%89%C3%89",
    "logo_svg": "./assets/logos/svg/hs_obzéé.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 40~120만원대 형성"
  },
  {
    "id": "hs_o'2nd",
    "name_ko": "오즈세컨",
    "name_en": "O'2nd",
    "parent_company": "한섬",
    "grade": "B",
    "price_range": "15~50만원",
    "category": "캐주얼",
    "sub_lines": [
      "Women Casual",
      "Artist Collab"
    ],
    "risk_materials": [
      "cotton blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/hs_o'2nd.svg",
    "logo_fallback": "initial",
    "notes": "Pop Boutique 컨셉, 중국 진출",
    "chosung": "ㅇㅈㅅㅋ",
    "search_keywords": "오즈세컨o'2ndㅇㅈㅅㅋ한섬womencasualartistcollab 오즈세컨 o'2nd ㅇㅈㅅㅋ 한섬 women casual artist collab",
    "shop_url": "https://www.thehandsome.com/ko/search?query=O'2nd",
    "logo_svg": "./assets/logos/svg/hs_o'2nd.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "hs_2ndfloor",
    "name_ko": "세컨플로어",
    "name_en": "2nd floor",
    "parent_company": "한섬",
    "grade": "C",
    "price_range": "8~25만원",
    "category": "캐주얼",
    "sub_lines": [
      "Women Contemporary"
    ],
    "risk_materials": [
      "cotton",
      "blend"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/hs_2ndfloor.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅅㅋㅍㄹㅇ",
    "search_keywords": "세컨플로어2ndfloorㅅㅋㅍㄹㅇ한섬womencontemporary 세컨플로어 2nd floor ㅅㅋㅍㄹㅇ 한섬 women contemporary",
    "shop_url": "https://www.thehandsome.com/ko/search?query=2nd%20floor",
    "logo_svg": "./assets/logos/svg/hs_2ndfloor.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 8~25만원대 형성"
  },
  {
    "id": "hs_rougelounge",
    "name_ko": "루즈앤라운지",
    "name_en": "rouge&lounge",
    "parent_company": "한섬",
    "grade": "B",
    "price_range": "15~40만원",
    "category": "액세서리",
    "sub_lines": [
      "Bags",
      "Accessories"
    ],
    "risk_materials": [
      "leather",
      "hardware"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/hs_rougelounge.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄹㅈㅇㄹㅇㅈ",
    "search_keywords": "루즈앤라운지rouge&loungeㄹㅈㅇㄹㅇㅈ한섬bagsaccessories 루즈앤라운지 rouge&lounge ㄹㅈㅇㄹㅇㅈ 한섬 bags accessories",
    "shop_url": "https://www.thehandsome.com/ko/search?query=rouge%26lounge",
    "logo_svg": "./assets/logos/svg/hs_rougelounge.svg",
    "brand_type": "own",
    "price_detail": "액세서리 주력 제품군 15~40만원대 형성"
  },
  {
    "id": "hs_timehomme",
    "name_ko": "타임옴므",
    "name_en": "TIME HOMME",
    "parent_company": "한섬",
    "grade": "A",
    "price_range": "40~150만원",
    "category": "남성복",
    "sub_lines": [
      "Classic Formal",
      "Modern Casual",
      "Cashmere"
    ],
    "risk_materials": [
      "cashmere blend",
      "premium wool"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/hs_timehomme.svg",
    "logo_fallback": "initial",
    "notes": "2000 런칭, Soft Luxury 표방",
    "chosung": "ㅌㅇㅇㅁ",
    "search_keywords": "타임옴므timehommeㅌㅇㅇㅁ한섬classicformalmoderncasualcashmere 타임옴므 time homme ㅌㅇㅇㅁ 한섬 classic formal modern casual cashmere",
    "shop_url": "https://www.thehandsome.com/ko/search?query=TIME%20HOMME",
    "logo_svg": "./assets/logos/svg/hs_timehomme.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 40~150만원대 형성"
  },
  {
    "id": "hs_mue",
    "name_ko": "뮤",
    "name_en": "MUE",
    "parent_company": "한섬",
    "grade": "A",
    "price_range": "50~200만원",
    "category": "편집숍",
    "sub_lines": [
      "Gallery-type Multi-brand"
    ],
    "risk_materials": [
      "varies by brand"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/hs_mue.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅁ",
    "search_keywords": "뮤mueㅁ한섬gallery-typemulti-brand 뮤 mue ㅁ 한섬 gallery-type multi-brand",
    "shop_url": "https://www.thehandsome.com/ko/search?query=MUE",
    "logo_svg": "./assets/logos/svg/hs_mue.svg",
    "brand_type": "own",
    "price_detail": "편집숍 주력 제품군 50~200만원대 형성"
  },
  {
    "id": "hs_tomgreyhound",
    "name_ko": "톰그레이하운드",
    "name_en": "TOM GREYHOUND",
    "parent_company": "한섬",
    "grade": "B",
    "price_range": "20~80만원",
    "category": "편집숍",
    "sub_lines": [
      "Project Multi-brand",
      "PB"
    ],
    "risk_materials": [
      "varies"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/hs_tomgreyhound.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅌㄱㄹㅇㅎㅇㄷ",
    "search_keywords": "톰그레이하운드tomgreyhoundㅌㄱㄹㅇㅎㅇㄷ한섬projectmulti-brandpb 톰그레이하운드 tom greyhound ㅌㄱㄹㅇㅎㅇㄷ 한섬 project multi-brand pb",
    "shop_url": "https://www.thehandsome.com/ko/search?query=TOM%20GREYHOUND",
    "logo_svg": "./assets/logos/svg/hs_tomgreyhound.svg",
    "brand_type": "own",
    "price_detail": "편집숍 주력 제품군 20~80만원대 형성"
  },
  {
    "id": "hs_fourm",
    "name_ko": "포름",
    "name_en": "FOURM",
    "parent_company": "한섬",
    "grade": "B",
    "price_range": "30~100만원",
    "category": "편집숍",
    "sub_lines": [
      "1/4 Studio",
      "1/4 Atelier",
      "1/4 Men's Lounge",
      "1/4 The Store"
    ],
    "risk_materials": [
      "varies"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/hs_fourm.png",
    "logo_fallback": "initial",
    "notes": "현대백화점 전용 편집숍",
    "chosung": "ㅍㄹ",
    "search_keywords": "포름fourmㅍㄹ한섬1/4studio1/4atelier1/4men'slounge1/4thestore 포름 fourm ㅍㄹ 한섬 1/4 studio 1/4 atelier 1/4 men's lounge 1/4 the store",
    "shop_url": "https://www.thehandsome.com/ko/search?query=FOURM",
    "logo_svg": "./assets/logos/svg/hs_fourm.svg",
    "brand_type": "own",
    "price_detail": "편집숍 주력 제품군 30~100만원대 형성"
  },
  {
    "id": "lf_maestro",
    "name_ko": "마에스트로",
    "name_en": "MAESTRO",
    "parent_company": "LF",
    "grade": "A",
    "price_range": "40~150만원",
    "category": "남성복",
    "sub_lines": [
      "Suit",
      "Casual",
      "MTM"
    ],
    "risk_materials": [
      "wool",
      "cashmere blend"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/lf_maestro.png",
    "logo_fallback": "initial",
    "notes": "혁신적 패턴의 신사복",
    "chosung": "ㅁㅇㅅㅌㄹ",
    "search_keywords": "마에스트로maestroㅁㅇㅅㅌㄹlfsuitcasualmtm 마에스트로 maestro ㅁㅇㅅㅌㄹ lf suit casual mtm",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=MAESTRO",
    "logo_svg": "./assets/logos/svg/lf_maestro.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 40~150만원대 형성"
  },
  {
    "id": "lf_daks",
    "name_ko": "닥스",
    "name_en": "DAKS",
    "parent_company": "LF",
    "grade": "A",
    "price_range": "30~120만원",
    "category": "캐주얼",
    "sub_lines": [
      "London",
      "Golf",
      "Kids",
      "Accessories"
    ],
    "risk_materials": [
      "wool",
      "cashmere blend"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/lf_daks.png",
    "logo_fallback": "clearbit",
    "notes": "브리티시 정통 트래디셔널, 1894",
    "chosung": "ㄷㅅ",
    "search_keywords": "닥스daksㄷㅅlflondongolfkidsaccessories 닥스 daks ㄷㅅ lf london golf kids accessories",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=DAKS",
    "logo_svg": "./assets/logos/svg/lf_daks.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 30~120만원대 형성"
  },
  {
    "id": "lf_hazzys",
    "name_ko": "헤지스",
    "name_en": "HAZZYS",
    "parent_company": "LF",
    "grade": "B",
    "price_range": "15~50만원",
    "category": "캐주얼",
    "sub_lines": [
      "Men",
      "Ladies",
      "Golf",
      "Kids",
      "Accessories"
    ],
    "risk_materials": [
      "cotton",
      "wool blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/lf_hazzys.svg",
    "logo_fallback": "initial",
    "notes": "모던 트래디셔널 캐주얼",
    "chosung": "ㅎㅈㅅ",
    "search_keywords": "헤지스hazzysㅎㅈㅅlfmenladiesgolfkidsaccessories 헤지스 hazzys ㅎㅈㅅ lf men ladies golf kids accessories",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=HAZZYS",
    "logo_svg": "./assets/logos/svg/lf_hazzys.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "lf_jillstuartnewyork",
    "name_ko": "질스튜어트뉴욕",
    "name_en": "JILLSTUART NEW YORK",
    "parent_company": "LF",
    "grade": "B",
    "price_range": "15~50만원",
    "category": "여성복",
    "sub_lines": [
      "Women",
      "Accessories",
      "Sport"
    ],
    "risk_materials": [
      "silk blend",
      "lace"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/lf_jillstuartnewyork.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅈㅅㅌㅇㅌㄴㅇ",
    "search_keywords": "질스튜어트뉴욕jillstuartnewyorkㅈㅅㅌㅇㅌㄴㅇlfwomenaccessoriessport 질스튜어트뉴욕 jillstuart new york ㅈㅅㅌㅇㅌㄴㅇ lf women accessories sport",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=JILLSTUART%20NEW%20YORK",
    "logo_svg": "./assets/logos/svg/lf_jillstuartnewyork.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "lf_atcorner",
    "name_ko": "에이티코너",
    "name_en": "A.T.CORNER",
    "parent_company": "LF",
    "grade": "B",
    "price_range": "20~60만원",
    "category": "여성복",
    "sub_lines": [
      "Women Contemporary"
    ],
    "risk_materials": [
      "wool blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/lf_atcorner.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㅇㅌㅋㄴ",
    "search_keywords": "에이티코너a.t.cornerㅇㅇㅌㅋㄴlfwomencontemporary 에이티코너 a.t.corner ㅇㅇㅌㅋㄴ lf women contemporary",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=A.T.CORNER",
    "logo_svg": "./assets/logos/svg/lf_atcorner.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 20~60만원대 형성"
  },
  {
    "id": "lf_vanessabruno",
    "name_ko": "바네사브루노",
    "name_en": "VANESSA BRUNO",
    "parent_company": "LF",
    "grade": "A",
    "price_range": "30~100만원",
    "category": "여성복",
    "sub_lines": [
      "Main",
      "athe"
    ],
    "risk_materials": [
      "linen",
      "silk",
      "cotton"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/lf_vanessabruno.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅂㄴㅅㅂㄹㄴ",
    "search_keywords": "바네사브루노vanessabrunoㅂㄴㅅㅂㄹㄴlfmainathe 바네사브루노 vanessa bruno ㅂㄴㅅㅂㄹㄴ lf main athe",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=VANESSA%20BRUNO",
    "logo_svg": "./assets/logos/svg/lf_vanessabruno.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 30~100만원대 형성"
  },
  {
    "id": "lf_athevanessabruno",
    "name_ko": "아떼바네사브루노",
    "name_en": "athe VANESSA BRUNO",
    "parent_company": "LF",
    "grade": "B",
    "price_range": "15~40만원",
    "category": "여성복",
    "sub_lines": [
      "Young Contemporary"
    ],
    "risk_materials": [
      "cotton blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/lf_athevanessabruno.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㄸㅂㄴㅅㅂㄹㄴ",
    "search_keywords": "아떼바네사브루노athevanessabrunoㅇㄸㅂㄴㅅㅂㄹㄴlfyoungcontemporary 아떼바네사브루노 athe vanessa bruno ㅇㄸㅂㄴㅅㅂㄹㄴ lf young contemporary",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=athe%20VANESSA%20BRUNO",
    "logo_svg": "./assets/logos/svg/lf_athevanessabruno.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 15~40만원대 형성"
  },
  {
    "id": "lf_isabelmarant",
    "name_ko": "이자벨마랑",
    "name_en": "Isabel Marant",
    "parent_company": "LF",
    "grade": "S",
    "price_range": "50~250만원",
    "category": "여성복",
    "sub_lines": [
      "Main",
      "Étoile"
    ],
    "risk_materials": [
      "silk",
      "leather",
      "suede"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/svg/lf_isabelmarant.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅇㅈㅂㅁㄹ",
    "search_keywords": "이자벨마랑isabelmarantㅇㅈㅂㅁㄹlfmainétoile 이자벨마랑 isabel marant ㅇㅈㅂㅁㄹ lf main étoile",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=Isabel%20Marant",
    "logo_svg": "./assets/logos/svg/lf_isabelmarant.svg",
    "brand_type": "import",
    "price_detail": "여성복 주력 제품군 50~250만원대 형성"
  },
  {
    "id": "lf_maxmara",
    "name_ko": "막스마라",
    "name_en": "Max Mara",
    "parent_company": "LF",
    "grade": "S",
    "price_range": "80~400만원",
    "category": "여성복",
    "sub_lines": [
      "Main",
      "Weekend",
      "Sportmax",
      "S Max Mara"
    ],
    "risk_materials": [
      "cashmere",
      "camel hair",
      "virgin wool"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/lf_maxmara.png",
    "logo_fallback": "clearbit",
    "notes": "101801 아이콘 코트",
    "chosung": "ㅁㅅㅁㄹ",
    "search_keywords": "막스마라maxmaraㅁㅅㅁㄹlfmainweekendsportmaxsmaxmara 막스마라 max mara ㅁㅅㅁㄹ lf main weekend sportmax s max mara",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=Max%20Mara",
    "logo_svg": "./assets/logos/svg/lf_maxmara.svg",
    "brand_type": "import",
    "price_detail": "여성복 주력 제품군 80~400만원대 형성"
  },
  {
    "id": "lf_joseph",
    "name_ko": "조셉",
    "name_en": "JOSEPH",
    "parent_company": "LF",
    "grade": "A",
    "price_range": "30~100만원",
    "category": "여성복",
    "sub_lines": [
      "Women RTW",
      "Knitwear"
    ],
    "risk_materials": [
      "cashmere",
      "merino"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/lf_joseph.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅈㅅ",
    "search_keywords": "조셉josephㅈㅅlfwomenrtwknitwear 조셉 joseph ㅈㅅ lf women rtw knitwear",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=JOSEPH",
    "logo_svg": "./assets/logos/svg/lf_joseph.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 30~100만원대 형성"
  },
  {
    "id": "lf_vince",
    "name_ko": "빈스",
    "name_en": "VINCE",
    "parent_company": "LF",
    "grade": "A",
    "price_range": "20~80만원",
    "category": "캐주얼",
    "sub_lines": [
      "Women",
      "Men"
    ],
    "risk_materials": [
      "cashmere",
      "silk",
      "leather"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/lf_vince.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅂㅅ",
    "search_keywords": "빈스vinceㅂㅅlfwomenmen 빈스 vince ㅂㅅ lf women men",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=VINCE",
    "logo_svg": "./assets/logos/svg/lf_vince.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 20~80만원대 형성"
  },
  {
    "id": "lf_leonard",
    "name_ko": "레오나드",
    "name_en": "LEONARD",
    "parent_company": "LF",
    "grade": "A",
    "price_range": "30~120만원",
    "category": "여성복",
    "sub_lines": [
      "Paris",
      "Sport"
    ],
    "risk_materials": [
      "silk jersey",
      "print"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/lf_leonard.png",
    "logo_fallback": "initial",
    "notes": "실크 저지 프린트 전문",
    "chosung": "ㄹㅇㄴㄷ",
    "search_keywords": "레오나드leonardㄹㅇㄴㄷlfparissport 레오나드 leonard ㄹㅇㄴㄷ lf paris sport",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=LEONARD",
    "logo_svg": "./assets/logos/svg/lf_leonard.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 30~120만원대 형성"
  },
  {
    "id": "lf_allegri",
    "name_ko": "알레그리",
    "name_en": "ALLEGRI",
    "parent_company": "LF",
    "grade": "A",
    "price_range": "30~100만원",
    "category": "남성복",
    "sub_lines": [
      "Outerwear",
      "Technical"
    ],
    "risk_materials": [
      "technical fabrics",
      "cashmere blend"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/lf_allegri.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㄹㄱㄹ",
    "search_keywords": "알레그리allegriㅇㄹㄱㄹlfouterweartechnical 알레그리 allegri ㅇㄹㄱㄹ lf outerwear technical",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=ALLEGRI",
    "logo_svg": "./assets/logos/svg/lf_allegri.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 30~100만원대 형성"
  },
  {
    "id": "lf_barbarabui",
    "name_ko": "바바라뷔",
    "name_en": "Barbara Bui",
    "parent_company": "LF",
    "grade": "A",
    "price_range": "30~100만원",
    "category": "여성복",
    "sub_lines": [
      "RTW",
      "Accessories",
      "Leather"
    ],
    "risk_materials": [
      "leather",
      "silk"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/lf_barbarabui.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅂㅂㄹㅂ",
    "search_keywords": "바바라뷔barbarabuiㅂㅂㄹㅂlfrtwaccessoriesleather 바바라뷔 barbara bui ㅂㅂㄹㅂ lf rtw accessories leather",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=Barbara%20Bui",
    "logo_svg": "./assets/logos/svg/lf_barbarabui.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 30~100만원대 형성"
  },
  {
    "id": "lf_dunst",
    "name_ko": "던스트",
    "name_en": "DUNST",
    "parent_company": "LF",
    "grade": "B",
    "price_range": "10~40만원",
    "category": "캐주얼",
    "sub_lines": [
      "Genderless Contemporary"
    ],
    "risk_materials": [
      "denim",
      "cotton"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/lf_dunst.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄷㅅㅌ",
    "search_keywords": "던스트dunstㄷㅅㅌlfgenderlesscontemporary 던스트 dunst ㄷㅅㅌ lf genderless contemporary",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=DUNST",
    "logo_svg": "./assets/logos/svg/lf_dunst.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 10~40만원대 형성"
  },
  {
    "id": "lf_reebok",
    "name_ko": "리복",
    "name_en": "REEBOK",
    "parent_company": "LF",
    "grade": "B",
    "price_range": "8~25만원",
    "category": "스포츠",
    "sub_lines": [
      "Classic",
      "Training",
      "Running"
    ],
    "risk_materials": [
      "polyester",
      "mesh"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/lf_reebok.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㄹㅂ",
    "search_keywords": "리복reebokㄹㅂlfclassictrainingrunning 리복 reebok ㄹㅂ lf classic training running",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=REEBOK",
    "logo_svg": "./assets/logos/svg/lf_reebok.svg",
    "brand_type": "own",
    "price_detail": "스포츠 주력 제품군 8~25만원대 형성"
  },
  {
    "id": "lf_tngt",
    "name_ko": "티엔지티",
    "name_en": "TNGT",
    "parent_company": "LF",
    "grade": "C",
    "price_range": "10~30만원",
    "category": "남성복",
    "sub_lines": [
      "Men Casual Suit"
    ],
    "risk_materials": [
      "polyester blend"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/lf_tngt.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅌㅇㅈㅌ",
    "search_keywords": "티엔지티tngtㅌㅇㅈㅌlfmencasualsuit 티엔지티 tngt ㅌㅇㅈㅌ lf men casual suit",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=TNGT",
    "logo_svg": "./assets/logos/svg/lf_tngt.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 10~30만원대 형성"
  },
  {
    "id": "lf_ilcorso",
    "name_ko": "일코르소",
    "name_en": "IL CORSO",
    "parent_company": "LF",
    "grade": "C",
    "price_range": "8~20만원",
    "category": "잡화",
    "sub_lines": [
      "Lifestyle Shoes"
    ],
    "risk_materials": [
      "synthetic leather"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/lf_ilcorso.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㅋㄹㅅ",
    "search_keywords": "일코르소ilcorsoㅇㅋㄹㅅlflifestyleshoes 일코르소 il corso ㅇㅋㄹㅅ lf lifestyle shoes",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=IL%20CORSO",
    "logo_svg": "./assets/logos/svg/lf_ilcorso.svg",
    "brand_type": "own",
    "price_detail": "잡화 주력 제품군 8~20만원대 형성"
  },
  {
    "id": "lf_raum",
    "name_ko": "라움",
    "name_en": "RAUM",
    "parent_company": "LF",
    "grade": "B",
    "price_range": "20~60만원",
    "category": "여성복",
    "sub_lines": [
      "Women Premium Contemporary"
    ],
    "risk_materials": [
      "silk blend",
      "wool"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/lf_raum.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄹㅇ",
    "search_keywords": "라움raumㄹㅇlfwomenpremiumcontemporary 라움 raum ㄹㅇ lf women premium contemporary",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=RAUM",
    "logo_svg": "./assets/logos/svg/lf_raum.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 20~60만원대 형성"
  },
  {
    "id": "lf_barbour",
    "name_ko": "바버",
    "name_en": "BARBOUR",
    "parent_company": "LF",
    "grade": "B",
    "price_range": "20~60만원",
    "category": "캐주얼",
    "sub_lines": [
      "British Outerwear",
      "Wax Jacket",
      "Heritage"
    ],
    "risk_materials": [
      "waxed cotton",
      "wool"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/lf_barbour.png",
    "logo_fallback": "clearbit",
    "notes": "왁스 코팅 전문, 별도 왁싱 서비스 필요",
    "chosung": "ㅂㅂ",
    "search_keywords": "바버barbourㅂㅂlfbritishouterwearwaxjacketheritage 바버 barbour ㅂㅂ lf british outerwear wax jacket heritage",
    "shop_url": "https://m.lfmall.co.kr/search.do?searchTerm=BARBOUR",
    "logo_svg": "./assets/logos/svg/lf_barbour.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 20~60만원대 형성"
  },
  {
    "id": "si_giorgioarmani",
    "name_ko": "조르지오아르마니",
    "name_en": "GIORGIO ARMANI",
    "parent_company": "신세계인터내셔날",
    "grade": "S",
    "price_range": "150~800만원",
    "category": "남성복",
    "sub_lines": [
      "Privé",
      "RTW Men",
      "RTW Women",
      "Casa"
    ],
    "risk_materials": [
      "silk",
      "cashmere",
      "premium wool"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/si_giorgioarmani.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅈㄹㅈㅇㅇㄹㅁㄴ",
    "search_keywords": "조르지오아르마니giorgioarmaniㅈㄹㅈㅇㅇㄹㅁㄴ신세계인터내셔날privértwmenrtwwomencasa 조르지오아르마니 giorgio armani ㅈㄹㅈㅇㅇㄹㅁㄴ 신세계인터내셔날 privé rtw men rtw women casa",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=GIORGIO%20ARMANI",
    "logo_svg": "./assets/logos/svg/si_giorgioarmani.svg",
    "brand_type": "import",
    "price_detail": "남성복 주력 제품군 150~800만원대 형성"
  },
  {
    "id": "si_emporioarmani",
    "name_ko": "엠포리오아르마니",
    "name_en": "EMPORIO ARMANI",
    "parent_company": "신세계인터내셔날",
    "grade": "A",
    "price_range": "30~120만원",
    "category": "캐주얼",
    "sub_lines": [
      "EA7",
      "Underwear",
      "Junior",
      "Watches"
    ],
    "risk_materials": [
      "wool blend",
      "cotton"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/si_emporioarmani.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅇㅍㄹㅇㅇㄹㅁㄴ",
    "search_keywords": "엠포리오아르마니emporioarmaniㅇㅍㄹㅇㅇㄹㅁㄴ신세계인터내셔날ea7underwearjuniorwatches 엠포리오아르마니 emporio armani ㅇㅍㄹㅇㅇㄹㅁㄴ 신세계인터내셔날 ea7 underwear junior watches",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=EMPORIO%20ARMANI",
    "logo_svg": "./assets/logos/svg/si_emporioarmani.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 30~120만원대 형성"
  },
  {
    "id": "si_armaniexchange",
    "name_ko": "아르마니익스체인지",
    "name_en": "ARMANI EXCHANGE",
    "parent_company": "신세계인터내셔날",
    "grade": "B",
    "price_range": "10~40만원",
    "category": "캐주얼",
    "sub_lines": [
      "Casual",
      "Denim",
      "Accessories"
    ],
    "risk_materials": [
      "cotton",
      "polyester"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/si_armaniexchange.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅇㄹㅁㄴㅇㅅㅊㅇㅈ",
    "search_keywords": "아르마니익스체인지armaniexchangeㅇㄹㅁㄴㅇㅅㅊㅇㅈ신세계인터내셔날casualdenimaccessories 아르마니익스체인지 armani exchange ㅇㄹㅁㄴㅇㅅㅊㅇㅈ 신세계인터내셔날 casual denim accessories",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=ARMANI%20EXCHANGE",
    "logo_svg": "./assets/logos/svg/si_armaniexchange.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 10~40만원대 형성"
  },
  {
    "id": "si_brunellocucinelli",
    "name_ko": "브루넬로쿠치넬리",
    "name_en": "BRUNELLO CUCINELLI",
    "parent_company": "신세계인터내셔날",
    "grade": "S",
    "price_range": "200~1000만원",
    "category": "캐주얼",
    "sub_lines": [
      "Cashmere",
      "Solomeo",
      "Men",
      "Women"
    ],
    "risk_materials": [
      "cashmere",
      "silk",
      "vicuña"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/svg/si_brunellocucinelli.svg",
    "logo_fallback": "clearbit",
    "notes": "캐시미어의 제왕, 리스크 TOP 1",
    "chosung": "ㅂㄹㄴㄹㅋㅊㄴㄹ",
    "search_keywords": "브루넬로쿠치넬리brunellocucinelliㅂㄹㄴㄹㅋㅊㄴㄹ신세계인터내셔날cashmeresolomeomenwomen 브루넬로쿠치넬리 brunello cucinelli ㅂㄹㄴㄹㅋㅊㄴㄹ 신세계인터내셔날 cashmere solomeo men women",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=BRUNELLO%20CUCINELLI",
    "logo_svg": "./assets/logos/svg/si_brunellocucinelli.svg",
    "brand_type": "import",
    "price_detail": "캐주얼 주력 제품군 200~1000만원대 형성"
  },
  {
    "id": "si_chromehearts",
    "name_ko": "크롬하츠",
    "name_en": "CHROME HEARTS",
    "parent_company": "신세계인터내셔날",
    "grade": "S",
    "price_range": "100~2000만원",
    "category": "액세서리",
    "sub_lines": [
      "Jewelry",
      "Leather",
      "Eyewear",
      "Home"
    ],
    "risk_materials": [
      "silver",
      "exotic leather",
      "hardware"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/si_chromehearts.png",
    "logo_fallback": "initial",
    "notes": "실버 주얼리·가죽 공방",
    "chosung": "ㅋㄹㅎㅊ",
    "search_keywords": "크롬하츠chromeheartsㅋㄹㅎㅊ신세계인터내셔날jewelryleathereyewearhome 크롬하츠 chrome hearts ㅋㄹㅎㅊ 신세계인터내셔날 jewelry leather eyewear home",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=CHROME%20HEARTS",
    "logo_svg": "./assets/logos/svg/si_chromehearts.svg",
    "brand_type": "import",
    "price_detail": "액세서리 주력 제품군 100~2000만원대 형성"
  },
  {
    "id": "si_rickowens",
    "name_ko": "릭오웬스",
    "name_en": "RICK OWENS",
    "parent_company": "신세계인터내셔날",
    "grade": "S",
    "price_range": "80~500만원",
    "category": "캐주얼",
    "sub_lines": [
      "Main",
      "DRKSHDW",
      "Lilies",
      "Furniture"
    ],
    "risk_materials": [
      "leather",
      "cashmere",
      "silk"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/svg/si_rickowens.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㄹㅇㅇㅅ",
    "search_keywords": "릭오웬스rickowensㄹㅇㅇㅅ신세계인터내셔날maindrkshdwliliesfurniture 릭오웬스 rick owens ㄹㅇㅇㅅ 신세계인터내셔날 main drkshdw lilies furniture",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=RICK%20OWENS",
    "logo_svg": "./assets/logos/svg/si_rickowens.svg",
    "brand_type": "license",
    "price_detail": "캐주얼 주력 제품군 80~500만원대 형성"
  },
  {
    "id": "si_paulsmith",
    "name_ko": "폴스미스",
    "name_en": "PAUL SMITH",
    "parent_company": "신세계인터내셔날",
    "grade": "A",
    "price_range": "30~120만원",
    "category": "캐주얼",
    "sub_lines": [
      "Main",
      "PS Paul Smith",
      "Accessories"
    ],
    "risk_materials": [
      "wool",
      "silk lining"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/si_paulsmith.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅍㅅㅁㅅ",
    "search_keywords": "폴스미스paulsmithㅍㅅㅁㅅ신세계인터내셔날mainpspaulsmithaccessories 폴스미스 paul smith ㅍㅅㅁㅅ 신세계인터내셔날 main ps paul smith accessories",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=PAUL%20SMITH",
    "logo_svg": "./assets/logos/svg/si_paulsmith.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 30~120만원대 형성"
  },
  {
    "id": "si_herno",
    "name_ko": "에르노",
    "name_en": "HERNO",
    "parent_company": "신세계인터내셔날",
    "grade": "S",
    "price_range": "80~300만원",
    "category": "캐주얼",
    "sub_lines": [
      "Laminar",
      "Globe",
      "Resort",
      "In-Tech"
    ],
    "risk_materials": [
      "cashmere",
      "silk",
      "Gore-Tex"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/svg/si_herno.svg",
    "logo_fallback": "clearbit",
    "notes": "기능성 럭셔리 아우터",
    "chosung": "ㅇㄹㄴ",
    "search_keywords": "에르노hernoㅇㄹㄴ신세계인터내셔날laminargloberesortin-tech 에르노 herno ㅇㄹㄴ 신세계인터내셔날 laminar globe resort in-tech",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=HERNO",
    "logo_svg": "./assets/logos/svg/si_herno.svg",
    "brand_type": "import",
    "price_detail": "캐주얼 주력 제품군 80~300만원대 형성"
  },
  {
    "id": "si_jlindeberg",
    "name_ko": "제이린드버그",
    "name_en": "J.LINDEBERG",
    "parent_company": "신세계인터내셔날",
    "grade": "A",
    "price_range": "20~60만원",
    "category": "골프",
    "sub_lines": [
      "Golf",
      "Fashion",
      "Ski"
    ],
    "risk_materials": [
      "technical fabrics"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/si_jlindeberg.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅈㅇㄹㄷㅂㄱ",
    "search_keywords": "제이린드버그j.lindebergㅈㅇㄹㄷㅂㄱ신세계인터내셔날golffashionski 제이린드버그 j.lindeberg ㅈㅇㄹㄷㅂㄱ 신세계인터내셔날 golf fashion ski",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=J.LINDEBERG",
    "logo_svg": "./assets/logos/svg/si_jlindeberg.svg",
    "brand_type": "own",
    "price_detail": "골프 주력 제품군 20~60만원대 형성"
  },
  {
    "id": "si_akris",
    "name_ko": "아크리스",
    "name_en": "AKRIS",
    "parent_company": "신세계인터내셔날",
    "grade": "S",
    "price_range": "100~500만원",
    "category": "여성복",
    "sub_lines": [
      "Main",
      "Punto"
    ],
    "risk_materials": [
      "silk",
      "double-face cashmere",
      "horsehair"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/svg/si_akris.svg",
    "logo_fallback": "clearbit",
    "notes": "스위스 쿠튀르, 더블페이스 기법",
    "chosung": "ㅇㅋㄹㅅ",
    "search_keywords": "아크리스akrisㅇㅋㄹㅅ신세계인터내셔날mainpunto 아크리스 akris ㅇㅋㄹㅅ 신세계인터내셔날 main punto",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=AKRIS",
    "logo_svg": "./assets/logos/svg/si_akris.svg",
    "brand_type": "import",
    "price_detail": "여성복 주력 제품군 100~500만원대 형성"
  },
  {
    "id": "si_courrèges",
    "name_ko": "쿠레쥬",
    "name_en": "Courrèges",
    "parent_company": "신세계인터내셔날",
    "grade": "A",
    "price_range": "30~100만원",
    "category": "여성복",
    "sub_lines": [
      "RTW",
      "Accessories"
    ],
    "risk_materials": [
      "vinyl",
      "patent leather"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/si_courrèges.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅋㄹㅈ",
    "search_keywords": "쿠레쥬courrègesㅋㄹㅈ신세계인터내셔날rtwaccessories 쿠레쥬 courrèges ㅋㄹㅈ 신세계인터내셔날 rtw accessories",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=Courr%C3%A8ges",
    "logo_svg": "./assets/logos/svg/si_courrèges.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 30~100만원대 형성"
  },
  {
    "id": "si_erdem",
    "name_ko": "에르뎀",
    "name_en": "ERDEM",
    "parent_company": "신세계인터내셔날",
    "grade": "A",
    "price_range": "50~200만원",
    "category": "여성복",
    "sub_lines": [
      "RTW",
      "Bridal"
    ],
    "risk_materials": [
      "lace",
      "silk",
      "embroidery"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/si_erdem.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㄹㄷ",
    "search_keywords": "에르뎀erdemㅇㄹㄷ신세계인터내셔날rtwbridal 에르뎀 erdem ㅇㄹㄷ 신세계인터내셔날 rtw bridal",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=ERDEM",
    "logo_svg": "./assets/logos/svg/si_erdem.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 50~200만원대 형성"
  },
  {
    "id": "si_enfantsrichesdéprimés",
    "name_ko": "앙팡리쉬데프리메",
    "name_en": "ENFANTS RICHES DÉPRIMÉS",
    "parent_company": "신세계인터내셔날",
    "grade": "S",
    "price_range": "80~500만원",
    "category": "캐주얼",
    "sub_lines": [
      "Streetwear-Luxury",
      "Denim",
      "Leather"
    ],
    "risk_materials": [
      "leather",
      "hand-distressed"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/svg/si_enfantsrichesdéprimés.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㅍㄹㅅㄷㅍㄹㅁ",
    "search_keywords": "앙팡리쉬데프리메enfantsrichesdéprimésㅇㅍㄹㅅㄷㅍㄹㅁ신세계인터내셔날streetwear-luxurydenimleather 앙팡리쉬데프리메 enfants riches déprimés ㅇㅍㄹㅅㄷㅍㄹㅁ 신세계인터내셔날 streetwear-luxury denim leather",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=ENFANTS%20RICHES%20D%C3%89PRIM%C3%89S",
    "logo_svg": "./assets/logos/svg/si_enfantsrichesdéprimés.svg",
    "brand_type": "import",
    "price_detail": "캐주얼 주력 제품군 80~500만원대 형성"
  },
  {
    "id": "si_studiotomboy",
    "name_ko": "스튜디오톰보이",
    "name_en": "STUDIO TOMBOY",
    "parent_company": "신세계인터내셔날",
    "grade": "B",
    "price_range": "10~40만원",
    "category": "여성복",
    "sub_lines": [
      "Women",
      "Sports",
      "Michell Wool"
    ],
    "risk_materials": [
      "wool blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/si_studiotomboy.png",
    "logo_fallback": "initial",
    "notes": "매출 1000억+ 자체 여성복",
    "chosung": "ㅅㅌㄷㅇㅌㅂㅇ",
    "search_keywords": "스튜디오톰보이studiotomboyㅅㅌㄷㅇㅌㅂㅇ신세계인터내셔날womensportsmichellwool 스튜디오톰보이 studio tomboy ㅅㅌㄷㅇㅌㅂㅇ 신세계인터내셔날 women sports michell wool",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=STUDIO%20TOMBOY",
    "logo_svg": "./assets/logos/svg/si_studiotomboy.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 10~40만원대 형성"
  },
  {
    "id": "si_vov",
    "name_ko": "보브",
    "name_en": "VOV",
    "parent_company": "신세계인터내셔날",
    "grade": "B",
    "price_range": "10~35만원",
    "category": "여성복",
    "sub_lines": [
      "Women Elegant"
    ],
    "risk_materials": [
      "polyester blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/si_vov.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅂㅂ",
    "search_keywords": "보브vovㅂㅂ신세계인터내셔날womenelegant 보브 vov ㅂㅂ 신세계인터내셔날 women elegant",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=VOV",
    "logo_svg": "./assets/logos/svg/si_vov.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 10~35만원대 형성"
  },
  {
    "id": "si_g-cut",
    "name_ko": "지컷",
    "name_en": "G-CUT",
    "parent_company": "신세계인터내셔날",
    "grade": "B",
    "price_range": "10~35만원",
    "category": "여성복",
    "sub_lines": [
      "Women Contemporary"
    ],
    "risk_materials": [
      "blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/si_g-cut.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅈㅋ",
    "search_keywords": "지컷g-cutㅈㅋ신세계인터내셔날womencontemporary 지컷 g-cut ㅈㅋ 신세계인터내셔날 women contemporary",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=G-CUT",
    "logo_svg": "./assets/logos/svg/si_g-cut.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 10~35만원대 형성"
  },
  {
    "id": "si_dellalana",
    "name_ko": "델라라나",
    "name_en": "DELLA LANA",
    "parent_company": "신세계인터내셔날",
    "grade": "B",
    "price_range": "15~50만원",
    "category": "여성복",
    "sub_lines": [
      "Women Premium Wool"
    ],
    "risk_materials": [
      "wool",
      "cashmere blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/si_dellalana.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄷㄹㄹㄴ",
    "search_keywords": "델라라나dellalanaㄷㄹㄹㄴ신세계인터내셔날womenpremiumwool 델라라나 della lana ㄷㄹㄹㄴ 신세계인터내셔날 women premium wool",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=DELLA%20LANA",
    "logo_svg": "./assets/logos/svg/si_dellalana.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "si_ilail",
    "name_ko": "일라일",
    "name_en": "ILAIL",
    "parent_company": "신세계인터내셔날",
    "grade": "B",
    "price_range": "10~35만원",
    "category": "여성복",
    "sub_lines": [
      "Women"
    ],
    "risk_materials": [
      "blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/si_ilail.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㄹㅇ",
    "search_keywords": "일라일ilailㅇㄹㅇ신세계인터내셔날women 일라일 ilail ㅇㄹㅇ 신세계인터내셔날 women",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=ILAIL",
    "logo_svg": "./assets/logos/svg/si_ilail.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 10~35만원대 형성"
  },
  {
    "id": "si_stjohn",
    "name_ko": "센존",
    "name_en": "ST. JOHN",
    "parent_company": "신세계인터내셔날",
    "grade": "A",
    "price_range": "40~150만원",
    "category": "여성복",
    "sub_lines": [
      "Knit RTW",
      "Blue Label"
    ],
    "risk_materials": [
      "silk knit",
      "wool knit"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/si_stjohn.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅅㅈ",
    "search_keywords": "센존st.johnㅅㅈ신세계인터내셔날knitrtwbluelabel 센존 st. john ㅅㅈ 신세계인터내셔날 knit rtw blue label",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=ST.%20JOHN",
    "logo_svg": "./assets/logos/svg/si_stjohn.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 40~150만원대 형성"
  },
  {
    "id": "si_aquascutum",
    "name_ko": "아쿠아스큐텀",
    "name_en": "AQUASCUTUM",
    "parent_company": "신세계인터내셔날",
    "grade": "A",
    "price_range": "30~100만원",
    "category": "캐주얼",
    "sub_lines": [
      "British Heritage",
      "Trench",
      "Club Check"
    ],
    "risk_materials": [
      "wool",
      "gabardine"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/si_aquascutum.svg",
    "logo_fallback": "initial",
    "notes": "1851 런던, 워터프루프 원단 발명",
    "chosung": "ㅇㅋㅇㅅㅋㅌ",
    "search_keywords": "아쿠아스큐텀aquascutumㅇㅋㅇㅅㅋㅌ신세계인터내셔날britishheritagetrenchclubcheck 아쿠아스큐텀 aquascutum ㅇㅋㅇㅅㅋㅌ 신세계인터내셔날 british heritage trench club check",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=AQUASCUTUM",
    "logo_svg": "./assets/logos/svg/si_aquascutum.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 30~100만원대 형성"
  },
  {
    "id": "si_jonesnewyork",
    "name_ko": "존스뉴욕",
    "name_en": "JONES NEW YORK",
    "parent_company": "신세계인터내셔날",
    "grade": "B",
    "price_range": "10~30만원",
    "category": "여성복",
    "sub_lines": [
      "Women Career"
    ],
    "risk_materials": [
      "polyester blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/si_jonesnewyork.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅈㅅㄴㅇ",
    "search_keywords": "존스뉴욕jonesnewyorkㅈㅅㄴㅇ신세계인터내셔날womencareer 존스뉴욕 jones new york ㅈㅅㄴㅇ 신세계인터내셔날 women career",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=JONES%20NEW%20YORK",
    "logo_svg": "./assets/logos/svg/si_jonesnewyork.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 10~30만원대 형성"
  },
  {
    "id": "si_juicycouture",
    "name_ko": "쥬시꾸뛰르",
    "name_en": "JUICY COUTURE",
    "parent_company": "신세계인터내셔날",
    "grade": "C",
    "price_range": "8~25만원",
    "category": "캐주얼",
    "sub_lines": [
      "Casual Sportswear",
      "Velour"
    ],
    "risk_materials": [
      "velour",
      "cotton"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/si_juicycouture.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅈㅅㄲㄸㄹ",
    "search_keywords": "쥬시꾸뛰르juicycoutureㅈㅅㄲㄸㄹ신세계인터내셔날casualsportswearvelour 쥬시꾸뛰르 juicy couture ㅈㅅㄲㄸㄹ 신세계인터내셔날 casual sportswear velour",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=JUICY%20COUTURE",
    "logo_svg": "./assets/logos/svg/si_juicycouture.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 8~25만원대 형성"
  },
  {
    "id": "si_nautica",
    "name_ko": "노티카",
    "name_en": "NAUTICA",
    "parent_company": "신세계인터내셔날",
    "grade": "C",
    "price_range": "8~25만원",
    "category": "캐주얼",
    "sub_lines": [
      "Men Casual",
      "Sport"
    ],
    "risk_materials": [
      "cotton",
      "nylon"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/si_nautica.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㄴㅌㅋ",
    "search_keywords": "노티카nauticaㄴㅌㅋ신세계인터내셔날mencasualsport 노티카 nautica ㄴㅌㅋ 신세계인터내셔날 men casual sport",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=NAUTICA",
    "logo_svg": "./assets/logos/svg/si_nautica.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 8~25만원대 형성"
  },
  {
    "id": "si_harley-davidsoncollections",
    "name_ko": "할리데이비슨컬렉션스",
    "name_en": "HARLEY-DAVIDSON COLLECTIONS",
    "parent_company": "신세계인터내셔날",
    "grade": "C",
    "price_range": "8~20만원",
    "category": "캐주얼",
    "sub_lines": [
      "Licensed Lifestyle"
    ],
    "risk_materials": [
      "leather look",
      "cotton"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/si_harley-davidsoncollections.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅎㄹㄷㅇㅂㅅㅋㄹㅅㅅ",
    "search_keywords": "할리데이비슨컬렉션스harley-davidsoncollectionsㅎㄹㄷㅇㅂㅅㅋㄹㅅㅅ신세계인터내셔날licensedlifestyle 할리데이비슨컬렉션스 harley-davidson collections ㅎㄹㄷㅇㅂㅅㅋㄹㅅㅅ 신세계인터내셔날 licensed lifestyle",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=HARLEY-DAVIDSON%20COLLECTIONS",
    "logo_svg": "./assets/logos/svg/si_harley-davidsoncollections.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 8~20만원대 형성"
  },
  {
    "id": "si_edited",
    "name_ko": "에디티드",
    "name_en": "EDITED",
    "parent_company": "신세계인터내셔날",
    "grade": "C",
    "price_range": "5~15만원",
    "category": "캐주얼",
    "sub_lines": [
      "Online Contemporary"
    ],
    "risk_materials": [
      "polyester",
      "cotton"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/si_edited.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㄷㅌㄷ",
    "search_keywords": "에디티드editedㅇㄷㅌㄷ신세계인터내셔날onlinecontemporary 에디티드 edited ㅇㄷㅌㄷ 신세계인터내셔날 online contemporary",
    "shop_url": "https://www.sivillage.com/search/totalSearch.siv?searchTerm=EDITED",
    "logo_svg": "./assets/logos/svg/si_edited.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 5~15만원대 형성"
  },
  {
    "id": "kr_cambridgemembers",
    "name_ko": "캠브리지멤버스",
    "name_en": "CAMBRIDGE MEMBERS",
    "parent_company": "코오롱FnC",
    "grade": "A",
    "price_range": "40~200만원",
    "category": "남성복",
    "sub_lines": [
      "S-BRITAIN",
      "Bespoke",
      "Loro Piana Line",
      "Premium"
    ],
    "risk_materials": [
      "cashmere",
      "loro piana wool",
      "silk"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/kr_cambridgemembers.svg",
    "logo_fallback": "initial",
    "notes": "프리미엄 라인은 S등급 적용",
    "chosung": "ㅋㅂㄹㅈㅁㅂㅅ",
    "search_keywords": "캠브리지멤버스cambridgemembersㅋㅂㄹㅈㅁㅂㅅ코오롱fncs-britainbespokeloropianalinepremium 캠브리지멤버스 cambridge members ㅋㅂㄹㅈㅁㅂㅅ 코오롱fnc s-britain bespoke loro piana line premium",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=CAMBRIDGE%20MEMBERS",
    "logo_svg": "./assets/logos/svg/kr_cambridgemembers.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 40~200만원대 형성"
  },
  {
    "id": "kr_kolonsport",
    "name_ko": "코오롱스포츠",
    "name_en": "KOLON SPORT",
    "parent_company": "코오롱FnC",
    "grade": "B",
    "price_range": "15~50만원",
    "category": "스포츠",
    "sub_lines": [
      "Outdoor",
      "Sustainable",
      "Trekking"
    ],
    "risk_materials": [
      "Gore-Tex",
      "down",
      "technical"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/kr_kolonsport.png",
    "logo_fallback": "initial",
    "notes": "1973 런칭, 한국 대표 아웃도어",
    "chosung": "ㅋㅇㄹㅅㅍㅊ",
    "search_keywords": "코오롱스포츠kolonsportㅋㅇㄹㅅㅍㅊ코오롱fncoutdoorsustainabletrekking 코오롱스포츠 kolon sport ㅋㅇㄹㅅㅍㅊ 코오롱fnc outdoor sustainable trekking",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=KOLON%20SPORT",
    "logo_svg": "./assets/logos/svg/kr_kolonsport.svg",
    "brand_type": "own",
    "price_detail": "스포츠 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "kr_series",
    "name_ko": "시리즈",
    "name_en": "SERIES",
    "parent_company": "코오롱FnC",
    "grade": "B",
    "price_range": "15~50만원",
    "category": "여성복",
    "sub_lines": [
      "Women Contemporary"
    ],
    "risk_materials": [
      "wool blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/kr_series.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅅㄹㅈ",
    "search_keywords": "시리즈seriesㅅㄹㅈ코오롱fncwomencontemporary 시리즈 series ㅅㄹㅈ 코오롱fnc women contemporary",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=SERIES",
    "logo_svg": "./assets/logos/svg/kr_series.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "kr_re;code",
    "name_ko": "래코드",
    "name_en": "RE;CODE",
    "parent_company": "코오롱FnC",
    "grade": "B",
    "price_range": "15~50만원",
    "category": "캐주얼",
    "sub_lines": [
      "Upcycling Fashion"
    ],
    "risk_materials": [
      "mixed recycled"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/kr_re;code.svg",
    "logo_fallback": "initial",
    "notes": "업사이클링 전문",
    "chosung": "ㄹㅋㄷ",
    "search_keywords": "래코드re;codeㄹㅋㄷ코오롱fncupcyclingfashion 래코드 re;code ㄹㅋㄷ 코오롱fnc upcycling fashion",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=RE%3BCODE",
    "logo_svg": "./assets/logos/svg/kr_re;code.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "kr_customellow",
    "name_ko": "커스텀멜로우",
    "name_en": "CUSTOMELLOW",
    "parent_company": "코오롱FnC",
    "grade": "B",
    "price_range": "10~40만원",
    "category": "남성복",
    "sub_lines": [
      "Men Casual",
      "Smart"
    ],
    "risk_materials": [
      "cotton blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/kr_customellow.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅋㅅㅌㅁㄹㅇ",
    "search_keywords": "커스텀멜로우customellowㅋㅅㅌㅁㄹㅇ코오롱fncmencasualsmart 커스텀멜로우 customellow ㅋㅅㅌㅁㄹㅇ 코오롱fnc men casual smart",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=CUSTOMELLOW",
    "logo_svg": "./assets/logos/svg/kr_customellow.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 10~40만원대 형성"
  },
  {
    "id": "kr_henrycotton's",
    "name_ko": "헨리코튼",
    "name_en": "HENRY COTTON'S",
    "parent_company": "코오롱FnC",
    "grade": "B",
    "price_range": "10~40만원",
    "category": "캐주얼",
    "sub_lines": [
      "Italian Casual",
      "Golf"
    ],
    "risk_materials": [
      "cotton",
      "linen"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/kr_henrycotton's.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅎㄹㅋㅌ",
    "search_keywords": "헨리코튼henrycotton'sㅎㄹㅋㅌ코오롱fncitaliancasualgolf 헨리코튼 henry cotton's ㅎㄹㅋㅌ 코오롱fnc italian casual golf",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=HENRY%20COTTON'S",
    "logo_svg": "./assets/logos/svg/kr_henrycotton's.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 10~40만원대 형성"
  },
  {
    "id": "kr_luckychouette",
    "name_ko": "럭키슈에뜨",
    "name_en": "LUCKY CHOUETTE",
    "parent_company": "코오롱FnC",
    "grade": "A",
    "price_range": "20~80만원",
    "category": "여성복",
    "sub_lines": [
      "Women Designer",
      "Accessories"
    ],
    "risk_materials": [
      "silk",
      "wool",
      "sequins"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/kr_luckychouette.png",
    "logo_fallback": "initial",
    "notes": "디자이너 김재현, 2005 런칭",
    "chosung": "ㄹㅋㅅㅇㄸ",
    "search_keywords": "럭키슈에뜨luckychouetteㄹㅋㅅㅇㄸ코오롱fncwomendesigneraccessories 럭키슈에뜨 lucky chouette ㄹㅋㅅㅇㄸ 코오롱fnc women designer accessories",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=LUCKY%20CHOUETTE",
    "logo_svg": "./assets/logos/svg/kr_luckychouette.svg",
    "brand_type": "license",
    "price_detail": "여성복 주력 제품군 20~80만원대 형성"
  },
  {
    "id": "kr_couronne",
    "name_ko": "쿠론",
    "name_en": "COURONNE",
    "parent_company": "코오롱FnC",
    "grade": "A",
    "price_range": "20~60만원",
    "category": "액세서리",
    "sub_lines": [
      "Leather Goods",
      "RTW",
      "Accessories"
    ],
    "risk_materials": [
      "premium leather"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/kr_couronne.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅋㄹ",
    "search_keywords": "쿠론couronneㅋㄹ코오롱fncleathergoodsrtwaccessories 쿠론 couronne ㅋㄹ 코오롱fnc leather goods rtw accessories",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=COURONNE",
    "logo_svg": "./assets/logos/svg/kr_couronne.svg",
    "brand_type": "own",
    "price_detail": "액세서리 주력 제품군 20~60만원대 형성"
  },
  {
    "id": "kr_suecommabonnie",
    "name_ko": "슈콤마보니",
    "name_en": "SUECOMMA BONNIE",
    "parent_company": "코오롱FnC",
    "grade": "B",
    "price_range": "15~40만원",
    "category": "잡화",
    "sub_lines": [
      "Women Shoes",
      "Bags"
    ],
    "risk_materials": [
      "leather",
      "suede"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/kr_suecommabonnie.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅅㅋㅁㅂㄴ",
    "search_keywords": "슈콤마보니suecommabonnieㅅㅋㅁㅂㄴ코오롱fncwomenshoesbags 슈콤마보니 suecomma bonnie ㅅㅋㅁㅂㄴ 코오롱fnc women shoes bags",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=SUECOMMA%20BONNIE",
    "logo_svg": "./assets/logos/svg/kr_suecommabonnie.svg",
    "brand_type": "own",
    "price_detail": "잡화 주력 제품군 15~40만원대 형성"
  },
  {
    "id": "kr_g/fore",
    "name_ko": "지포어",
    "name_en": "G/FORE",
    "parent_company": "코오롱FnC",
    "grade": "A",
    "price_range": "20~50만원",
    "category": "골프",
    "sub_lines": [
      "Golf Premium",
      "Shoes",
      "Gloves"
    ],
    "risk_materials": [
      "leather",
      "technical"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/kr_g_fore.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅈㅍㅇ",
    "search_keywords": "지포어g/foreㅈㅍㅇ코오롱fncgolfpremiumshoesgloves 지포어 g/fore ㅈㅍㅇ 코오롱fnc golf premium shoes gloves",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=G%2FFORE",
    "logo_svg": "./assets/logos/svg/kr_g_fore.svg",
    "brand_type": "own",
    "price_detail": "골프 주력 제품군 20~50만원대 형성"
  },
  {
    "id": "kr_waac",
    "name_ko": "왁",
    "name_en": "WAAC",
    "parent_company": "코오롱FnC",
    "grade": "C",
    "price_range": "10~25만원",
    "category": "골프",
    "sub_lines": [
      "Golf Casual"
    ],
    "risk_materials": [
      "polyester",
      "stretch"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/kr_waac.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇ",
    "search_keywords": "왁waacㅇ코오롱fncgolfcasual 왁 waac ㅇ 코오롱fnc golf casual",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=WAAC",
    "logo_svg": "./assets/logos/svg/kr_waac.svg",
    "brand_type": "own",
    "price_detail": "골프 주력 제품군 10~25만원대 형성"
  },
  {
    "id": "kr_elord",
    "name_ko": "엘로드",
    "name_en": "ELORD",
    "parent_company": "코오롱FnC",
    "grade": "C",
    "price_range": "10~25만원",
    "category": "여성복",
    "sub_lines": [
      "Women Casual"
    ],
    "risk_materials": [
      "blend"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/kr_elord.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㄹㄷ",
    "search_keywords": "엘로드elordㅇㄹㄷ코오롱fncwomencasual 엘로드 elord ㅇㄹㄷ 코오롱fnc women casual",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=ELORD",
    "logo_svg": "./assets/logos/svg/kr_elord.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 10~25만원대 형성"
  },
  {
    "id": "kr_marcjacobs",
    "name_ko": "마크제이콥스",
    "name_en": "Marc Jacobs",
    "parent_company": "코오롱FnC",
    "grade": "A",
    "price_range": "30~150만원",
    "category": "캐주얼",
    "sub_lines": [
      "RTW",
      "The Tote Bag",
      "Snapshot",
      "Accessories"
    ],
    "risk_materials": [
      "leather",
      "silk"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/kr_marcjacobs.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅁㅋㅈㅇㅋㅅ",
    "search_keywords": "마크제이콥스marcjacobsㅁㅋㅈㅇㅋㅅ코오롱fncrtwthetotebagsnapshotaccessories 마크제이콥스 marc jacobs ㅁㅋㅈㅇㅋㅅ 코오롱fnc rtw the tote bag snapshot accessories",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=Marc%20Jacobs",
    "logo_svg": "./assets/logos/svg/kr_marcjacobs.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 30~150만원대 형성"
  },
  {
    "id": "kr_neilbarrett",
    "name_ko": "닐바렛",
    "name_en": "Neil Barrett",
    "parent_company": "코오롱FnC",
    "grade": "A",
    "price_range": "30~100만원",
    "category": "남성복",
    "sub_lines": [
      "Men Modern",
      "Sneakers"
    ],
    "risk_materials": [
      "leather",
      "wool"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/kr_neilbarrett.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄴㅂㄹ",
    "search_keywords": "닐바렛neilbarrettㄴㅂㄹ코오롱fncmenmodernsneakers 닐바렛 neil barrett ㄴㅂㄹ 코오롱fnc men modern sneakers",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=Neil%20Barrett",
    "logo_svg": "./assets/logos/svg/kr_neilbarrett.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 30~100만원대 형성"
  },
  {
    "id": "kr_iro",
    "name_ko": "이로",
    "name_en": "IRO",
    "parent_company": "코오롱FnC",
    "grade": "A",
    "price_range": "20~60만원",
    "category": "캐주얼",
    "sub_lines": [
      "French Contemporary",
      "Women",
      "Men"
    ],
    "risk_materials": [
      "leather",
      "linen"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/kr_iro.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅇㄹ",
    "search_keywords": "이로iroㅇㄹ코오롱fncfrenchcontemporarywomenmen 이로 iro ㅇㄹ 코오롱fnc french contemporary women men",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=IRO",
    "logo_svg": "./assets/logos/svg/kr_iro.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 20~60만원대 형성"
  },
  {
    "id": "kr_commonground",
    "name_ko": "커먼그라운드",
    "name_en": "COMMON GROUND",
    "parent_company": "코오롱FnC",
    "grade": "B",
    "price_range": "15~50만원",
    "category": "편집숍",
    "sub_lines": [
      "Multi-brand"
    ],
    "risk_materials": [
      "varies"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/kr_commonground.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅋㅁㄱㄹㅇㄷ",
    "search_keywords": "커먼그라운드commongroundㅋㅁㄱㄹㅇㄷ코오롱fncmulti-brand 커먼그라운드 common ground ㅋㅁㄱㄹㅇㄷ 코오롱fnc multi-brand",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=COMMON%20GROUND",
    "logo_svg": "./assets/logos/svg/kr_commonground.svg",
    "brand_type": "own",
    "price_detail": "편집숍 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "kr_goldenbear",
    "name_ko": "골든베어",
    "name_en": "GOLDEN BEAR",
    "parent_company": "코오롱FnC",
    "grade": "B",
    "price_range": "20~50만원",
    "category": "캐주얼",
    "sub_lines": [
      "Varsity Jackets",
      "Leather Jackets"
    ],
    "risk_materials": [
      "leather",
      "wool"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/kr_goldenbear.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄱㄷㅂㅇ",
    "search_keywords": "골든베어goldenbearㄱㄷㅂㅇ코오롱fncvarsityjacketsleatherjackets 골든베어 golden bear ㄱㄷㅂㅇ 코오롱fnc varsity jackets leather jackets",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=GOLDEN%20BEAR",
    "logo_svg": "./assets/logos/svg/kr_goldenbear.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 20~50만원대 형성"
  },
  {
    "id": "kr_honmaclub",
    "name_ko": "혼마클럽",
    "name_en": "HONMA CLUB",
    "parent_company": "코오롱FnC",
    "grade": "B",
    "price_range": "15~40만원",
    "category": "골프",
    "sub_lines": [
      "Golf Apparel",
      "Equipment"
    ],
    "risk_materials": [
      "technical fabrics"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/kr_honmaclub.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅎㅁㅋㄹ",
    "search_keywords": "혼마클럽honmaclubㅎㅁㅋㄹ코오롱fncgolfapparelequipment 혼마클럽 honma club ㅎㅁㅋㄹ 코오롱fnc golf apparel equipment",
    "shop_url": "https://www.kolonmall.com/Search?searchWord=HONMA%20CLUB",
    "logo_svg": "./assets/logos/svg/kr_honmaclub.svg",
    "brand_type": "own",
    "price_detail": "골프 주력 제품군 15~40만원대 형성"
  },
  {
    "id": "fnf_mlb",
    "name_ko": "엠엘비",
    "name_en": "MLB",
    "parent_company": "F&F",
    "grade": "C",
    "price_range": "5~15만원",
    "category": "캐주얼",
    "sub_lines": [
      "Street",
      "Monogram",
      "Varsity"
    ],
    "risk_materials": [
      "cotton",
      "polyester"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/fnf_mlb.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㅇㅂ",
    "search_keywords": "엠엘비mlbㅇㅇㅂf&fstreetmonogramvarsity 엠엘비 mlb ㅇㅇㅂ f&f street monogram varsity",
    "shop_url": "https://www.mlb-korea.com",
    "logo_svg": "./assets/logos/svg/fnf_mlb.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 5~15만원대 형성"
  },
  {
    "id": "fnf_mlbkids",
    "name_ko": "엠엘비키즈",
    "name_en": "MLB KIDS",
    "parent_company": "F&F",
    "grade": "D",
    "price_range": "3~10만원",
    "category": "캐주얼",
    "sub_lines": [
      "Kids"
    ],
    "risk_materials": [
      "cotton"
    ],
    "wash_label": "일반 세탁",
    "logo_url": "./assets/logos/svg/fnf_mlbkids.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㅇㅂㅋㅈ",
    "search_keywords": "엠엘비키즈mlbkidsㅇㅇㅂㅋㅈf&fkids 엠엘비키즈 mlb kids ㅇㅇㅂㅋㅈ f&f kids",
    "shop_url": "https://www.mlb-korea.com/kids",
    "logo_svg": "./assets/logos/svg/fnf_mlbkids.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 3~10만원대 형성"
  },
  {
    "id": "fnf_discoveryexpedition",
    "name_ko": "디스커버리익스페디션",
    "name_en": "DISCOVERY EXPEDITION",
    "parent_company": "F&F",
    "grade": "B",
    "price_range": "10~40만원",
    "category": "스포츠",
    "sub_lines": [
      "Outdoor",
      "Lifestyle",
      "Kids"
    ],
    "risk_materials": [
      "down",
      "technical"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/fnf_discoveryexpedition.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄷㅅㅋㅂㄹㅇㅅㅍㄷㅅ",
    "search_keywords": "디스커버리익스페디션discoveryexpeditionㄷㅅㅋㅂㄹㅇㅅㅍㄷㅅf&foutdoorlifestylekids 디스커버리익스페디션 discovery expedition ㄷㅅㅋㅂㄹㅇㅅㅍㄷㅅ f&f outdoor lifestyle kids",
    "shop_url": "https://www.discover-expedition.com",
    "logo_svg": "./assets/logos/svg/fnf_discoveryexpedition.svg",
    "brand_type": "own",
    "price_detail": "스포츠 주력 제품군 10~40만원대 형성"
  },
  {
    "id": "fnf_duvetica",
    "name_ko": "듀베티카",
    "name_en": "DUVETICA",
    "parent_company": "F&F",
    "grade": "S",
    "price_range": "80~250만원",
    "category": "캐주얼",
    "sub_lines": [
      "Premium Down",
      "Lightweight",
      "Fur Trim"
    ],
    "risk_materials": [
      "premium down",
      "fur",
      "technical nylon"
    ],
    "wash_label": "⚠️ VIP 전문 세탁 (명품 전문점 권장)",
    "logo_url": "./assets/logos/fnf_duvetica.png",
    "logo_fallback": "clearbit",
    "notes": "2018 F&F 인수, 프리미엄 다운 전문",
    "chosung": "ㄷㅂㅌㅋ",
    "search_keywords": "듀베티카duveticaㄷㅂㅌㅋf&fpremiumdownlightweightfurtrim 듀베티카 duvetica ㄷㅂㅌㅋ f&f premium down lightweight fur trim",
    "shop_url": "https://www.duvetica.co.kr",
    "logo_svg": "./assets/logos/svg/fnf_duvetica.svg",
    "brand_type": "import",
    "price_detail": "캐주얼 주력 제품군 80~250만원대 형성"
  },
  {
    "id": "fnf_stretchangels",
    "name_ko": "스트레치엔젤스",
    "name_en": "STRETCH ANGELS",
    "parent_company": "F&F",
    "grade": "C",
    "price_range": "3~10만원",
    "category": "액세서리",
    "sub_lines": [
      "Bags",
      "Accessories"
    ],
    "risk_materials": [
      "synthetic"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/fnf_stretchangels.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅅㅌㄹㅊㅇㅈㅅ",
    "search_keywords": "스트레치엔젤스stretchangelsㅅㅌㄹㅊㅇㅈㅅf&fbagsaccessories 스트레치엔젤스 stretch angels ㅅㅌㄹㅊㅇㅈㅅ f&f bags accessories",
    "shop_url": "https://www.stretchAngels.com",
    "logo_svg": "./assets/logos/svg/fnf_stretchangels.svg",
    "brand_type": "own",
    "price_detail": "액세서리 주력 제품군 3~10만원대 형성"
  },
  {
    "id": "fnf_supra",
    "name_ko": "수프라",
    "name_en": "SUPRA",
    "parent_company": "F&F",
    "grade": "C",
    "price_range": "5~15만원",
    "category": "잡화",
    "sub_lines": [
      "Footwear",
      "Streetwear"
    ],
    "risk_materials": [
      "synthetic",
      "canvas"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/fnf_supra.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅅㅍㄹ",
    "search_keywords": "수프라supraㅅㅍㄹf&ffootwearstreetwear 수프라 supra ㅅㅍㄹ f&f footwear streetwear",
    "shop_url": "https://www.suprafootwear.co.kr",
    "logo_svg": "./assets/logos/svg/fnf_supra.svg",
    "brand_type": "own",
    "price_detail": "잡화 주력 제품군 5~15만원대 형성"
  },
  {
    "id": "fnf_sergiotacchini",
    "name_ko": "세르지오타키니",
    "name_en": "SERGIO TACCHINI",
    "parent_company": "F&F",
    "grade": "B",
    "price_range": "10~30만원",
    "category": "스포츠",
    "sub_lines": [
      "Tennis",
      "Lifestyle Sport",
      "Heritage"
    ],
    "risk_materials": [
      "polyester",
      "cotton blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/fnf_sergiotacchini.png",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㅅㄹㅈㅇㅌㅋㄴ",
    "search_keywords": "세르지오타키니sergiotacchiniㅅㄹㅈㅇㅌㅋㄴf&ftennislifestylesportheritage 세르지오타키니 sergio tacchini ㅅㄹㅈㅇㅌㅋㄴ f&f tennis lifestyle sport heritage",
    "shop_url": "https://www.sergiotacchini.co.kr",
    "logo_svg": "./assets/logos/svg/fnf_sergiotacchini.svg",
    "brand_type": "own",
    "price_detail": "스포츠 주력 제품군 10~30만원대 형성"
  },
  {
    "id": "el_newbalance",
    "name_ko": "뉴발란스",
    "name_en": "NEW BALANCE",
    "parent_company": "이랜드",
    "grade": "B",
    "price_range": "8~30만원",
    "category": "스포츠",
    "sub_lines": [
      "990",
      "574",
      "2002R",
      "Fresh Foam",
      "Lifestyle"
    ],
    "risk_materials": [
      "suede",
      "mesh",
      "leather"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/el_newbalance.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㄴㅂㄹㅅ",
    "search_keywords": "뉴발란스newbalanceㄴㅂㄹㅅ이랜드9905742002rfreshfoamlifestyle 뉴발란스 new balance ㄴㅂㄹㅅ 이랜드 990 574 2002r fresh foam lifestyle",
    "shop_url": "https://elandmall.com/search/search.action?searchTerm=NEW%20BALANCE",
    "logo_svg": "./assets/logos/svg/el_newbalance.svg",
    "brand_type": "own",
    "price_detail": "스포츠 주력 제품군 8~30만원대 형성"
  },
  {
    "id": "el_newbalancekids",
    "name_ko": "뉴발란스키즈",
    "name_en": "NEW BALANCE KIDS",
    "parent_company": "이랜드",
    "grade": "C",
    "price_range": "5~15만원",
    "category": "스포츠",
    "sub_lines": [
      "Kids"
    ],
    "risk_materials": [
      "mesh",
      "synthetic"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/el_newbalancekids.svg",
    "logo_fallback": "clearbit",
    "notes": "",
    "chosung": "ㄴㅂㄹㅅㅋㅈ",
    "search_keywords": "뉴발란스키즈newbalancekidsㄴㅂㄹㅅㅋㅈ이랜드kids 뉴발란스키즈 new balance kids ㄴㅂㄹㅅㅋㅈ 이랜드 kids",
    "shop_url": "https://elandmall.com/search/search.action?searchTerm=NEW%20BALANCE%20KIDS",
    "logo_svg": "./assets/logos/svg/el_newbalancekids.svg",
    "brand_type": "own",
    "price_detail": "스포츠 주력 제품군 5~15만원대 형성"
  },
  {
    "id": "el_spao",
    "name_ko": "스파오",
    "name_en": "SPAO",
    "parent_company": "이랜드",
    "grade": "D",
    "price_range": "1~5만원",
    "category": "SPA",
    "sub_lines": [
      "Men",
      "Women",
      "Collab"
    ],
    "risk_materials": [
      "cotton",
      "polyester"
    ],
    "wash_label": "일반 세탁",
    "logo_url": "./assets/logos/svg/el_spao.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅅㅍㅇ",
    "search_keywords": "스파오spaoㅅㅍㅇ이랜드menwomencollab 스파오 spao ㅅㅍㅇ 이랜드 men women collab",
    "shop_url": "https://elandmall.com/search/search.action?searchTerm=SPAO",
    "logo_svg": "./assets/logos/svg/el_spao.svg",
    "brand_type": "own",
    "price_detail": "SPA 주력 제품군 1~5만원대 형성"
  },
  {
    "id": "el_whoau",
    "name_ko": "후아유",
    "name_en": "WHO.A.U",
    "parent_company": "이랜드",
    "grade": "D",
    "price_range": "2~5만원",
    "category": "캐주얼",
    "sub_lines": [
      "American Casual"
    ],
    "risk_materials": [
      "denim",
      "cotton"
    ],
    "wash_label": "일반 세탁",
    "logo_url": "./assets/logos/el_whoau.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅎㅇㅇ",
    "search_keywords": "후아유who.a.uㅎㅇㅇ이랜드americancasual 후아유 who.a.u ㅎㅇㅇ 이랜드 american casual",
    "shop_url": "https://elandmall.com/search/search.action?searchTerm=WHO.A.U",
    "logo_svg": "./assets/logos/svg/el_whoau.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 2~5만원대 형성"
  },
  {
    "id": "el_mixxo",
    "name_ko": "미쏘",
    "name_en": "MIXXO",
    "parent_company": "이랜드",
    "grade": "D",
    "price_range": "2~5만원",
    "category": "SPA",
    "sub_lines": [
      "Women SPA"
    ],
    "risk_materials": [
      "polyester",
      "cotton"
    ],
    "wash_label": "일반 세탁",
    "logo_url": "./assets/logos/svg/el_mixxo.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅁㅆ",
    "search_keywords": "미쏘mixxoㅁㅆ이랜드womenspa 미쏘 mixxo ㅁㅆ 이랜드 women spa",
    "shop_url": "https://elandmall.com/search/search.action?searchTerm=MIXXO",
    "logo_svg": "./assets/logos/svg/el_mixxo.svg",
    "brand_type": "own",
    "price_detail": "SPA 주력 제품군 2~5만원대 형성"
  },
  {
    "id": "el_roem",
    "name_ko": "로엠",
    "name_en": "ROEM",
    "parent_company": "이랜드",
    "grade": "D",
    "price_range": "2~5만원",
    "category": "여성복",
    "sub_lines": [
      "Women Romantic"
    ],
    "risk_materials": [
      "lace",
      "cotton blend"
    ],
    "wash_label": "일반 세탁",
    "logo_url": "./assets/logos/svg/el_roem.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄹㅇ",
    "search_keywords": "로엠roemㄹㅇ이랜드womenromantic 로엠 roem ㄹㅇ 이랜드 women romantic",
    "shop_url": "https://elandmall.com/search/search.action?searchTerm=ROEM",
    "logo_svg": "./assets/logos/svg/el_roem.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 2~5만원대 형성"
  },
  {
    "id": "el_enc",
    "name_ko": "이엔씨",
    "name_en": "EnC",
    "parent_company": "이랜드",
    "grade": "C",
    "price_range": "5~15만원",
    "category": "여성복",
    "sub_lines": [
      "Women Career"
    ],
    "risk_materials": [
      "polyester blend"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/el_enc.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㅇㅆ",
    "search_keywords": "이엔씨encㅇㅇㅆ이랜드womencareer 이엔씨 enc ㅇㅇㅆ 이랜드 women career",
    "shop_url": "https://elandmall.com/search/search.action?searchTerm=EnC",
    "logo_svg": "./assets/logos/svg/el_enc.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 5~15만원대 형성"
  },
  {
    "id": "el_clovis",
    "name_ko": "클라비스",
    "name_en": "CLOVIS",
    "parent_company": "이랜드",
    "grade": "C",
    "price_range": "5~12만원",
    "category": "여성복",
    "sub_lines": [
      "Women Elegant Casual"
    ],
    "risk_materials": [
      "polyester blend"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/el_clovis.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅋㄹㅂㅅ",
    "search_keywords": "클라비스clovisㅋㄹㅂㅅ이랜드womenelegantcasual 클라비스 clovis ㅋㄹㅂㅅ 이랜드 women elegant casual",
    "shop_url": "https://elandmall.com/search/search.action?searchTerm=CLOVIS",
    "logo_svg": "./assets/logos/svg/el_clovis.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 5~12만원대 형성"
  },
  {
    "id": "el_eblin",
    "name_ko": "에블린",
    "name_en": "EBLIN",
    "parent_company": "이랜드",
    "grade": "D",
    "price_range": "2~5만원",
    "category": "잡화",
    "sub_lines": [
      "Lingerie",
      "Loungewear"
    ],
    "risk_materials": [
      "lace",
      "silk blend"
    ],
    "wash_label": "일반 세탁",
    "logo_url": "./assets/logos/el_eblin.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㅂㄹ",
    "search_keywords": "에블린eblinㅇㅂㄹ이랜드lingerieloungewear 에블린 eblin ㅇㅂㄹ 이랜드 lingerie loungewear",
    "shop_url": "https://elandmall.com/search/search.action?searchTerm=EBLIN",
    "logo_svg": "./assets/logos/svg/el_eblin.svg",
    "brand_type": "own",
    "price_detail": "잡화 주력 제품군 2~5만원대 형성"
  },
  {
    "id": "el_folder/shupen",
    "name_ko": "폴더/슈펜",
    "name_en": "FOLDER/SHUPEN",
    "parent_company": "이랜드",
    "grade": "D",
    "price_range": "2~8만원",
    "category": "잡화",
    "sub_lines": [
      "Footwear",
      "Budget Shoes"
    ],
    "risk_materials": [
      "synthetic"
    ],
    "wash_label": "일반 세탁",
    "logo_url": "./assets/logos/svg/el_folder_shupen.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅍㄷ/ㅅㅍ",
    "search_keywords": "폴더/슈펜folder/shupenㅍㄷ/ㅅㅍ이랜드footwearbudgetshoes 폴더/슈펜 folder/shupen ㅍㄷ/ㅅㅍ 이랜드 footwear budget shoes",
    "shop_url": "https://elandmall.com/search/search.action?searchTerm=FOLDER%2FSHUPEN",
    "logo_svg": "./assets/logos/svg/el_folder_shupen.svg",
    "brand_type": "own",
    "price_detail": "잡화 주력 제품군 2~8만원대 형성"
  },
  {
    "id": "sj_wellmade",
    "name_ko": "웰메이드",
    "name_en": "WELLMADE",
    "parent_company": "세정",
    "grade": "C",
    "price_range": "5~20만원",
    "category": "캐주얼",
    "sub_lines": [
      "Lifestyle Retail Store"
    ],
    "risk_materials": [
      "cotton blend"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/sj_wellmade.png",
    "logo_fallback": "initial",
    "notes": "편집 소매점, 1974 창립",
    "chosung": "ㅇㅁㅇㄷ",
    "search_keywords": "웰메이드wellmadeㅇㅁㅇㄷ세정lifestyleretailstore 웰메이드 wellmade ㅇㅁㅇㄷ 세정 lifestyle retail store",
    "shop_url": "https://sejungmall.com/search?keyword=%EC%9B%B0%EB%A9%94%EC%9D%B4%EB%93%9C",
    "logo_svg": "./assets/logos/svg/sj_wellmade.svg",
    "brand_type": "own",
    "price_detail": "캐주얼 주력 제품군 5~20만원대 형성"
  },
  {
    "id": "sj_indian",
    "name_ko": "인디안",
    "name_en": "INDIAN",
    "parent_company": "세정",
    "grade": "B",
    "price_range": "15~50만원",
    "category": "남성복",
    "sub_lines": [
      "Classic Suit",
      "Casual",
      "Leaders"
    ],
    "risk_materials": [
      "wool",
      "polyester blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/sj_indian.png",
    "logo_fallback": "initial",
    "notes": "단일 브랜드 국내 최대 판매량",
    "chosung": "ㅇㄷㅇ",
    "search_keywords": "인디안indianㅇㄷㅇ세정classicsuitcasualleaders 인디안 indian ㅇㄷㅇ 세정 classic suit casual leaders",
    "shop_url": "https://sejungmall.com/search?keyword=%EC%9D%B8%EB%94%94%EC%95%88",
    "logo_svg": "./assets/logos/svg/sj_indian.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "sj_brunobaffi",
    "name_ko": "브루노바피",
    "name_en": "BRUNO BAFFI",
    "parent_company": "세정",
    "grade": "A",
    "price_range": "30~100만원",
    "category": "남성복",
    "sub_lines": [
      "Italian Classic Suit",
      "Casual"
    ],
    "risk_materials": [
      "wool",
      "cashmere blend",
      "silk lining"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/sj_brunobaffi.png",
    "logo_fallback": "initial",
    "notes": "이탈리안 정통 클래식 슈트, 2013 런칭",
    "chosung": "ㅂㄹㄴㅂㅍ",
    "search_keywords": "브루노바피brunobaffiㅂㄹㄴㅂㅍ세정italianclassicsuitcasual 브루노바피 bruno baffi ㅂㄹㄴㅂㅍ 세정 italian classic suit casual",
    "shop_url": "https://sejungmall.com/search?keyword=%EB%B8%8C%EB%A3%A8%EB%85%B8%EB%B0%94%ED%94%BC",
    "logo_svg": "./assets/logos/svg/sj_brunobaffi.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 30~100만원대 형성"
  },
  {
    "id": "sj_thereable",
    "name_ko": "더레이블",
    "name_en": "THE REABLE",
    "parent_company": "세정",
    "grade": "B",
    "price_range": "10~30만원",
    "category": "남성복",
    "sub_lines": [
      "Men Modern Casual"
    ],
    "risk_materials": [
      "cotton blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/sj_thereable.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄷㄹㅇㅂ",
    "search_keywords": "더레이블thereableㄷㄹㅇㅂ세정menmoderncasual 더레이블 the reable ㄷㄹㅇㅂ 세정 men modern casual",
    "shop_url": "https://sejungmall.com/search?keyword=%EB%8D%94%EB%A0%88%EC%9D%B4%EB%B8%94",
    "logo_svg": "./assets/logos/svg/sj_thereable.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 10~30만원대 형성"
  },
  {
    "id": "sj_tremolo",
    "name_ko": "트레몰로",
    "name_en": "TREMOLO",
    "parent_company": "세정",
    "grade": "C",
    "price_range": "8~25만원",
    "category": "남성복",
    "sub_lines": [
      "Men Business Casual"
    ],
    "risk_materials": [
      "polyester blend"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/sj_tremolo.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅌㄹㅁㄹ",
    "search_keywords": "트레몰로tremoloㅌㄹㅁㄹ세정menbusinesscasual 트레몰로 tremolo ㅌㄹㅁㄹ 세정 men business casual",
    "shop_url": "https://sejungmall.com/search?keyword=%ED%8A%B8%EB%A0%88%EB%AA%B0%EB%A1%9C",
    "logo_svg": "./assets/logos/svg/sj_tremolo.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 8~25만원대 형성"
  },
  {
    "id": "sj_wmc",
    "name_ko": "더블유엠씨",
    "name_en": "WMC",
    "parent_company": "세정",
    "grade": "C",
    "price_range": "5~15만원",
    "category": "남성복",
    "sub_lines": [
      "Men Casual"
    ],
    "risk_materials": [
      "cotton",
      "polyester"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/sj_wmc.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄷㅂㅇㅇㅆ",
    "search_keywords": "더블유엠씨wmcㄷㅂㅇㅇㅆ세정mencasual 더블유엠씨 wmc ㄷㅂㅇㅇㅆ 세정 men casual",
    "shop_url": "https://sejungmall.com/search?keyword=%EB%8D%94%EB%B8%94%EC%9C%A0%EC%97%A0%EC%94%A8",
    "logo_svg": "./assets/logos/svg/sj_wmc.svg",
    "brand_type": "own",
    "price_detail": "남성복 주력 제품군 5~15만원대 형성"
  },
  {
    "id": "sj_olivialauren",
    "name_ko": "올리비아로렌",
    "name_en": "OLIVIA LAUREN",
    "parent_company": "세정",
    "grade": "B",
    "price_range": "10~35만원",
    "category": "여성복",
    "sub_lines": [
      "Women Elegant"
    ],
    "risk_materials": [
      "wool blend",
      "silk blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/sj_olivialauren.png",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㄹㅂㅇㄹㄹ",
    "search_keywords": "올리비아로렌olivialaurenㅇㄹㅂㅇㄹㄹ세정womenelegant 올리비아로렌 olivia lauren ㅇㄹㅂㅇㄹㄹ 세정 women elegant",
    "shop_url": "https://sejungmall.com/search?keyword=%EC%98%AC%EB%A6%AC%EB%B9%84%EC%95%84%EB%A1%9C%EB%A0%8C",
    "logo_svg": "./assets/logos/svg/sj_olivialauren.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 10~35만원대 형성"
  },
  {
    "id": "sj_anthem",
    "name_ko": "앤섬",
    "name_en": "ANTHEM",
    "parent_company": "세정",
    "grade": "C",
    "price_range": "5~15만원",
    "category": "여성복",
    "sub_lines": [
      "Women Casual"
    ],
    "risk_materials": [
      "cotton blend"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/sj_anthem.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㅅ",
    "search_keywords": "앤섬anthemㅇㅅ세정womencasual 앤섬 anthem ㅇㅅ 세정 women casual",
    "shop_url": "https://sejungmall.com/search?keyword=%EC%95%A4%EC%84%AC",
    "logo_svg": "./assets/logos/svg/sj_anthem.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 5~15만원대 형성"
  },
  {
    "id": "sj_didierdubot",
    "name_ko": "디디에두보",
    "name_en": "DIDIER DUBOT",
    "parent_company": "세정",
    "grade": "B",
    "price_range": "5~30만원",
    "category": "주얼리",
    "sub_lines": [
      "Jewelry",
      "Watches",
      "Silver"
    ],
    "risk_materials": [
      "silver",
      "gold plating"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/sj_didierdubot.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄷㄷㅇㄷㅂ",
    "search_keywords": "디디에두보didierdubotㄷㄷㅇㄷㅂ세정jewelrywatchessilver 디디에두보 didier dubot ㄷㄷㅇㄷㅂ 세정 jewelry watches silver",
    "shop_url": "https://sejungmall.com/search?keyword=%EB%94%94%EB%94%94%EC%97%90%EB%91%90%EB%B3%B4",
    "logo_svg": "./assets/logos/svg/sj_didierdubot.svg",
    "brand_type": "own",
    "price_detail": "주얼리 주력 제품군 5~30만원대 형성"
  },
  {
    "id": "dh_mojosphine",
    "name_ko": "모조에스핀",
    "name_en": "MOJO.S.PHINE",
    "parent_company": "대현",
    "grade": "A",
    "price_range": "20~80만원",
    "category": "여성복",
    "sub_lines": [
      "Women Premium",
      "THE LUX EDITION"
    ],
    "risk_materials": [
      "silk",
      "wool",
      "leather trim"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/svg/dh_mojosphine.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅁㅈㅇㅅㅍ",
    "search_keywords": "모조에스핀mojo.s.phineㅁㅈㅇㅅㅍ대현womenpremiumtheluxedition 모조에스핀 mojo.s.phine ㅁㅈㅇㅅㅍ 대현 women premium the lux edition",
    "shop_url": "https://www.daehyuninside.com/search?keyword=MOJO.S.PHINE",
    "logo_svg": "./assets/logos/svg/dh_mojosphine.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 20~80만원대 형성"
  },
  {
    "id": "dh_dewl",
    "name_ko": "듀엘",
    "name_en": "DEWL",
    "parent_company": "대현",
    "grade": "B",
    "price_range": "15~50만원",
    "category": "여성복",
    "sub_lines": [
      "Women Modern"
    ],
    "risk_materials": [
      "wool blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/dh_dewl.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄷㅇ",
    "search_keywords": "듀엘dewlㄷㅇ대현womenmodern 듀엘 dewl ㄷㅇ 대현 women modern",
    "shop_url": "https://www.daehyuninside.com/search?keyword=DEWL",
    "logo_svg": "./assets/logos/svg/dh_dewl.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "dh_zooc",
    "name_ko": "주크",
    "name_en": "ZOOC",
    "parent_company": "대현",
    "grade": "A",
    "price_range": "20~70만원",
    "category": "여성복",
    "sub_lines": [
      "Women Designer"
    ],
    "risk_materials": [
      "silk",
      "lace"
    ],
    "wash_label": "✅ 프리미엄 세탁 (심지 및 형태 유지 주의)",
    "logo_url": "./assets/logos/dh_zooc.png",
    "logo_fallback": "initial",
    "notes": "1996 런칭",
    "chosung": "ㅈㅋ",
    "search_keywords": "주크zoocㅈㅋ대현womendesigner 주크 zooc ㅈㅋ 대현 women designer",
    "shop_url": "https://www.daehyuninside.com/search?keyword=ZOOC",
    "logo_svg": "./assets/logos/svg/dh_zooc.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 20~70만원대 형성"
  },
  {
    "id": "dh_cccollect",
    "name_ko": "씨씨콜렉트",
    "name_en": "CC COLLECT",
    "parent_company": "대현",
    "grade": "B",
    "price_range": "10~35만원",
    "category": "여성복",
    "sub_lines": [
      "Women Contemporary"
    ],
    "risk_materials": [
      "polyester blend"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/dh_cccollect.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅆㅆㅋㄹㅌ",
    "search_keywords": "씨씨콜렉트cccollectㅆㅆㅋㄹㅌ대현womencontemporary 씨씨콜렉트 cc collect ㅆㅆㅋㄹㅌ 대현 women contemporary",
    "shop_url": "https://www.daehyuninside.com/search?keyword=CC%20COLLECT",
    "logo_svg": "./assets/logos/svg/dh_cccollect.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 10~35만원대 형성"
  },
  {
    "id": "dh_archive2253",
    "name_ko": "아카이브2253",
    "name_en": "ARCHIVE 2253",
    "parent_company": "대현",
    "grade": "B",
    "price_range": "15~50만원",
    "category": "편집숍",
    "sub_lines": [
      "Multi-brand: BARROW, WOC, CHLOE STORA, BLAST-OFF"
    ],
    "risk_materials": [
      "varies"
    ],
    "wash_label": "✅ 정밀 세탁 (중성세제 사용 권장)",
    "logo_url": "./assets/logos/svg/dh_archive2253.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㅇㅋㅇㅂ2253",
    "search_keywords": "아카이브2253archive2253ㅇㅋㅇㅂ2253대현multi-brand:barrow,woc,chloestora,blast-off 아카이브2253 archive 2253 ㅇㅋㅇㅂ2253 대현 multi-brand: barrow, woc, chloe stora, blast-off",
    "shop_url": "https://www.daehyuninside.com/search?keyword=ARCHIVE%202253",
    "logo_svg": "./assets/logos/svg/dh_archive2253.svg",
    "brand_type": "own",
    "price_detail": "편집숍 주력 제품군 15~50만원대 형성"
  },
  {
    "id": "dh_decave",
    "name_ko": "데카브",
    "name_en": "DECAVE",
    "parent_company": "대현",
    "grade": "C",
    "price_range": "5~15만원",
    "category": "여성복",
    "sub_lines": [
      "Women Casual"
    ],
    "risk_materials": [
      "cotton blend"
    ],
    "wash_label": "표준 세탁",
    "logo_url": "./assets/logos/svg/dh_decave.svg",
    "logo_fallback": "initial",
    "notes": "",
    "chosung": "ㄷㅋㅂ",
    "search_keywords": "데카브decaveㄷㅋㅂ대현womencasual 데카브 decave ㄷㅋㅂ 대현 women casual",
    "shop_url": "https://www.daehyuninside.com/search?keyword=DECAVE",
    "logo_svg": "./assets/logos/svg/dh_decave.svg",
    "brand_type": "own",
    "price_detail": "여성복 주력 제품군 5~15만원대 형성"
  }
];
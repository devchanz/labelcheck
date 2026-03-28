import json
import re

raw_data = """
#### 삼성물산 패션부문 (31 brands)
1. LANSMERE | 란스미어 | S | 200~500만원 | 남성복 | sub_lines: ["Bespoke", "MTM", "Premium Ready"] | risk: ["cashmere", "silk", "vicuña"] | wash: "VIP 특수세탁" | logo_fallback: initial | notes: "최고급 남성 수트, 해외 고가 원단 편집숍 겸업"
2. LE BEIGE | 르베이지 | S | 150~400만원 | 여성복 | sub_lines: ["Premium Women's"] | risk: ["cashmere", "silk"] | wash: "VIP 특수세탁" | logo_fallback: initial | notes: "시니어 타겟 고급 여성복"
3. ALAÏA | 알라이아 | S | 200~800만원 | 여성복 | sub_lines: ["RTW", "Knit", "Accessories"] | risk: ["silk", "leather", "knit"] | wash: "VIP 특수세탁" | logo_fallback: initial | notes: "파리 쿠튀르 하우스, 니트·바디컨 전문"
4. LEMAIRE | 르메르 | S | 100~300만원 | 캐주얼 | sub_lines: ["Men", "Women", "Accessories"] | risk: ["wool", "silk"] | wash: "VIP 특수세탁" | clearbit: lemaire.fr | notes: "미니멀 프렌치 컨템포러리"
5. COMME des GARÇONS | 꼼데가르송 | S | 80~500만원 | 캐주얼 | sub_lines: ["PLAY", "Homme", "Homme Plus", "Shirt", "Girl"] | risk: ["wool", "special fabrics"] | wash: "VIP 특수세탁" | clearbit: commedesgarcons.com | notes: "아방가르드 패션의 대명사"
6. ISSEY MIYAKE | 이세이미야케 | S | 80~400만원 | 여성복 | sub_lines: ["Pleats Please", "HOMME PLISSÉ", "BAO BAO", "me ISSEY MIYAKE"] | risk: ["pleats polyester", "special textiles"] | wash: "VIP 특수세탁" | clearbit: isseymiyake.com | notes: "플리츠 소재 변형 주의, 다림질 금지"
7. JACQUEMUS | 자크뮈스 | S | 80~300만원 | 여성복 | sub_lines: ["Women", "Men", "Accessories", "Le Chouchou"] | risk: ["linen", "silk", "leather"] | wash: "VIP 특수세탁" | clearbit: jacquemus.com | notes: "남프랑스 감성 모던 럭셔리"
8. JUUN.J | 준지 | A | 50~200만원 | 남성복 | sub_lines: ["Men", "Women", "Accessories"] | risk: ["wool", "technical fabrics"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "정욱준 디자이너 브랜드"
9. GALAXY | 갤럭시 | A | 50~200만원 | 남성복 | sub_lines: ["Raum", "Classic", "MTM"] | risk: ["wool", "cashmere blend"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "1983 런칭, 한국 대표 남성복"
10. KUHO | 구호 | A | 40~150만원 | 여성복 | sub_lines: ["Main", "Edition"] | risk: ["silk", "wool"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "한국 대표 여성복"
11. kuho plus | 구호플러스 | B | 20~80만원 | 여성복 | sub_lines: ["Women Contemporary"] | risk: ["wool blend"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "밀레니얼 세대 타겟 2019 런칭"
12. BEANPOLE | 빈폴 | B | 15~60만원 | 캐주얼 | sub_lines: ["Men", "Ladies", "Golf", "Kids", "Accessories", "Sport"] | risk: ["cotton", "wool blend"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "한국 대표 캐주얼, 6개 서브 라인"
13. ROGATIS | 로가디스 | B | 20~80만원 | 남성복 | sub_lines: ["Classic", "Modern", "Smart Suit"] | risk: ["wool blend"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "1980 런칭, 스마트 수트 강점"
14. the aperture | 디 애퍼처 | A | 40~150만원 | 여성복 | sub_lines: ["New Classic"] | risk: ["wool", "silk"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "뉴 클래식 컨셉"
15. Label C | 라벨씨 | B | 20~70만원 | 여성복 | sub_lines: ["Women"] | risk: ["blend"] | wash: "정밀 세탁" | logo_fallback: initial
16. BEAKER | 비이커 | B | 30~150만원 | 편집숍 | sub_lines: ["Multi-brand Contemporary"] | risk: ["varies"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "컨템포러리 편집숍"
17. 10 CORSO COMO | 10 꼬르소 꼬모 | A | 50~300만원 | 편집숍 | sub_lines: ["Multi-brand Concept Store", "Café"] | risk: ["varies"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "밀라노 본점, 청담동 위치"
18. rag & bone | 랙앤본 | A | 30~100만원 | 캐주얼 | sub_lines: ["Men", "Women", "Denim"] | risk: ["denim", "leather"] | wash: "프리미엄 세탁" | clearbit: rag-bone.com
19. Studio Nicholson | 스튜디오니콜슨 | A | 40~120만원 | 캐주얼 | sub_lines: ["Women", "Men"] | risk: ["wool", "cotton"] | wash: "프리미엄 세탁" | logo_fallback: initial
20. SUIT SUPPLY | 수트서플라이 | B | 30~100만원 | 남성복 | sub_lines: ["Suits", "Jackets", "Shirts", "Shoes"] | risk: ["wool"] | wash: "정밀 세탁" | clearbit: suitsupply.com
21. SLOWEAR | 슬로웨어 | A | 30~100만원 | 남성복 | sub_lines: ["Incotex", "Zanone", "Montedoro", "Glanshirt"] | risk: ["cashmere blend", "fine cotton"] | wash: "프리미엄 세탁" | logo_fallback: initial
22. ASPESI | 아스페시 | A | 30~100만원 | 캐주얼 | sub_lines: ["Men", "Women", "Outerwear"] | risk: ["nylon", "cotton"] | wash: "프리미엄 세탁" | logo_fallback: initial
23. PLAN C | 플랜씨 | A | 50~150만원 | 여성복 | sub_lines: ["Women RTW"] | risk: ["silk", "wool"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "마르니 창립자 딸 캐롤리나 카스틸리오니"
24. Alice + Olivia | 앨리스앤올리비아 | A | 30~100만원 | 여성복 | sub_lines: ["Dresses", "Tops", "Outerwear"] | risk: ["silk", "sequins"] | wash: "프리미엄 세탁" | clearbit: aliceandolivia.com
25. AMI | 아미 | A | 30~120만원 | 캐주얼 | sub_lines: ["Men", "Women", "Accessories", "AMI de Coeur"] | risk: ["wool", "cashmere blend"] | wash: "프리미엄 세탁" | clearbit: ami-paris.com
26. Maison Kitsuné | 메종키츠네 | A | 20~80만원 | 캐주얼 | sub_lines: ["Men", "Women", "Café Kitsuné"] | risk: ["cotton", "wool"] | wash: "프리미엄 세탁" | clearbit: maisonkitsune.com
27. Theory | 띠어리 | A | 20~80만원 | 캐주얼 | sub_lines: ["Men", "Women"] | risk: ["wool blend", "stretch"] | wash: "프리미엄 세탁" | clearbit: theory.com
28. GANNI | 가니 | A | 20~80만원 | 여성복 | sub_lines: ["Women", "Accessories", "Denim"] | risk: ["organic cotton", "recycled"] | wash: "프리미엄 세탁" | clearbit: ganni.com
29. 8seconds | 에잇세컨즈 | D | 2~8만원 | SPA | sub_lines: ["Men", "Women", "Kids"] | risk: ["cotton", "polyester"] | wash: "일반 세탁" | logo_fallback: initial | notes: "삼성물산 SPA 브랜드"
30. RAPIDO | 라피도 | C | 5~20만원 | 스포츠 | sub_lines: ["Sports"] | risk: ["polyester", "nylon"] | wash: "표준 세탁" | logo_fallback: initial | notes: "현재 중국 시장 중심"
31. HEARTIST | 하티스트 | C | 5~15만원 | 캐주얼 | sub_lines: ["Inclusive Fashion"] | risk: ["cotton"] | wash: "표준 세탁" | logo_fallback: initial | notes: "장애인 전용 패션 브랜드"
#### 한섬 (29 brands)
32. TIME | 타임 | S | 80~300만원 | 여성복 | sub_lines: ["TIME", "Edition", "Opera"] | risk: ["cashmere", "silk", "premium wool"] | wash: "VIP 특수세탁" | logo_fallback: initial | notes: "Futuristic Modernity, 26년 부동 마니아층"
33. MINE | 마인 | S | 80~250만원 | 여성복 | sub_lines: ["Main", "Code MINE", "FACET"] | risk: ["silk", "lace", "cashmere"] | wash: "VIP 특수세탁" | logo_fallback: initial | notes: "1988 런칭, 국내 최초 캐릭터 브랜드"
34. the CASHMERE | 더캐시미어 | S | 50~200만원 | 캐주얼 | sub_lines: ["Cashmere Essentials", "Home", "Travel"] | risk: ["cashmere 70%+", "Italian yarn"] | wash: "VIP 특수세탁" | logo_fallback: initial | notes: "이태리/스코틀랜드 캐시미어 원사 70% 이상"
35. LANVIN | 랑방 | S | 100~500만원 | 여성복 | sub_lines: ["Paris RTW", "Accessories", "Homme"] | risk: ["silk", "lace", "embroidery"] | wash: "VIP 특수세탁" | clearbit: lanvin.com | notes: "1889 창립, 프렌치 꾸띄르"
36. LANVIN COLLECTION | 랑방컬렉션 | A | 40~150만원 | 여성복 | sub_lines: ["Women RTW (License)"] | risk: ["silk blend", "wool"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "한섬 전개 라이선스 브랜드"
37. BALLY | 발리 | S | 80~300만원 | 액세서리 | sub_lines: ["Leather Goods", "RTW", "Shoes"] | risk: ["premium leather", "suede"] | wash: "VIP 특수세탁" | clearbit: bally.com | notes: "1851 스위스, 최고급 가죽"
38. CANALI | 까날리 | S | 100~400만원 | 남성복 | sub_lines: ["Su Misura", "1934", "Exclusive", "Kei"] | risk: ["cashmere", "silk", "super wool"] | wash: "VIP 특수세탁" | clearbit: canali.com | notes: "100% Made in Italy, 전 세계 100개 부티크"
39. ROCHAS | 로샤스 | A | 50~200만원 | 여성복 | sub_lines: ["RTW", "Accessories"] | risk: ["silk", "lace"] | wash: "프리미엄 세탁" | clearbit: rochas.com | notes: "1925 파리, 글래머러스 & 실용적"
40. 3.1 Phillip Lim | 필립림 | A | 40~150만원 | 캐주얼 | sub_lines: ["Women RTW", "Men", "Bags"] | risk: ["leather", "silk"] | wash: "프리미엄 세탁" | clearbit: 31philliplim.com | notes: "미니멀·클래식·모던 경계"
41. CALVIN KLEIN | 캘빈클라인 | A | 20~80만원 | 캐주얼 | sub_lines: ["CK", "Jeans", "Underwear", "Sport", "Home"] | risk: ["denim", "cotton blend"] | wash: "프리미엄 세탁" | clearbit: calvinklein.com
42. DKNY | 디케이엔와이 | A | 20~60만원 | 캐주얼 | sub_lines: ["Women", "Men", "Active", "Bags"] | risk: ["wool blend", "nylon"] | wash: "프리미엄 세탁" | clearbit: dkny.com | notes: "세계 25개국 240개 스토어"
43. CLUB MONACO | 클럽모나코 | A | 15~50만원 | 캐주얼 | sub_lines: ["Men", "Women"] | risk: ["cashmere blend", "silk blend"] | wash: "프리미엄 세탁" | clearbit: clubmonaco.com | notes: "1985 뉴욕 컨템포러리"
44. TOMMY HILFIGER | 타미힐피거 | A | 15~50만원 | 캐주얼 | sub_lines: ["Men", "Women", "Kids", "Denim", "Sport"] | risk: ["cotton", "denim"] | wash: "프리미엄 세탁" | clearbit: tommy.com | notes: "65개국 900개 스토어"
45. TOMMY JEANS | 타미진스 | C | 8~25만원 | 캐주얼 | sub_lines: ["Denim", "Men", "Women"] | risk: ["denim", "cotton"] | wash: "표준 세탁" | clearbit: tommy.com
46. AMERICAN EAGLE | 아메리칸이글 | C | 5~15만원 | 캐주얼 | sub_lines: ["Men", "Women", "Aerie"] | risk: ["denim", "cotton"] | wash: "표준 세탁" | clearbit: ae.com | notes: "17개국 100개+ 스토어"
47. SYSTEM | 시스템 | B | 25~80만원 | 여성복 | sub_lines: ["Women", "Atelier"] | risk: ["wool blend", "technical fabrics"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "Mix Match Layer 컨셉"
48. SYSTEM HOMME | 시스템옴므 | B | 25~80만원 | 남성복 | sub_lines: ["Men Slim", "Suits", "Casual"] | risk: ["wool blend"] | wash: "정밀 세탁" | logo_fallback: initial
49. SJSJ | 에스제이에스제이 | B | 20~60만원 | 여성복 | sub_lines: ["Women Artistic Casual"] | risk: ["cotton blend"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "1997 런칭, 아트적 감성"
50. SJYP | 에스제이와이피 | B | 15~40만원 | 캐주얼 | sub_lines: ["Denim", "Contemporary"] | risk: ["denim"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "뉴 컨템포러리 데님 레이블"
51. DÉCKE | 데케 | A | 30~100만원 | 액세서리 | sub_lines: ["Handbags", "Jewelry"] | risk: ["premium leather"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "Alternative Luxury"
52. LÄTT BY T | 래트바이티 | B | 20~60만원 | 여성복 | sub_lines: ["Women Practical Luxe"] | risk: ["wool blend"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "2016 런칭"
53. OBZÉÉ | 오브제 | A | 40~120만원 | 여성복 | sub_lines: ["Women Luxury", "China"] | risk: ["silk", "wool"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "1993 런칭, 중국 진출 성공"
54. O'2nd | 오즈세컨 | B | 15~50만원 | 캐주얼 | sub_lines: ["Women Casual", "Artist Collab"] | risk: ["cotton blend"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "Pop Boutique 컨셉, 중국 진출"
55. 2nd floor | 세컨플로어 | C | 8~25만원 | 캐주얼 | sub_lines: ["Women Contemporary"] | risk: ["cotton", "blend"] | wash: "표준 세탁" | logo_fallback: initial
56. rouge&lounge | 루즈앤라운지 | B | 15~40만원 | 액세서리 | sub_lines: ["Bags", "Accessories"] | risk: ["leather", "hardware"] | wash: "정밀 세탁" | logo_fallback: initial
57. TIME HOMME | 타임옴므 | A | 40~150만원 | 남성복 | sub_lines: ["Classic Formal", "Modern Casual", "Cashmere"] | risk: ["cashmere blend", "premium wool"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "2000 런칭, Soft Luxury 표방"
58. MUE | 뮤 | A | 50~200만원 | 편집숍 | sub_lines: ["Gallery-type Multi-brand"] | risk: ["varies by brand"] | wash: "프리미엄 세탁" | logo_fallback: initial
59. TOM GREYHOUND | 톰그레이하운드 | B | 20~80만원 | 편집숍 | sub_lines: ["Project Multi-brand", "PB"] | risk: ["varies"] | wash: "정밀 세탁" | logo_fallback: initial
60. FOURM | 포름 | B | 30~100만원 | 편집숍 | sub_lines: ["1/4 Studio", "1/4 Atelier", "1/4 Men's Lounge", "1/4 The Store"] | risk: ["varies"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "현대백화점 전용 편집숍"
#### LF (20 brands)
61. MAESTRO | 마에스트로 | A | 40~150만원 | 남성복 | sub_lines: ["Suit", "Casual", "MTM"] | risk: ["wool", "cashmere blend"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "혁신적 패턴의 신사복"
62. DAKS | 닥스 | A | 30~120만원 | 캐주얼 | sub_lines: ["London", "Golf", "Kids", "Accessories"] | risk: ["wool", "cashmere blend"] | wash: "프리미엄 세탁" | clearbit: dfrgroup.com | notes: "브리티시 정통 트래디셔널, 1894"
63. HAZZYS | 헤지스 | B | 15~50만원 | 캐주얼 | sub_lines: ["Men", "Ladies", "Golf", "Kids", "Accessories"] | risk: ["cotton", "wool blend"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "모던 트래디셔널 캐주얼"
64. JILLSTUART NEW YORK | 질스튜어트뉴욕 | B | 15~50만원 | 여성복 | sub_lines: ["Women", "Accessories", "Sport"] | risk: ["silk blend", "lace"] | wash: "정밀 세탁" | logo_fallback: initial
65. A.T.CORNER | 에이티코너 | B | 20~60만원 | 여성복 | sub_lines: ["Women Contemporary"] | risk: ["wool blend"] | wash: "정밀 세탁" | logo_fallback: initial
66. VANESSA BRUNO | 바네사브루노 | A | 30~100만원 | 여성복 | sub_lines: ["Main", "athe"] | risk: ["linen", "silk", "cotton"] | wash: "프리미엄 세탁" | clearbit: vanessabruno.com
67. athe VANESSA BRUNO | 아떼바네사브루노 | B | 15~40만원 | 여성복 | sub_lines: ["Young Contemporary"] | risk: ["cotton blend"] | wash: "정밀 세탁" | logo_fallback: initial
68. Isabel Marant | 이자벨마랑 | S | 50~250만원 | 여성복 | sub_lines: ["Main", "Étoile"] | risk: ["silk", "leather", "suede"] | wash: "VIP 특수세탁" | clearbit: isabelmarant.com
69. Max Mara | 막스마라 | S | 80~400만원 | 여성복 | sub_lines: ["Main", "Weekend", "Sportmax", "S Max Mara"] | risk: ["cashmere", "camel hair", "virgin wool"] | wash: "VIP 특수세탁" | clearbit: maxmara.com | notes: "101801 아이콘 코트"
70. JOSEPH | 조셉 | A | 30~100만원 | 여성복 | sub_lines: ["Women RTW", "Knitwear"] | risk: ["cashmere", "merino"] | wash: "프리미엄 세탁" | clearbit: joseph-fashion.com
71. VINCE | 빈스 | A | 20~80만원 | 캐주얼 | sub_lines: ["Women", "Men"] | risk: ["cashmere", "silk", "leather"] | wash: "프리미엄 세탁" | clearbit: vince.com
72. LEONARD | 레오나드 | A | 30~120만원 | 여성복 | sub_lines: ["Paris", "Sport"] | risk: ["silk jersey", "print"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "실크 저지 프린트 전문"
73. ALLEGRI | 알레그리 | A | 30~100만원 | 남성복 | sub_lines: ["Outerwear", "Technical"] | risk: ["technical fabrics", "cashmere blend"] | wash: "프리미엄 세탁" | logo_fallback: initial
74. Barbara Bui | 바바라뷔 | A | 30~100만원 | 여성복 | sub_lines: ["RTW", "Accessories", "Leather"] | risk: ["leather", "silk"] | wash: "프리미엄 세탁" | logo_fallback: initial
75. DUNST | 던스트 | B | 10~40만원 | 캐주얼 | sub_lines: ["Genderless Contemporary"] | risk: ["denim", "cotton"] | wash: "정밀 세탁" | logo_fallback: initial
76. REEBOK | 리복 | B | 8~25만원 | 스포츠 | sub_lines: ["Classic", "Training", "Running"] | risk: ["polyester", "mesh"] | wash: "정밀 세탁" | clearbit: reebok.com
77. TNGT | 티엔지티 | C | 10~30만원 | 남성복 | sub_lines: ["Men Casual Suit"] | risk: ["polyester blend"] | wash: "표준 세탁" | logo_fallback: initial
78. IL CORSO | 일코르소 | C | 8~20만원 | 잡화 | sub_lines: ["Lifestyle Shoes"] | risk: ["synthetic leather"] | wash: "표준 세탁" | logo_fallback: initial
79. RAUM | 라움 | B | 20~60만원 | 여성복 | sub_lines: ["Women Premium Contemporary"] | risk: ["silk blend", "wool"] | wash: "정밀 세탁" | logo_fallback: initial
80. BARBOUR | 바버 | B | 20~60만원 | 캐주얼 | sub_lines: ["British Outerwear", "Wax Jacket", "Heritage"] | risk: ["waxed cotton", "wool"] | wash: "정밀 세탁" | clearbit: barbour.com | notes: "왁스 코팅 전문, 별도 왁싱 서비스 필요"
#### 신세계인터내셔날 (25 brands)
81. GIORGIO ARMANI | 조르지오아르마니 | S | 150~800만원 | 남성복 | sub_lines: ["Privé", "RTW Men", "RTW Women", "Casa"] | risk: ["silk", "cashmere", "premium wool"] | wash: "VIP 특수세탁" | clearbit: armani.com
82. EMPORIO ARMANI | 엠포리오아르마니 | A | 30~120만원 | 캐주얼 | sub_lines: ["EA7", "Underwear", "Junior", "Watches"] | risk: ["wool blend", "cotton"] | wash: "프리미엄 세탁" | clearbit: armani.com
83. ARMANI EXCHANGE | 아르마니익스체인지 | B | 10~40만원 | 캐주얼 | sub_lines: ["Casual", "Denim", "Accessories"] | risk: ["cotton", "polyester"] | wash: "정밀 세탁" | clearbit: armaniexchange.com
84. BRUNELLO CUCINELLI | 브루넬로쿠치넬리 | S | 200~1000만원 | 캐주얼 | sub_lines: ["Cashmere", "Solomeo", "Men", "Women"] | risk: ["cashmere", "silk", "vicuña"] | wash: "VIP 특수세탁" | clearbit: brunellocucinelli.com | notes: "캐시미어의 제왕, 리스크 TOP 1"
85. CHROME HEARTS | 크롬하츠 | S | 100~2000만원 | 액세서리 | sub_lines: ["Jewelry", "Leather", "Eyewear", "Home"] | risk: ["silver", "exotic leather", "hardware"] | wash: "VIP 특수세탁" | logo_fallback: initial | notes: "실버 주얼리·가죽 공방"
86. RICK OWENS | 릭오웬스 | S | 80~500만원 | 캐주얼 | sub_lines: ["Main", "DRKSHDW", "Lilies", "Furniture"] | risk: ["leather", "cashmere", "silk"] | wash: "VIP 특수세탁" | clearbit: rickowens.eu
87. PAUL SMITH | 폴스미스 | A | 30~120만원 | 캐주얼 | sub_lines: ["Main", "PS Paul Smith", "Accessories"] | risk: ["wool", "silk lining"] | wash: "프리미엄 세탁" | clearbit: paulsmith.com
88. HERNO | 에르노 | S | 80~300만원 | 캐주얼 | sub_lines: ["Laminar", "Globe", "Resort", "In-Tech"] | risk: ["cashmere", "silk", "Gore-Tex"] | wash: "VIP 특수세탁" | clearbit: herno.com | notes: "기능성 럭셔리 아우터"
89. J.LINDEBERG | 제이린드버그 | A | 20~60만원 | 골프 | sub_lines: ["Golf", "Fashion", "Ski"] | risk: ["technical fabrics"] | wash: "프리미엄 세탁" | clearbit: jlindeberg.com
90. AKRIS | 아크리스 | S | 100~500만원 | 여성복 | sub_lines: ["Main", "Punto"] | risk: ["silk", "double-face cashmere", "horsehair"] | wash: "VIP 특수세탁" | clearbit: akris.com | notes: "스위스 쿠튀르, 더블페이스 기법"
91. Courrèges | 쿠레쥬 | A | 30~100만원 | 여성복 | sub_lines: ["RTW", "Accessories"] | risk: ["vinyl", "patent leather"] | wash: "프리미엄 세탁" | clearbit: courreges.com
92. ERDEM | 에르뎀 | A | 50~200만원 | 여성복 | sub_lines: ["RTW", "Bridal"] | risk: ["lace", "silk", "embroidery"] | wash: "프리미엄 세탁" | logo_fallback: initial
93. ENFANTS RICHES DÉPRIMÉS | 앙팡리쉬데프리메 | S | 80~500만원 | 캐주얼 | sub_lines: ["Streetwear-Luxury", "Denim", "Leather"] | risk: ["leather", "hand-distressed"] | wash: "VIP 특수세탁" | logo_fallback: initial
94. STUDIO TOMBOY | 스튜디오톰보이 | B | 10~40만원 | 여성복 | sub_lines: ["Women", "Sports", "Michell Wool"] | risk: ["wool blend"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "매출 1000억+ 자체 여성복"
95. VOV | 보브 | B | 10~35만원 | 여성복 | sub_lines: ["Women Elegant"] | risk: ["polyester blend"] | wash: "정밀 세탁" | logo_fallback: initial
96. G-CUT | 지컷 | B | 10~35만원 | 여성복 | sub_lines: ["Women Contemporary"] | risk: ["blend"] | wash: "정밀 세탁" | logo_fallback: initial
97. DELLA LANA | 델라라나 | B | 15~50만원 | 여성복 | sub_lines: ["Women Premium Wool"] | risk: ["wool", "cashmere blend"] | wash: "정밀 세탁" | logo_fallback: initial
98. ILAIL | 일라일 | B | 10~35만원 | 여성복 | sub_lines: ["Women"] | risk: ["blend"] | wash: "정밀 세탁" | logo_fallback: initial
99. ST. JOHN | 센존 | A | 40~150만원 | 여성복 | sub_lines: ["Knit RTW", "Blue Label"] | risk: ["silk knit", "wool knit"] | wash: "프리미엄 세탁" | clearbit: stjohnknits.com
100. AQUASCUTUM | 아쿠아스큐텀 | A | 30~100만원 | 캐주얼 | sub_lines: ["British Heritage", "Trench", "Club Check"] | risk: ["wool", "gabardine"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "1851 런던, 워터프루프 원단 발명"
101. JONES NEW YORK | 존스뉴욕 | B | 10~30만원 | 여성복 | sub_lines: ["Women Career"] | risk: ["polyester blend"] | wash: "정밀 세탁" | logo_fallback: initial
102. JUICY COUTURE | 쥬시꾸뛰르 | C | 8~25만원 | 캐주얼 | sub_lines: ["Casual Sportswear", "Velour"] | risk: ["velour", "cotton"] | wash: "표준 세탁" | clearbit: juicycouture.com
103. NAUTICA | 노티카 | C | 8~25만원 | 캐주얼 | sub_lines: ["Men Casual", "Sport"] | risk: ["cotton", "nylon"] | wash: "표준 세탁" | clearbit: nautica.com
104. HARLEY-DAVIDSON COLLECTIONS | 할리데이비슨컬렉션스 | C | 8~20만원 | 캐주얼 | sub_lines: ["Licensed Lifestyle"] | risk: ["leather look", "cotton"] | wash: "표준 세탁" | clearbit: harley-davidson.com
105. EDITED | 에디티드 | C | 5~15만원 | 캐주얼 | sub_lines: ["Online Contemporary"] | risk: ["polyester", "cotton"] | wash: "표준 세탁" | logo_fallback: initial
#### 코오롱FnC (18 brands)
106. CAMBRIDGE MEMBERS | 캠브리지멤버스 | A | 40~200만원 | 남성복 | sub_lines: ["S-BRITAIN", "Bespoke", "Loro Piana Line", "Premium"] | risk: ["cashmere", "loro piana wool", "silk"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "프리미엄 라인은 S등급 적용"
107. KOLON SPORT | 코오롱스포츠 | B | 15~50만원 | 스포츠 | sub_lines: ["Outdoor", "Sustainable", "Trekking"] | risk: ["Gore-Tex", "down", "technical"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "1973 런칭, 한국 대표 아웃도어"
108. SERIES | 시리즈 | B | 15~50만원 | 여성복 | sub_lines: ["Women Contemporary"] | risk: ["wool blend"] | wash: "정밀 세탁" | logo_fallback: initial
109. RE;CODE | 래코드 | B | 15~50만원 | 캐주얼 | sub_lines: ["Upcycling Fashion"] | risk: ["mixed recycled"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "업사이클링 전문"
110. CUSTOMELLOW | 커스텀멜로우 | B | 10~40만원 | 남성복 | sub_lines: ["Men Casual", "Smart"] | risk: ["cotton blend"] | wash: "정밀 세탁" | logo_fallback: initial
111. HENRY COTTON'S | 헨리코튼 | B | 10~40만원 | 캐주얼 | sub_lines: ["Italian Casual", "Golf"] | risk: ["cotton", "linen"] | wash: "정밀 세탁" | logo_fallback: initial
112. LUCKY CHOUETTE | 럭키슈에뜨 | A | 20~80만원 | 여성복 | sub_lines: ["Women Designer", "Accessories"] | risk: ["silk", "wool", "sequins"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "디자이너 김재현, 2005 런칭"
113. COURONNE | 쿠론 | A | 20~60만원 | 액세서리 | sub_lines: ["Leather Goods", "RTW", "Accessories"] | risk: ["premium leather"] | wash: "프리미엄 세탁" | logo_fallback: initial
114. SUECOMMA BONNIE | 슈콤마보니 | B | 15~40만원 | 잡화 | sub_lines: ["Women Shoes", "Bags"] | risk: ["leather", "suede"] | wash: "정밀 세탁" | logo_fallback: initial
115. G/FORE | 지포어 | A | 20~50만원 | 골프 | sub_lines: ["Golf Premium", "Shoes", "Gloves"] | risk: ["leather", "technical"] | wash: "프리미엄 세탁" | clearbit: gfore.com
116. WAAC | 왁 | C | 10~25만원 | 골프 | sub_lines: ["Golf Casual"] | risk: ["polyester", "stretch"] | wash: "표준 세탁" | logo_fallback: initial
117. ELORD | 엘로드 | C | 10~25만원 | 여성복 | sub_lines: ["Women Casual"] | risk: ["blend"] | wash: "표준 세탁" | logo_fallback: initial
118. Marc Jacobs | 마크제이콥스 | A | 30~150만원 | 캐주얼 | sub_lines: ["RTW", "The Tote Bag", "Snapshot", "Accessories"] | risk: ["leather", "silk"] | wash: "프리미엄 세탁" | clearbit: marcjacobs.com
119. Neil Barrett | 닐바렛 | A | 30~100만원 | 남성복 | sub_lines: ["Men Modern", "Sneakers"] | risk: ["leather", "wool"] | wash: "프리미엄 세탁" | logo_fallback: initial
120. IRO | 이로 | A | 20~60만원 | 캐주얼 | sub_lines: ["French Contemporary", "Women", "Men"] | risk: ["leather", "linen"] | wash: "프리미엄 세탁" | clearbit: iroparis.com
121. COMMON GROUND | 커먼그라운드 | B | 15~50만원 | 편집숍 | sub_lines: ["Multi-brand"] | risk: ["varies"] | wash: "정밀 세탁" | logo_fallback: initial
122. GOLDEN BEAR | 골든베어 | B | 20~50만원 | 캐주얼 | sub_lines: ["Varsity Jackets", "Leather Jackets"] | risk: ["leather", "wool"] | wash: "정밀 세탁" | logo_fallback: initial
123. HONMA CLUB | 혼마클럽 | B | 15~40만원 | 골프 | sub_lines: ["Golf Apparel", "Equipment"] | risk: ["technical fabrics"] | wash: "정밀 세탁" | logo_fallback: initial
#### F&F (7 brands)
124. MLB | 엠엘비 | C | 5~15만원 | 캐주얼 | sub_lines: ["Street", "Monogram", "Varsity"] | risk: ["cotton", "polyester"] | wash: "표준 세탁" | logo_fallback: initial
125. MLB KIDS | 엠엘비키즈 | D | 3~10만원 | 캐주얼 | sub_lines: ["Kids"] | risk: ["cotton"] | wash: "일반 세탁" | logo_fallback: initial
126. DISCOVERY EXPEDITION | 디스커버리익스페디션 | B | 10~40만원 | 스포츠 | sub_lines: ["Outdoor", "Lifestyle", "Kids"] | risk: ["down", "technical"] | wash: "정밀 세탁" | logo_fallback: initial
127. DUVETICA | 듀베티카 | S | 80~250만원 | 캐주얼 | sub_lines: ["Premium Down", "Lightweight", "Fur Trim"] | risk: ["premium down", "fur", "technical nylon"] | wash: "VIP 특수세탁" | clearbit: duvetica.com | notes: "2018 F&F 인수, 프리미엄 다운 전문"
128. STRETCH ANGELS | 스트레치엔젤스 | C | 3~10만원 | 액세서리 | sub_lines: ["Bags", "Accessories"] | risk: ["synthetic"] | wash: "표준 세탁" | logo_fallback: initial
129. SUPRA | 수프라 | C | 5~15만원 | 잡화 | sub_lines: ["Footwear", "Streetwear"] | risk: ["synthetic", "canvas"] | wash: "표준 세탁" | clearbit: suprafootwear.com
130. SERGIO TACCHINI | 세르지오타키니 | B | 10~30만원 | 스포츠 | sub_lines: ["Tennis", "Lifestyle Sport", "Heritage"] | risk: ["polyester", "cotton blend"] | wash: "정밀 세탁" | clearbit: sergiotacchini.com
#### 이랜드 (10 brands)
131. NEW BALANCE | 뉴발란스 | B | 8~30만원 | 스포츠 | sub_lines: ["990", "574", "2002R", "Fresh Foam", "Lifestyle"] | risk: ["suede", "mesh", "leather"] | wash: "정밀 세탁" | clearbit: newbalance.com
132. NEW BALANCE KIDS | 뉴발란스키즈 | C | 5~15만원 | 스포츠 | sub_lines: ["Kids"] | risk: ["mesh", "synthetic"] | wash: "표준 세탁" | clearbit: newbalance.com
133. SPAO | 스파오 | D | 1~5만원 | SPA | sub_lines: ["Men", "Women", "Collab"] | risk: ["cotton", "polyester"] | wash: "일반 세탁" | logo_fallback: initial
134. WHO.A.U | 후아유 | D | 2~5만원 | 캐주얼 | sub_lines: ["American Casual"] | risk: ["denim", "cotton"] | wash: "일반 세탁" | logo_fallback: initial
135. MIXXO | 미쏘 | D | 2~5만원 | SPA | sub_lines: ["Women SPA"] | risk: ["polyester", "cotton"] | wash: "일반 세탁" | logo_fallback: initial
136. ROEM | 로엠 | D | 2~5만원 | 여성복 | sub_lines: ["Women Romantic"] | risk: ["lace", "cotton blend"] | wash: "일반 세탁" | logo_fallback: initial
137. EnC | 이엔씨 | C | 5~15만원 | 여성복 | sub_lines: ["Women Career"] | risk: ["polyester blend"] | wash: "표준 세탁" | logo_fallback: initial
138. CLOVIS | 클라비스 | C | 5~12만원 | 여성복 | sub_lines: ["Women Elegant Casual"] | risk: ["polyester blend"] | wash: "표준 세탁" | logo_fallback: initial
139. EBLIN | 에블린 | D | 2~5만원 | 잡화 | sub_lines: ["Lingerie", "Loungewear"] | risk: ["lace", "silk blend"] | wash: "일반 세탁" | logo_fallback: initial
140. FOLDER/SHUPEN | 폴더/슈펜 | D | 2~8만원 | 잡화 | sub_lines: ["Footwear", "Budget Shoes"] | risk: ["synthetic"] | wash: "일반 세탁" | logo_fallback: initial
#### 세정 (9 brands)
141. WELLMADE | 웰메이드 | C | 5~20만원 | 캐주얼 | sub_lines: ["Lifestyle Retail Store"] | risk: ["cotton blend"] | wash: "표준 세탁" | logo_fallback: initial | notes: "편집 소매점, 1974 창립"
142. INDIAN | 인디안 | B | 15~50만원 | 남성복 | sub_lines: ["Classic Suit", "Casual", "Leaders"] | risk: ["wool", "polyester blend"] | wash: "정밀 세탁" | logo_fallback: initial | notes: "단일 브랜드 국내 최대 판매량"
143. BRUNO BAFFI | 브루노바피 | A | 30~100만원 | 남성복 | sub_lines: ["Italian Classic Suit", "Casual"] | risk: ["wool", "cashmere blend", "silk lining"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "이탈리안 정통 클래식 슈트, 2013 런칭"
144. THE REABLE | 더레이블 | B | 10~30만원 | 남성복 | sub_lines: ["Men Modern Casual"] | risk: ["cotton blend"] | wash: "정밀 세탁" | logo_fallback: initial
145. TREMOLO | 트레몰로 | C | 8~25만원 | 남성복 | sub_lines: ["Men Business Casual"] | risk: ["polyester blend"] | wash: "표준 세탁" | logo_fallback: initial
146. WMC | 더블유엠씨 | C | 5~15만원 | 남성복 | sub_lines: ["Men Casual"] | risk: ["cotton", "polyester"] | wash: "표준 세탁" | logo_fallback: initial
147. OLIVIA LAUREN | 올리비아로렌 | B | 10~35만원 | 여성복 | sub_lines: ["Women Elegant"] | risk: ["wool blend", "silk blend"] | wash: "정밀 세탁" | logo_fallback: initial
148. ANTHEM | 앤섬 | C | 5~15만원 | 여성복 | sub_lines: ["Women Casual"] | risk: ["cotton blend"] | wash: "표준 세탁" | logo_fallback: initial
149. DIDIER DUBOT | 디디에두보 | B | 5~30만원 | 주얼리 | sub_lines: ["Jewelry", "Watches", "Silver"] | risk: ["silver", "gold plating"] | wash: "정밀 세탁" | logo_fallback: initial
#### 대현 (6 brands)
150. MOJO.S.PHINE | 모조에스핀 | A | 20~80만원 | 여성복 | sub_lines: ["Women Premium", "THE LUX EDITION"] | risk: ["silk", "wool", "leather trim"] | wash: "프리미엄 세탁" | logo_fallback: initial
151. DEWL | 듀엘 | B | 15~50만원 | 여성복 | sub_lines: ["Women Modern"] | risk: ["wool blend"] | wash: "정밀 세탁" | logo_fallback: initial
152. ZOOC | 주크 | A | 20~70만원 | 여성복 | sub_lines: ["Women Designer"] | risk: ["silk", "lace"] | wash: "프리미엄 세탁" | logo_fallback: initial | notes: "1996 런칭"
153. CC COLLECT | 씨씨콜렉트 | B | 10~35만원 | 여성복 | sub_lines: ["Women Contemporary"] | risk: ["polyester blend"] | wash: "정밀 세탁" | logo_fallback: initial
154. ARCHIVE 2253 | 아카이브2253 | B | 15~50만원 | 편집숍 | sub_lines: ["Multi-brand: BARROW, WOC, CHLOE STORA, BLAST-OFF"] | risk: ["varies"] | wash: "정밀 세탁" | logo_fallback: initial
155. DECAVE | 데카브 | C | 5~15만원 | 여성복 | sub_lines: ["Women Casual"] | risk: ["cotton blend"] | wash: "표준 세탁" | logo_fallback: initial
"""

CHOSUNG_LIST = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ']

def extract_chosung(text):
    result = []
    for char in text:
        code = ord(char)
        if 0xAC00 <= code <= 0xD7A3:
            chosung_index = ((code - 0xAC00) // 28) // 21
            result.append(CHOSUNG_LIST[chosung_index])
        else:
            result.append(char)
    return "".join(result).replace(" ", "").lower()

brands = []
current_parent = ""

lines = raw_data.strip().split('\n')
for line in lines:
    line = line.strip()
    if not line: continue
    
    if line.startswith('#### '):
        current_parent = line.replace('#### ', '').split(' (')[0].strip()
        continue
    
    if not re.match(r'^\d+\.\s', line):
        continue
        
    line = re.sub(r'^\d+\.\s', '', line)
    parts = [p.strip() for p in line.split(' | ')]
    
    if len(parts) < 8:
        continue
        
    name_en = parts[0]
    name_ko = parts[1]
    grade = parts[2]
    price_range = parts[3]
    category = parts[4]
    
    sub_lines_str = parts[5].replace('sub_lines: ', '')
    sub_lines = json.loads(sub_lines_str) if '[' in sub_lines_str else []
    
    risk_str = parts[6].replace('risk: ', '')
    risk_materials = json.loads(risk_str) if '[' in risk_str else []
    
    wash_label = parts[7].replace('wash: ', '').strip('"')
    
    logo_fallback = "initial"
    logo_url = ""
    notes = ""
    
    # Process dynamic parts
    for p in parts[8:]:
        if p.startswith('logo_fallback:'):
            logo_fallback = p.replace('logo_fallback:', '').strip()
        elif p.startswith('clearbit:'):
            logo_fallback = "clearbit"
            domain = p.replace('clearbit:', '').strip()
            logo_url = f"https://logo.clearbit.com/{domain}?size=120"
        elif p.startswith('notes:'):
            notes = p.replace('notes:', '').strip().strip('"')

    company_prefix = {
        '삼성물산 패션부문': 'ss',
        '한섬': 'hs',
        'LF': 'lf',
        '신세계인터내셔날': 'si',
        '코오롱FnC': 'kr',
        'F&F': 'fnf',
        '이랜드': 'el',
        '세정': 'sj',
        '대현': 'dh'
    }.get(current_parent, 'etc')
    
    b_id = f"{company_prefix}_{name_en.lower().replace(' ', '').replace('.', '').replace('&', '').replace('+', '')}"
    
    if not logo_url:
        logo_url = f"./assets/logos/{b_id}.png"

    chosung = extract_chosung(name_ko)
    sub_lines_joined = " ".join(sub_lines).lower()
    search_keywords = f"{name_ko} {name_en} {chosung} {current_parent} {sub_lines_joined}".lower().replace(" ", "")
    # Add spaced versions as well for robust matching
    search_keywords += " " + f"{name_ko} {name_en} {chosung} {current_parent} {sub_lines_joined}".lower()
    
    brands.append({
        "id": b_id,
        "name_ko": name_ko,
        "name_en": name_en,
        "parent_company": current_parent,
        "grade": grade,
        "price_range": price_range,
        "category": category,
        "sub_lines": sub_lines,
        "risk_materials": risk_materials,
        "wash_label": wash_label,
        "logo_url": logo_url,
        "logo_fallback": logo_fallback,
        "notes": notes,
        "chosung": chosung,
        "search_keywords": search_keywords
    })

print(f"Parsed brands: {len(brands)}")

js_content = "const BRANDS = " + json.dumps(brands, ensure_ascii=False, indent=2) + ";\n"
with open("d:/MyApp/clothes/js/data.js", "w", encoding="utf-8") as f:
    f.write(js_content)

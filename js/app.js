    // Global State
    let activeTheme = 'autumn'; // autumn, cream, modern
    let activeIndex = 0;
    let episodeGlobal = "03";
    let nameGlobal = "유키";
    let placeGlobal = "잠실새내";

    function getAnimalAvatar(selector, fallbackName) {
      if (!selector) return "";
      
      const avatars = [
        // 0. Panda (판다)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#E0F7FA"/><circle cx="26" cy="26" r="14" fill="#1A202C"/><circle cx="74" cy="26" r="14" fill="#1A202C"/><circle cx="26" cy="26" r="8" fill="#FFCDD2"/><circle cx="74" cy="26" r="8" fill="#FFCDD2"/><circle cx="50" cy="54" r="34" fill="#FFFFFF"/><ellipse cx="38" cy="50" rx="10" ry="14" fill="#1A202C" transform="rotate(-15 38 50)"/><ellipse cx="62" cy="50" rx="10" ry="14" fill="#1A202C" transform="rotate(15 62 50)"/><circle cx="39" cy="48" r="4" fill="#FFFFFF"/><circle cx="37.5" cy="46" r="1.5" fill="#FFFFFF"/><circle cx="61" cy="48" r="4" fill="#FFFFFF"/><circle cx="59.5" cy="46" r="1.5" fill="#FFFFFF"/><circle cx="30" cy="59" r="5" fill="#FF8A80" opacity="0.85"/><circle cx="70" cy="59" r="5" fill="#FF8A80" opacity="0.85"/><ellipse cx="50" cy="59" rx="5.5" ry="4" fill="#1A202C"/><path d="M 46 63 Q 48.5 65.5 50 63 Q 51.5 65.5 54 63" stroke="#1A202C" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
        
        // 1. Fox (여우)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#FFF3E0"/><path d="M 24 38 L 14 10 L 38 28 Z" fill="#FF7043"/><path d="M 76 38 L 86 10 L 62 28 Z" fill="#FF7043"/><path d="M 25 35 L 18 16 L 34 27 Z" fill="#FFAB91"/><path d="M 75 35 L 82 16 L 66 27 Z" fill="#FFAB91"/><ellipse cx="50" cy="58" rx="30" ry="24" fill="#FF7043"/><path d="M 22 56 Q 30 76 50 76 Q 70 76 78 56 Q 80 50 70 50 Q 50 62 30 50 Q 20 50 22 56 Z" fill="#FFFFFF"/><circle cx="36" cy="48" r="4.5" fill="#1A202C"/><circle cx="34.5" cy="46" r="2" fill="#FFFFFF"/><circle cx="37.5" cy="50" r="0.8" fill="#FFFFFF"/><circle cx="64" cy="48" r="4.5" fill="#1A202C"/><circle cx="62.5" cy="46" r="2" fill="#FFFFFF"/><circle cx="65.5" cy="50" r="0.8" fill="#FFFFFF"/><circle cx="27" cy="57" r="5" fill="#FF8A80" opacity="0.85"/><circle cx="73" cy="57" r="5" fill="#FF8A80" opacity="0.85"/><ellipse cx="50" cy="58" rx="4" ry="2.5" fill="#1A202C"/><path d="M 47 62 Q 50 64.5 53 62" stroke="#1A202C" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`,
        
        // 2. Rabbit (토끼)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#E8F5E9"/><ellipse cx="36" cy="24" rx="8" ry="24" fill="#ECEFF1" transform="rotate(-8 36 24)"/><ellipse cx="64" cy="24" rx="8" ry="24" fill="#ECEFF1" transform="rotate(8 64 24)"/><ellipse cx="36" cy="24" rx="4" ry="16" fill="#FF8A80" transform="rotate(-8 36 24)"/><ellipse cx="64" cy="24" rx="4" ry="16" fill="#FF8A80" transform="rotate(8 64 24)"/><circle cx="50" cy="62" r="30" fill="#ECEFF1"/><circle cx="38" cy="56" r="4.5" fill="#1A202C"/><circle cx="36.5" cy="54" r="2" fill="#FFFFFF"/><circle cx="39.5" cy="58" r="0.8" fill="#FFFFFF"/><circle cx="62" cy="56" r="4.5" fill="#1A202C"/><circle cx="60.5" cy="54" r="2" fill="#FFFFFF"/><circle cx="63.5" cy="58" r="0.8" fill="#FFFFFF"/><polygon points="50,62 46,59 54,59" fill="#FF5252"/><path d="M 46 65 Q 48.5 67 50 65 Q 51.5 67 54 65" stroke="#1A202C" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="28" cy="63" r="5.5" fill="#FFB2B2" opacity="0.85"/><circle cx="72" cy="63" r="5.5" fill="#FFB2B2" opacity="0.85"/></svg>`,
        
        // 3. Bear (곰)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#FFFDE7"/><circle cx="26" cy="30" r="12" fill="#8D6E63"/><circle cx="74" cy="30" r="12" fill="#8D6E63"/><circle cx="26" cy="30" r="7" fill="#FFECB3"/><circle cx="74" cy="30" r="7" fill="#FFECB3"/><circle cx="50" cy="58" r="32" fill="#8D6E63"/><ellipse cx="50" cy="66" rx="11" ry="8" fill="#FFECB3"/><circle cx="38" cy="52" r="4.5" fill="#1A202C"/><circle cx="36.5" cy="50" r="2" fill="#FFFFFF"/><circle cx="39.5" cy="54" r="0.8" fill="#FFFFFF"/><circle cx="62" cy="52" r="4.5" fill="#1A202C"/><circle cx="60.5" cy="50" r="2" fill="#FFFFFF"/><circle cx="63.5" cy="54" r="0.8" fill="#FFFFFF"/><ellipse cx="50" cy="63" rx="4.5" ry="3" fill="#1A202C"/><path d="M 46 66 Q 48.5 68.5 50 66 Q 51.5 68.5 54 66" stroke="#1A202C" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="28" cy="60" r="5.5" fill="#FF8A80" opacity="0.85"/><circle cx="72" cy="60" r="5.5" fill="#FF8A80" opacity="0.85"/></svg>`,
        
        // 4. Cat (고양이)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#E0F2F1"/><polygon points="20,44 14,14 42,32" fill="#78909C"/><polygon points="80,44 86,14 58,32" fill="#78909C"/><polygon points="23,40 18,20 38,31" fill="#FF8A80"/><polygon points="77,40 82,20 62,31" fill="#FF8A80"/><circle cx="50" cy="58" r="30" fill="#78909C"/><circle cx="38" cy="52" r="4.5" fill="#1A202C"/><circle cx="36.5" cy="50" r="2" fill="#FFFFFF"/><circle cx="39.5" cy="54" r="0.8" fill="#FFFFFF"/><circle cx="62" cy="52" r="4.5" fill="#1A202C"/><circle cx="60.5" cy="50" r="2" fill="#FFFFFF"/><circle cx="63.5" cy="54" r="0.8" fill="#FFFFFF"/><polygon points="50,59 47,56 53,56" fill="#FF8A80"/><path d="M 46 62 Q 48.5 64 50 62 Q 51.5 64 54 62" stroke="#1A202C" stroke-width="1.5" fill="none" stroke-linecap="round"/><line x1="26" y1="58" x2="10" y2="56" stroke="#B0BEC5" stroke-width="2" stroke-linecap="round"/><line x1="26" y1="62" x2="8" y2="63" stroke="#B0BEC5" stroke-width="2" stroke-linecap="round"/><line x1="74" y1="58" x2="90" y2="56" stroke="#B0BEC5" stroke-width="2" stroke-linecap="round"/><line x1="74" y1="62" x2="92" y2="63" stroke="#B0BEC5" stroke-width="2" stroke-linecap="round"/><circle cx="28" cy="58" r="5.5" fill="#FFB2B2" opacity="0.85"/><circle cx="72" cy="58" r="5.5" fill="#FFB2B2" opacity="0.85"/></svg>`,
        
        // 5. Frog (개구리)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#E8F8F5"/><circle cx="34" cy="32" r="14" fill="#66BB6A"/><circle cx="66" cy="32" r="14" fill="#66BB6A"/><circle cx="34" cy="32" r="9" fill="#FFFFFF"/><circle cx="66" cy="32" r="9" fill="#FFFFFF"/><circle cx="34" cy="32" r="5.5" fill="#1A202C"/><circle cx="32.5" cy="30" r="2.5" fill="#FFFFFF"/><circle cx="35.5" cy="34" r="1" fill="#FFFFFF"/><circle cx="66" cy="32" r="5.5" fill="#1A202C"/><circle cx="64.5" cy="30" r="2.5" fill="#FFFFFF"/><circle cx="67.5" cy="34" r="1" fill="#FFFFFF"/><ellipse cx="50" cy="58" rx="36" ry="26" fill="#66BB6A"/><circle cx="23" cy="56" r="6" fill="#FF8A80" opacity="0.85"/><circle cx="77" cy="56" r="6" fill="#FF8A80" opacity="0.85"/><path d="M 38 58 Q 50 68 62 58" stroke="#1A202C" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
        
        // 6. Dog (강아지)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#EFEBE9"/><ellipse cx="20" cy="38" rx="8" ry="18" fill="#8D6E63" transform="rotate(-15 20 38)"/><ellipse cx="80" cy="38" rx="8" ry="18" fill="#8D6E63" transform="rotate(15 80 38)"/><circle cx="50" cy="56" r="32" fill="#ECEFF1"/><circle cx="40" cy="48" r="4.5" fill="#1A202C"/><circle cx="38.5" cy="46" r="2" fill="#FFFFFF"/><circle cx="41.5" cy="50" r="0.8" fill="#FFFFFF"/><circle cx="60" cy="48" r="4.5" fill="#1A202C"/><circle cx="58.5" cy="46" r="2" fill="#FFFFFF"/><circle cx="61.5" cy="50" r="0.8" fill="#FFFFFF"/><circle cx="28" cy="57" r="5.5" fill="#FF8A80" opacity="0.85"/><circle cx="72" cy="57" r="5.5" fill="#FF8A80" opacity="0.85"/><ellipse cx="50" cy="54" rx="5.5" ry="3.5" fill="#1A202C"/><path d="M 46 60 Q 48.5 62.5 50 60 Q 51.5 62.5 54 60" stroke="#1A202C" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
        
        // 7. Pig (돼지)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#FCE4EC"/><ellipse cx="28" cy="24" rx="9" ry="14" fill="#F8B4B4" transform="rotate(-30 28 24)"/><ellipse cx="72" cy="24" rx="9" ry="14" fill="#F8B4B4" transform="rotate(30 72 24)"/><ellipse cx="28" cy="24" rx="4" ry="8" fill="#F48FB1" transform="rotate(-30 28 24)"/><ellipse cx="72" cy="24" rx="4" ry="8" fill="#F48FB1" transform="rotate(30 72 24)"/><circle cx="50" cy="56" r="32" fill="#F8B4B4"/><circle cx="38" cy="50" r="4.5" fill="#1A202C"/><circle cx="36.5" cy="48" r="2" fill="#FFFFFF"/><circle cx="39.5" cy="52" r="0.8" fill="#FFFFFF"/><circle cx="62" cy="50" r="4.5" fill="#1A202C"/><circle cx="60.5" cy="48" r="2" fill="#FFFFFF"/><circle cx="63.5" cy="52" r="0.8" fill="#FFFFFF"/><ellipse cx="50" cy="59" rx="10" ry="6" fill="#F48FB1"/><circle cx="46" cy="59" r="2" fill="#1A202C"/><circle cx="54" cy="59" r="2" fill="#1A202C"/><circle cx="26" cy="58" r="5.5" fill="#FF8A80" opacity="0.85"/><circle cx="74" cy="58" r="5.5" fill="#FF8A80" opacity="0.85"/><path d="M 47 67 Q 50 69.5 53 67" stroke="#1A202C" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`,
        
        // 8. Koala (코알라)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#F3E5F5"/><circle cx="24" cy="34" r="16" fill="#90A4AE"/><circle cx="76" cy="34" r="16" fill="#90A4AE"/><circle cx="24" cy="34" r="10" fill="#ECEFF1"/><circle cx="76" cy="34" r="10" fill="#ECEFF1"/><circle cx="50" cy="58" r="32" fill="#90A4AE"/><circle cx="38" cy="52" r="4.5" fill="#1A202C"/><circle cx="36.5" cy="50" r="2" fill="#FFFFFF"/><circle cx="39.5" cy="54" r="0.8" fill="#FFFFFF"/><circle cx="62" cy="52" r="4.5" fill="#1A202C"/><circle cx="60.5" cy="50" r="2" fill="#FFFFFF"/><circle cx="63.5" cy="54" r="0.8" fill="#FFFFFF"/><ellipse cx="50" cy="60" rx="8" ry="12" fill="#37474F"/><circle cx="28" cy="60" r="5.5" fill="#FF8A80" opacity="0.85"/><circle cx="72" cy="60" r="5.5" fill="#FF8A80" opacity="0.85"/><path d="M 47 70 Q 50 72 53 70" stroke="#FFFFFF" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`,
        
        // 9. Chick (병아리)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#FFF8E1"/><path d="M 50 24 Q 53 14 50 10 Q 47 14 50 24" fill="#FFB300" stroke="#FFB300" stroke-width="1" stroke-linecap="round"/><circle cx="50" cy="56" r="32" fill="#FFE082"/><circle cx="38" cy="50" r="4.5" fill="#1A202C"/><circle cx="36.5" cy="48" r="2" fill="#FFFFFF"/><circle cx="39.5" cy="52" r="0.8" fill="#FFFFFF"/><circle cx="62" cy="50" r="4.5" fill="#1A202C"/><circle cx="60.5" cy="48" r="2" fill="#FFFFFF"/><circle cx="63.5" cy="52" r="0.8" fill="#FFFFFF"/><polygon points="50,57 44,51 56,51" fill="#FF9100"/><circle cx="26" cy="57" r="6" fill="#FF8A80" opacity="0.85"/><circle cx="74" cy="57" r="6" fill="#FF8A80" opacity="0.85"/><path d="M 46 61 Q 50 63.5 54 61" stroke="#1A202C" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`,
        
        // 10. Monkey (원숭이)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#EFEBE9"/><circle cx="20" cy="44" r="11" fill="#A1887F"/><circle cx="80" cy="44" r="11" fill="#A1887F"/><circle cx="20" cy="44" r="6" fill="#FFE082"/><circle cx="80" cy="44" r="6" fill="#FFE082"/><circle cx="50" cy="56" r="32" fill="#A1887F"/><path d="M 50 36 Q 30 38 32 58 Q 33 72 50 72 Q 67 72 68 58 Q 70 38 50 36 Z" fill="#FFE082"/><circle cx="40" cy="50" r="4.5" fill="#1A202C"/><circle cx="38.5" cy="48" r="2" fill="#FFFFFF"/><circle cx="41.5" cy="52" r="0.8" fill="#FFFFFF"/><circle cx="60" cy="50" r="4.5" fill="#1A202C"/><circle cx="58.5" cy="48" r="2" fill="#FFFFFF"/><circle cx="61.5" cy="52" r="0.8" fill="#FFFFFF"/><ellipse cx="50" cy="58" rx="3.5" ry="2.2" fill="#1A202C"/><path d="M 45 63 Q 50 66.5 55 63" stroke="#1A202C" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="28" cy="59" r="5" fill="#FF8A80" opacity="0.85"/><circle cx="72" cy="59" r="5" fill="#FF8A80" opacity="0.85"/></svg>`,
        
        // 11. Hamster (햄스터)
        `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#FFFDE7"/><circle cx="28" cy="28" r="9" fill="#FFB74D"/><circle cx="72" cy="28" r="9" fill="#FFB74D"/><circle cx="28" cy="28" r="5" fill="#FF8A80"/><circle cx="72" cy="28" r="5" fill="#FF8A80"/><circle cx="50" cy="58" r="32" fill="#FFB74D"/><ellipse cx="50" cy="62" rx="20" ry="24" fill="#FFFFFF"/><circle cx="38" cy="50" r="4.5" fill="#1A202C"/><circle cx="36.5" cy="48" r="2" fill="#FFFFFF"/><circle cx="39.5" cy="52" r="0.8" fill="#FFFFFF"/><circle cx="62" cy="50" r="4.5" fill="#1A202C"/><circle cx="60.5" cy="48" r="2" fill="#FFFFFF"/><circle cx="63.5" cy="52" r="0.8" fill="#FFFFFF"/><ellipse cx="50" cy="55" rx="3.5" ry="2" fill="#FF3D00"/><path d="M 47 58 Q 50 60 53 58" stroke="#1A202C" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="26" cy="57" r="5.5" fill="#FF8A80" opacity="0.85"/><circle cx="74" cy="57" r="5.5" fill="#FF8A80" opacity="0.85"/></svg>`
      ];
      
      let index = -1;
      const cleanSelector = selector.trim().toLowerCase();
      
      if (cleanSelector === "판다" || cleanSelector === "panda" || cleanSelector === "1" || cleanSelector === "01") {
        index = 0;
      } else if (cleanSelector === "여우" || cleanSelector === "fox" || cleanSelector === "2" || cleanSelector === "02") {
        index = 1;
      } else if (cleanSelector === "토끼" || cleanSelector === "rabbit" || cleanSelector === "3" || cleanSelector === "03") {
        index = 2;
      } else if (cleanSelector === "곰" || cleanSelector === "bear" || cleanSelector === "4" || cleanSelector === "04") {
        index = 3;
      } else if (cleanSelector === "고양이" || cleanSelector === "cat" || cleanSelector === "5" || cleanSelector === "05") {
        index = 4;
      } else if (cleanSelector === "개구리" || cleanSelector === "frog" || cleanSelector === "6" || cleanSelector === "06") {
        index = 5;
      } else if (cleanSelector === "강아지" || cleanSelector === "dog" || cleanSelector === "7" || cleanSelector === "07") {
        index = 6;
      } else if (cleanSelector === "돼지" || cleanSelector === "pig" || cleanSelector === "8" || cleanSelector === "08") {
        index = 7;
      } else if (cleanSelector === "코알라" || cleanSelector === "koala" || cleanSelector === "9" || cleanSelector === "09") {
        index = 8;
      } else if (cleanSelector === "병아리" || cleanSelector === "chick" || cleanSelector === "10") {
        index = 9;
      } else if (cleanSelector === "원숭이" || cleanSelector === "monkey" || cleanSelector === "11") {
        index = 10;
      } else if (cleanSelector === "햄스터" || cleanSelector === "hamster" || cleanSelector === "12") {
        index = 11;
      }
      
      if (index === -1) {
        const hashTarget = fallbackName || selector;
        let hash = 0;
        for (let i = 0; i < hashTarget.length; i++) {
          hash = hashTarget.charCodeAt(i) + ((hash << 5) - hash);
        }
        index = Math.abs(hash) % avatars.length;
      }
      
      const selected = avatars[index];
      return `data:image/svg+xml;utf8,${encodeURIComponent(selected)}`;
    }


    // Tab 2: 소개 (Branding Carousel) State & Presets
    let introSlides = [
      {
        text: "혼자 여행 왔지만\n혼자가 아니었던 하루.",
        sub: "一人旅だったけれど、一人ではなかった一日。",
        image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=1200&auto=format&fit=crop"
      },
      {
        text: "한국 여행이 끝나도\n우리의 인연은 끝나지 않는다.",
        sub: "韓国旅行が終わっても、私たちの絆は終わらない。",
        image: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?q=80&w=1200&auto=format&fit=crop"
      },
      {
        text: "사람과 사람을 잇는\n작은 다리, KJ카케하시.",
        sub: "人と人を繋ぐ小さな架け橋、KJ카케하시。",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop"
      }
    ];
    let activeIntroIndex = 0;
    let introBackupState = null;

    const INTRO_AESTHETIC_CATEGORIES = {
      travel: [
        "https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=800",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800",
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800"
      ],
      cafe: [
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800",
        "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=800",
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800"
      ],
      friendship: [
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800",
        "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=800"
      ],
      sunset: [
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800",
        "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=800",
        "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?q=80&w=800"
      ],
      night: [
        "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=800",
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800",
        "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800"
      ]
    };

    // Tab 3: 대신가본가게 (Shop Reviews) State
    let shopReviews = [
      {
        name: "배고픈돼지 (잠실새내 삼겹살)",
        requester: "유키 님",
        rating: "4.8",
        vibe: "퇴근길 삼겹살 골목의 활기참. 고소한 기름 냄새와 사람들의 정겨운 대화 소리가 가득한 로컬 분위기.",
        food: "도톰하고 신선한 국내산 생삼겹살, 불판 위에서 같이 굽는 알싸한 김치와 콩나물무침.",
        review: "유키님이 삼겹살이 맛있는 한국 식당을 추천해달라고 하셔서 다녀왔습니다! 활기찬 대폿집 감성이 일품이고, 이모님도 굉장히 친절합니다. 한일 친구들과 삼겹살 구워 먹으며 첫 어색함을 날려버리기에 아주 좋은 식당입니다.",
        images: [
          "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
          "",
          "",
          ""
        ]
      }
    ];
    let activeShopIndex = 0;
    let shopBackupState = null;

    // Tab 4: 교류회 일정 (Meetup Schedule) State & Constant
    let meetups = [
      {
        title: "한일 문화 교류 홈파티",
        date: "2026-05-30 18:00",
        dday: "D-7",
        capacity: "15명",
        signups: "12명",
        ratio: "한일 비율 6:6",
        desc: "따뜻한 공간에서 소박하게 즐기는 맛있는 음식과 이야기꽃. 서로의 문화를 더 깊이 이해하는 정겨운 홈파티 시간입니다.",
        vibePhoto: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=800",
        pastReview: "지난 번 파티에서 맛있는 야키소바와 떡볶이를 나눠 먹으며 너무 즐거운 시간을 보냈어요! 새로운 인연을 만들 수 있어 정말 좋았습니다.",
        attendees: [
          { name: "유키", avatar: getAnimalAvatar("유키") },
          { name: "준호", avatar: getAnimalAvatar("준호") },
          { name: "하루카", avatar: getAnimalAvatar("하루카") }
        ]
      }
    ];
    let activeMeetupIndex = 0;
    let scheduleBackupState = null;

    const MEMBER_AVATARS = {
      "유키": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150",
      "하루카": "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150",
      "준호": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150",
      "민수": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150",
      "소라": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150",
      "지우": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150",
      "켄지": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150",
      "사쿠라": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=150"
    };

    // Slide default structures representing Yuki's story (Reduced to exactly 10 slides)
    let slides = [
      {
        type: "cover",
        episode: "03",
        place: "잠실새내",
        main: "서울에서 만난\n유키의 선물",
        sub: "釜山からソウルへ、想いを届ける旅",
        image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800&auto=format&fit=crop",
        quote: ""
      },
      {
        type: "first_meet",
        episode: "03",
        place: "서울 도착",
        main: "부산을 거쳐\n도착한 서울",
        sub: "アイドル練習生を応援しにまず釜山へ、그리고 따뜻한 마음을 이어 서울 교류회까지 찾아왔습니다.", // Wait, let's write it fully in Japanese!
        sub: "アイドル練習生を応援しにまず釜山へ、そして温かい心を繋いでソウルの交流会まで訪ねてくれました。",
        image: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?q=80&w=800&auto=format&fit=crop",
        quote: ""
      },
      {
        type: "place1",
        episode: "03",
        place: "배고픈돼지",
        main: "첫 번째 장소,\n배고픈돼지.",
        sub: "サムギョプサルが大好きという恥ずかしそうな一言に、真心を込めて決めた私たちの最初の夕食場所。",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
        quote: ""
      },
      {
        type: "place2",
        episode: "03",
        place: "카페 온화",
        main: "두 번째 장소,\n카페 온화.",
        sub: "温かいスフレパンケーキと一緒に、本格的な日本語と韓国語のおしゃべりが始まった場所。",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop",
        quote: ""
      },
      {
        type: "dialogue",
        episode: "03",
        place: "잠실새내",
        main: "일부러 찾아온 교류회",
        sub: "「どうしても皆さんに会いたくて」\nその長い道のりの中でも、笑顔を絶やさずに語ってくれた最初の一言。",
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800&auto=format&fit=crop",
        quote: ""
      },
      {
        type: "highlight",
        episode: "03",
        place: "교류 테이블",
        main: "가방에서 꺼낸\n수줍은 선물",
        sub: "日本から準備してきた小さくて素朴なお菓子が、テーブルの上に広がり、気まずかった最初の空気を一瞬で溶かします。",
        image: "https://images.unsplash.com/photo-1581798459219-318e76aecc7b?q=80&w=800&auto=format&fit=crop",
        quote: ""
      },
      {
        type: "summary",
        episode: "03",
        place: "잠실새내",
        main: "마음과 마음이 교차하는 시간",
        sub: "国境を越えた小さな真心が、皆の心に温かい花を咲かせた。",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
        quote: ""
      },
      {
        type: "review",
        episode: "03",
        place: "잠실새내",
        main: "우리는 생각보다 가깝다",
        sub: "お互いに異なる歴史や考えの中でも、\n語り合う時の笑顔はいつも同じだった。",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop",
        quote: ""
      },
      {
        type: "japanese_quote",
        episode: "03",
        place: "잠실새내",
        main: "인연이란 우연의 옷을 입은 필연",
        sub: "縁とは、偶然の皮を被った必然である",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop",
        quote: "유키의 따뜻한 선물 상자에서 꺼낸 작은 메아리"
      },
      {
        type: "next",
        episode: "03",
        place: "다음 주인공을 기약하며",
        main: "두 번째 주인공을 기다립니다",
        sub: "あなたのとても小さく素朴な日常の物語も、誰かにとっては大きな温もりになるかもしれません。",
        image: "https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=800&auto=format&fit=crop",
        quote: ""
      },
      {
        type: "cta",
        episode: "03",
        place: "KJ Kakehashi",
        main: "다음엔 당신 이야기도",
        sub: "여기서 시작될지도 몰라요\n여기서 始まるかもしれない",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
        quote: ""
      }
    ];

    // Slide details definition for display
    const slideMeta = [
      { num: "01", name: "Cover", langRule: "일본어 에피소드 태그 / 한국어 타이틀 / 일본어 여운" },
      { num: "02", name: "첫만남", langRule: "한국어 크게 / 일본어 서브 작게" },
      { num: "03", name: "첫번째 장소", langRule: "한국어 장소명 / 일본어 부가설명" },
      { num: "04", name: "두번째 장소", langRule: "한국어 장소명 / 일본어 부가설명" },
      { num: "05", name: "대화", langRule: "한국어 감정 / 일본어 뉘앙스 여운" },
      { num: "06", name: "인상적 순간", langRule: "한국어 카피 중심 / 일본어 해석" },
      { num: "07", name: "한줄 에피소드", langRule: "한국어 한줄 요약 / 일본어 번역" },
      { num: "08", name: "후기", langRule: "한국어 소감 / 일본어 서브" },
      { num: "09", name: "감성 명언", langRule: "일본어 명언 중심 / 한국어 번역 / 낙관 삽입" },
      { num: "10", name: "다음 이야기", langRule: "저장 유도 / 일본어 서브" },
      { num: "11", name: "CTA", langRule: "한일 병기 (다음엔 당신 이야기도...)" }
    ];

    // Tab Switching Function
    function switchMainTab(tab) {
      const sections = {
        maker: document.getElementById('main-section-maker'),
        intro: document.getElementById('main-section-intro'),
        shop: document.getElementById('main-section-shop'),
        schedule: document.getElementById('main-section-schedule')
      };

      Object.keys(sections).forEach(key => {
        if (!sections[key]) return;
        if (key === tab) {
          sections[key].classList.remove('hidden');
          if (key === 'maker') sections[key].classList.add('block');
        } else {
          sections[key].classList.add('hidden');
          if (key === 'maker') sections[key].classList.remove('block');
        }
      });

      const tabButtons = {
        maker: document.getElementById('tab-maker'),
        intro: document.getElementById('tab-intro'),
        shop: document.getElementById('tab-shop'),
        schedule: document.getElementById('tab-schedule')
      };

      Object.keys(tabButtons).forEach(key => {
        if (!tabButtons[key]) return;
        if (key === tab) {
          tabButtons[key].className = "flex-grow py-2.5 rounded-lg text-center transition-all bg-[#ef4444] text-white flex items-center justify-center gap-2";
        } else {
          tabButtons[key].className = "flex-grow py-2.5 rounded-lg text-center transition-all hover:text-[var(--app-text-main)] flex items-center justify-center gap-2";
        }
      });

      if (tab === 'intro') {
        loadActiveIntroIntoEditor();
        renderIntroSlide();
      } else if (tab === 'shop') {
        loadActiveShopIntoEditor();
        renderActiveShopCard();
        renderShopFeed();
      } else if (tab === 'schedule') {
        loadActiveMeetupIntoEditor();
        renderActiveMeetupCard();
        renderMeetups();
      }

      if (tab === 'maker') {
        adjustPreviewScale();
      }
      lucide.createIcons();
    }


    // Save/Load localStorage
    function loadSavedSettings() {
      const savedKey = localStorage.getItem('openai_api_key') || '';
      if (savedKey) {
        document.getElementById('openai-api-key').value = savedKey;
      }
      
      const savedEpisode = localStorage.getItem('global_episode') || '03';
      document.getElementById('global-episode').value = savedEpisode;
      episodeGlobal = savedEpisode;
      
      const savedName = localStorage.getItem('global_name') || '유키';
      document.getElementById('global-name').value = savedName;
      nameGlobal = savedName;

      const savedPlace = localStorage.getItem('global_place') || '잠실새내';
      document.getElementById('global-place').value = savedPlace;
      placeGlobal = savedPlace;

      const savedModel = localStorage.getItem('openai_model') || 'gpt-4o-mini';
      const modelSelect = document.getElementById('openai-model');
      if (modelSelect) {
        if ([...modelSelect.options].some(opt => opt.value === savedModel)) {
          modelSelect.value = savedModel;
        } else {
          modelSelect.value = 'gpt-4o-mini';
        }
      }

      // Check if draft exists and load it
      const draft = safeStorageLoad('kj_current_story_draft', null);
      if (draft) {
        try {
          if (draft.slides && draft.slides.length > 0) {
            slides = draft.slides;
            activeIndex = draft.activeIndex || 0;
            
            // Restore slideMeta if stored, otherwise dynamically reconstruct
            if (draft.slideMeta && draft.slideMeta.length === slides.length) {
              slideMeta.length = 0;
              slideMeta.push(...draft.slideMeta);
            } else {
              const typeToName = {
                'cover': 'Cover',
                'first_meet': '첫만남',
                'place1': '첫번째 장소',
                'place2': '두번째 장소',
                'dialogue': '대화',
                'highlight': '인상적 순간',
                'summary': '한줄 에피소드',
                'review': '후기',
                'japanese_quote': '감성 명언',
                'next': '다음 이야기',
                'cta': 'CTA'
              };
              slideMeta.length = 0;
              slides.forEach((slide, idx) => {
                slideMeta.push({
                  num: (idx + 1).toString().padStart(2, '0'),
                  name: typeToName[slide.type] || '일반',
                  langRule: '한국어 본문 / 일본어 서브'
                });
              });
            }
            
            document.getElementById('global-episode').value = draft.episode || '03';
            document.getElementById('global-name').value = draft.name || '유키';
            document.getElementById('global-place').value = draft.place || '잠실새내';
            
            episodeGlobal = draft.episode || '03';
            nameGlobal = draft.name || '유키';
            placeGlobal = draft.place || '잠실새내';
            
            if (draft.activeTheme) {
              activeTheme = draft.activeTheme;
              // Set theme selection classes
              setTimeout(() => {
                setTheme(activeTheme);
              }, 50);
            }
            console.log("Loaded current story draft from localStorage.");
          }
        } catch (e) {
          console.error("Failed to parse draft from localStorage:", e);
        }
      }

      // App UI Theme loading - Default to Light Mode as requested
      const urlParams = new URLSearchParams(window.location.search);
      const urlTheme = urlParams.get('app_theme');
      const savedAppTheme = urlTheme || localStorage.getItem('app_theme') || 'light';
      
      if (savedAppTheme === 'dark') {
        document.body.classList.add('app-dark');
        updateAppThemeToggleUI(true);
      } else {
        document.body.classList.remove('app-dark');
        updateAppThemeToggleUI(false);
      }

      // Automated UI testing hook
      const testDemoAi = urlParams.get('test_demo_ai');
      if (testDemoAi === 'true') {
        window.alert = function(msg) {
          console.log("TEST ALERT BYPASS:", msg);
        };
        generateAIStory();
      }

    }

    function saveModel(value) {
      localStorage.setItem('openai_model', value);
    }

    function toggleAppTheme() {
      const body = document.body;
      const isDark = body.classList.toggle('app-dark');
      localStorage.setItem('app_theme', isDark ? 'dark' : 'light');
      updateAppThemeToggleUI(isDark);
    }

    function updateAppThemeToggleUI(isDark) {
      const icon = document.getElementById('app-theme-icon');
      if (!icon) return;
      if (isDark) {
        icon.setAttribute('data-lucide', 'sun');
      } else {
        icon.setAttribute('data-lucide', 'moon');
      }
      lucide.createIcons();
    }

    function saveApiKey(value) {
      localStorage.setItem('openai_api_key', value.trim());
    }

    function toggleApiKeyVisibility() {
      const keyInput = document.getElementById('openai-api-key');
      const eyeIcon = document.getElementById('toggle-key-eye');
      if (keyInput.type === 'password') {
        keyInput.type = 'text';
        eyeIcon.setAttribute('data-lucide', 'eye-off');
      } else {
        keyInput.type = 'password';
        eyeIcon.setAttribute('data-lucide', 'eye');
      }
      lucide.createIcons();
    }

    // Device Viewport Scale adjustment
    function adjustPreviewScale() {
      const wrapper = document.getElementById('card-viewport-wrapper');
      const render = document.getElementById('live-slide-render');
      if (!wrapper || !render) return;
      const wrapperWidth = wrapper.clientWidth;
      const scale = wrapperWidth / 1080;
      render.style.transform = `scale(${scale})`;
    }

        // Undo & Auto-Save State
    let backupState = null;
    let autoSaveTimeout = null;

    function saveBackup() {
      backupState = {
        slides: JSON.parse(JSON.stringify(slides)),
        slideMeta: JSON.parse(JSON.stringify(slideMeta)),
        activeIndex: activeIndex,
        episode: document.getElementById('global-episode').value,
        name: document.getElementById('global-name').value,
        place: document.getElementById('global-place').value
      };
      
      const btnUndo = document.getElementById('btn-undo');
      if (btnUndo) {
        btnUndo.classList.remove('hidden');
      }
    }

    function undoLastAction() {
      if (!backupState) {
        showToast("되돌릴 작업 내역이 없습니다.");
        return;
      }
      
      // Swap current and backup for Redo functionality
      const current = {
        slides: JSON.parse(JSON.stringify(slides)),
        slideMeta: JSON.parse(JSON.stringify(slideMeta)),
        activeIndex: activeIndex,
        episode: document.getElementById('global-episode').value,
        name: document.getElementById('global-name').value,
        place: document.getElementById('global-place').value
      };

      slides = backupState.slides;
      slideMeta.length = 0;
      slideMeta.push(...backupState.slideMeta);
      activeIndex = backupState.activeIndex;
      
      document.getElementById('global-episode').value = backupState.episode;
      document.getElementById('global-name').value = backupState.name;
      document.getElementById('global-place').value = backupState.place;
      
      episodeGlobal = backupState.episode;
      nameGlobal = backupState.name;
      placeGlobal = backupState.place;

      backupState = current; // can redo now

      updatePreview();
      renderTabs();
      loadActiveSlideIntoEditor();
      
      saveDraft();
      showToast("이전 상태로 되돌렸습니다.");
    }

    function autoSaveDraft() {
      if (autoSaveTimeout) clearTimeout(autoSaveTimeout);
      autoSaveTimeout = setTimeout(() => {
        saveDraft();
      }, 500);
    }

    function saveDraft() {
      const draft = {
        slides: slides,
        slideMeta: slideMeta,
        episode: document.getElementById('global-episode').value,
        name: document.getElementById('global-name').value,
        place: document.getElementById('global-place').value,
        activeIndex: activeIndex,
        activeTheme: activeTheme
      };
      safeStorageSave('kj_current_story_draft', draft);
      
      const indicator = document.getElementById('auto-save-indicator');
      if (indicator) {
        indicator.classList.remove('opacity-0');
        indicator.classList.add('opacity-100');
        setTimeout(() => {
          indicator.classList.remove('opacity-100');
          indicator.classList.add('opacity-0');
        }, 1500);
      }
    }

    function showToast(message) {
      let toast = document.getElementById('app-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'app-toast';
        toast.className = 'fixed bottom-6 right-6 px-5 py-3 bg-[var(--app-card-bg)] border border-[#ef4444] text-[var(--app-text-main)] rounded-xl shadow-2xl z-[1000] text-xs font-semibold flex items-center gap-2 transform translate-y-20 opacity-0 transition-all duration-300';
        document.body.appendChild(toast);
      }
      toast.innerHTML = `<i data-lucide="info" class="w-4 h-4 text-[#ef4444]"></i><span>${message}</span>`;
      lucide.createIcons({ attrs: { class: 'lucide' } });
      
      setTimeout(() => {
        toast.classList.remove('translate-y-20', 'opacity-0');
      }, 50);
      
      setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
      }, 2500);
    }

    // Safe LocalStorage Wrappers
    function safeStorageLoad(key, defaultValue) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
      } catch (e) {
        console.warn(`[SafeStorage] Failed to parse key: ${key}. Returning default.`, e);
        return defaultValue;
      }
    }

    function safeStorageSave(key, data) {
      try {
        localStorage.setItem(key, JSON.stringify(data));
      } catch (e) {
        console.error(`[SafeStorage] Failed to save key: ${key}. Storage might be full.`, e);
        showToast("저장 공간이 부족하거나 오류가 발생하여 저장하지 못했습니다.");
      }
    }

    
    // Safe Rendering Delay for HTML-to-Image (Ensures Paint & Image Load)
    async function safeRenderDelay(container, minDelay = 600) {
      // Wait for all images inside container to load
      const images = Array.from(container.querySelectorAll('img'));
      const promises = images.map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve; // Continue even if error
          setTimeout(resolve, 3000); // Max wait per image
        });
      });
      await Promise.all(promises);

      // Force browser to paint by yielding to requestAnimationFrame twice
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      
      // Additional safety delay
      await new Promise(resolve => setTimeout(resolve, minDelay));
    }

    // Centralized OpenAI API Call Function
    async function callOpenAIApi(prompt, schemaName, schema, loaderTexts) {
      const apiKey = document.getElementById('openai-api-key').value.trim();
      if (!apiKey) {
        showToast("OpenAI API Key를 상단 설정에서 먼저 입력해주세요!");
        throw new Error("API Key missing");
      }

      const loader = document.getElementById('export-loader');
      if (loader && loaderTexts) {
        document.getElementById('loader-title').innerText = loaderTexts.title || "AI 작업 중...";
        document.getElementById('loader-subtitle').innerText = loaderTexts.subtitle || "요청을 처리하고 있습니다.";
        loader.classList.remove('hidden');
      }

      try {
        const modelName = document.getElementById('openai-model').value || 'gpt-4o';
        const url = `https://api.openai.com/v1/chat/completions`;

        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: modelName,
            messages: [{ role: "user", content: prompt }],
            response_format: {
              type: "json_schema",
              json_schema: {
                name: schemaName,
                strict: true,
                schema: schema
              }
            },
            temperature: 0.7
          })
        });

        if (!response.ok) {
          const errBody = await response.text();
          console.error("OpenAI API Error:", errBody);
          showToast(`API 요청 실패 (${response.status}): 잠시 후 다시 시도해주세요.`);
          throw new Error(`API error ${response.status}`);
        }

        const resData = await response.json();
        return JSON.parse(resData.choices[0].message.content);
      } catch (err) {
        console.error("callOpenAIApi Error:", err);
        showToast("AI 응답을 가져오는 중 오류가 발생했습니다.");
        throw err;
      } finally {
        if (loader) loader.classList.add('hidden');
      }
    }

    // Theme Switcher
    function setTheme(theme) {
      activeTheme = theme;
      
      // Update Buttons highlight
      ['autumn', 'cream', 'modern', 'sakura', 'midnight', 'polaroid', 'minimal', 'magazine'].forEach(t => {
        const btn = document.getElementById(`btn-theme-${t}`);
        if (!btn) return;
        if (t === theme) {
          btn.classList.add('bg-[#ef4444]', 'text-white');
          btn.classList.remove('text-[var(--app-text-sub)]', 'text-[var(--app-text-main)]');
        } else {
          btn.classList.remove('bg-[#ef4444]', 'text-white');
          btn.classList.add('text-[var(--app-text-sub)]');
        }
      });

      updatePreview();
      autoSaveDraft();
    }

    // Render tabs in sidebar
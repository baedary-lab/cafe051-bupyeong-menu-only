/* =====================================================================
   카페051 부평점 — 매장 설정 파일 (조회 전용 메뉴판)
   ---------------------------------------------------------------------
   ★ 사장님이 고치는 곳은 이 파일 하나입니다. (SETUP_GUIDE.md 참고)
   - 서버·구글 시트 연결이 없습니다. 주문 기능이 없는 메뉴판이므로
     api·order·admin 설정도 없습니다. 파일만 올리면 바로 동작합니다.
   ===================================================================== */
window.CAFE051_CONFIG = {
  "store": {
    "brand": "카페051",
    "branch": "부평점",
    "branchEn": "Bupyeong",
    "addressKo": "부산광역시 중구 광복로 5-1 1층 (부평동2가 27-4)",
    "addressEn": "1F, 5-1 Gwangbok-ro, Jung-gu, Busan (27-4 Bupyeong-dong 2-ga)",
    "phone": "0507-2085-3625",
    "hoursKo": "매일 11:00 ~ 23:00",
    "hoursEn": "Daily 11:00–23:00 (Fri–Sat until 00:30)",
    "closedKo": "네이버 플레이스 기준 · 등록된 정기휴무 없음",
    "closedEn": "Per Naver Place · no regular closing day listed",
    "hoursSource": "네이버 플레이스 (2026-12-10 확인)",
    "hours": [
      {
        "day": 0,
        "open": 660,
        "close": 1380
      },
      {
        "day": 1,
        "open": 660,
        "close": 1380
      },
      {
        "day": 2,
        "open": 660,
        "close": 1380
      },
      {
        "day": 3,
        "open": 660,
        "close": 1380
      },
      {
        "day": 4,
        "open": 660,
        "close": 1380
      },
      {
        "day": 5,
        "open": 660,
        "close": 1470
      },
      {
        "day": 6,
        "open": 660,
        "close": 1470
      }
    ],
    "openHour": 11,
    "openMinute": 0,
    "closeHour": 23,
    "closeMinute": 0,
    "closedWeekend": false,
    "facilities": [
      "parking",
      "takeout",
      "wifi"
    ],
    "mapNaver": "https://map.naver.com/p/entry/place/1771074214",
    "mapGoogle": "https://www.google.com/maps/search/?api=1&query=%EC%B9%B4%ED%8E%98051+%EB%B6%80%ED%8F%89%EC%A0%90",
    "instagram": ""
  },
  "payments": {
    "card": true,
    "cash": true,
    "naver": true,
    "alipay": false,
    "wechat": false
  },
  "promotions": [
    {
      "id": "won100",
      "on": true,
      "emoji": "💙",
      "badge": "appOnly",
      "from": "2026-12-01",
      "to": "2026-12-31",
      "source": "카페051 부평점 패스오더 매장 이벤트(2026-12-09 확인)",
      "title": {
        "ko": "부평점 100원 아메리카노",
        "en": "₩100 Americano at Bupyeong",
        "ja": "プピョン店 100ウォンアメリカーノ",
        "zh": "富平店100韩元美式",
        "tw": "富平店100韓元美式",
        "vi": "Americano 100 won tại Bupyeong",
        "th": "อเมริกาโน่ 100 วอน สาขาบูพยอง",
        "ru": "Американо за 100 вон в Пупхёне",
        "fr": "Americano à 100 ₩ à Bupyeong",
        "de": "100-Won-Americano in Bupyeong",
        "es": "Americano a 100 ₩ en Bupyeong",
        "id": "Americano 100 won di Bupyeong",
        "tl": "100 won na Americano sa Bupyeong"
      },
      "body": {
        "ko": "카페051 앱·패스오더로 주문하면 아메리카노 100원 (테이크아웃 한정, 준비 수량 소진 시 종료)",
        "en": "Americano for ₩100 when ordering in the Cafe051 app or PassOrder (takeout only, while stock lasts)",
        "ja": "カフェ051アプリ・パスオーダー注文でアメリカーノ100ウォン（テイクアウト限定・在庫終了まで）",
        "zh": "通过Cafe051 App或PassOrder下单，美式100韩元（仅外带，售完为止）",
        "tw": "透過Cafe051 App或PassOrder下單，美式100韓元（僅外帶，售完為止）",
        "vi": "Đặt qua app Cafe051 hoặc PassOrder: Americano 100 won (chỉ mang đi, đến khi hết)",
        "th": "สั่งผ่านแอป Cafe051 หรือ PassOrder อเมริกาโน่ 100 วอน (กลับบ้านเท่านั้น จนกว่าจะหมด)",
        "ru": "Американо за 100 вон при заказе в приложении Cafe051 или PassOrder (только навынос, пока есть запас)",
        "fr": "Americano à 100 ₩ via l'app Cafe051 ou PassOrder (à emporter, jusqu'à épuisement)",
        "de": "Americano für 100 ₩ bei Bestellung über die Cafe051-App oder PassOrder (nur zum Mitnehmen, solange Vorrat reicht)",
        "es": "Americano por 100 ₩ pidiendo en la app Cafe051 o PassOrder (solo para llevar, hasta agotar existencias)",
        "id": "Americano 100 won lewat aplikasi Cafe051 atau PassOrder (hanya bawa pulang, selama persediaan)",
        "tl": "Americano na 100 won kapag sa app ng Cafe051 o PassOrder (takeout lang, habang may stock)"
      }
    },
    {
      "id": "stamp",
      "on": true,
      "emoji": "☕",
      "badge": "limited",
      "from": "",
      "to": "",
      "source": "카페051 부평점 패스오더 매장 안내(스탬프 10개 적립 시 2,000원 할인 쿠폰)",
      "title": {
        "ko": "스탬프 10개 = 2,000원 할인",
        "en": "10 stamps = ₩2,000 off",
        "ja": "スタンプ10個で2,000ウォン割引",
        "zh": "集满10个印章 = 减免2,000韩元",
        "tw": "集滿10個印章 = 折抵2,000韓元",
        "vi": "10 tem = giảm 2.000 won",
        "th": "ครบ 10 แสตมป์ ลด 2,000 วอน",
        "ru": "10 штампов = скидка 2 000 вон",
        "fr": "10 tampons = 2 000 ₩ de remise",
        "de": "10 Stempel = 2.000 ₩ Rabatt",
        "es": "10 sellos = 2.000 ₩ de descuento",
        "id": "10 stempel = diskon 2.000 won",
        "tl": "10 stamp = 2,000 won discount"
      },
      "body": {
        "ko": "음료 1잔당 스탬프 1개. 10개를 모으면 2,000원 할인 쿠폰을 드려요.",
        "en": "One stamp per drink. Collect 10 and get a ₩2,000 discount coupon.",
        "ja": "1杯ごとにスタンプ1個。10個で2,000ウォン割引クーポン。",
        "zh": "每杯1个印章，集满10个可获得2,000韩元优惠券。",
        "tw": "每杯1個印章，集滿10個可獲得2,000韓元折價券。",
        "vi": "Mỗi ly 1 tem. Đủ 10 tem nhận phiếu giảm 2.000 won.",
        "th": "1 แก้วได้ 1 แสตมป์ ครบ 10 ดวงรับคูปองลด 2,000 วอน",
        "ru": "Один штамп за напиток. Соберите 10 и получите купон на 2 000 вон.",
        "fr": "Un tampon par boisson. 10 tampons = bon de remise de 2 000 ₩.",
        "de": "Ein Stempel pro Getränk. Bei 10 Stempeln gibt es einen 2.000-₩-Gutschein.",
        "es": "Un sello por bebida. Con 10 sellos recibes un cupón de 2.000 ₩.",
        "id": "Satu stempel per minuman. Kumpulkan 10, dapat kupon diskon 2.000 won.",
        "tl": "Isang stamp bawat inumin. Kapag naka-10, may 2,000 won na discount coupon."
      }
    },
    {
      "id": "calendar",
      "on": true,
      "emoji": "🎁",
      "badge": "limited",
      "from": "2026-12-01",
      "to": "2026-12-31",
      "source": "카페051 브랜드 론칭 10주년 이벤트(이데일리 2026-11-30 보도)",
      "title": {
        "ko": "10주년 캘린더 증정 (12/1~)",
        "en": "10th anniversary calendar (from Dec 1)",
        "ja": "10周年カレンダープレゼント（12/1〜）",
        "zh": "10周年日历赠送（12/1起）",
        "tw": "10週年日曆贈送（12/1起）",
        "vi": "Lịch kỷ niệm 10 năm (từ 1/12)",
        "th": "ปฏิทินครบ 10 ปี (ตั้งแต่ 1 ธ.ค.)",
        "ru": "Календарь к 10-летию (с 1 дек.)",
        "fr": "Calendrier des 10 ans (dès le 1er déc.)",
        "de": "10-Jahre-Kalender (ab 1. Dez.)",
        "es": "Calendario del 10.º aniversario (desde el 1/12)",
        "id": "Kalender 10 tahun (mulai 1 Des)",
        "tl": "10th anniversary calendar (mula Dis 1)"
      },
      "body": {
        "ko": "웰니스 음료 1종 포함 10,000원 이상 구매 시 2027년 캘린더 증정 · 매장별 한정 수량",
        "en": "Spend ₩10,000+ including one wellness drink and get a 2027 calendar · limited stock per store",
        "ja": "ウェルネスドリンク1種を含む10,000ウォン以上で2027年カレンダー進呈・店舗ごとに数量限定",
        "zh": "含1款健康饮品消费满10,000韩元赠送2027年日历 · 各门店数量有限",
        "tw": "含1款健康飲品消費滿10,000韓元贈送2027年日曆 · 各門市數量有限",
        "vi": "Mua từ 10.000 won có 1 đồ uống wellness để nhận lịch 2027 · số lượng giới hạn",
        "th": "ซื้อครบ 10,000 วอน รวมเครื่องดื่มเวลเนส รับปฏิทินปี 2027 · จำนวนจำกัด",
        "ru": "При покупке от 10 000 вон, включая 1 напиток wellness, — календарь на 2027 год · ограниченный тираж",
        "fr": "Dès 10 000 ₩ d'achat avec 1 boisson wellness : calendrier 2027 · stock limité",
        "de": "Ab 10.000 ₩ Einkauf inkl. 1 Wellness-Getränk: Kalender 2027 · begrenzte Auflage",
        "es": "Con 10.000 ₩ de compra que incluya 1 bebida wellness: calendario 2027 · unidades limitadas",
        "id": "Belanja 10.000 won termasuk 1 minuman wellness dapat kalender 2027 · jumlah terbatas",
        "tl": "Sa 10,000 won na bilihin kasama ang 1 wellness drink, may 2027 calendar · limitado"
      }
    },
    {
      "id": "mug",
      "on": true,
      "emoji": "🍵",
      "badge": "limited",
      "from": "2026-12-07",
      "to": "2026-12-31",
      "source": "카페051 브랜드 론칭 10주년 이벤트(이데일리 2026-11-30 보도)",
      "title": {
        "ko": "10주년 머그컵 증정 (12/7~)",
        "en": "10th anniversary mug (from Dec 7)",
        "ja": "10周年マグカップ（12/7〜）",
        "zh": "10周年马克杯（12/7起）",
        "tw": "10週年馬克杯（12/7起）",
        "vi": "Cốc kỷ niệm 10 năm (từ 7/12)",
        "th": "แก้วครบ 10 ปี (ตั้งแต่ 7 ธ.ค.)",
        "ru": "Кружка к 10-летию (с 7 дек.)",
        "fr": "Mug des 10 ans (dès le 7 déc.)",
        "de": "10-Jahre-Tasse (ab 7. Dez.)",
        "es": "Taza del 10.º aniversario (desde el 7/12)",
        "id": "Mug 10 tahun (mulai 7 Des)",
        "tl": "10th anniversary mug (mula Dis 7)"
      },
      "body": {
        "ko": "신메뉴(리얼 초코 브라우니·아메리칸 뉴욕 쿠키) 1종 포함 9,000원 이상 구매 시 머그컵 증정 · 한정 수량",
        "en": "Spend ₩9,000+ including a new item (brownie or New York cookie) and get a mug · limited stock",
        "ja": "新メニュー（ブラウニー・NYクッキー）1種を含む9,000ウォン以上でマグカップ進呈・数量限定",
        "zh": "含1款新品（布朗尼·纽约曲奇）消费满9,000韩元赠送马克杯 · 数量有限",
        "tw": "含1款新品（布朗尼·紐約餅乾）消費滿9,000韓元贈送馬克杯 · 數量有限",
        "vi": "Mua từ 9.000 won có 1 món mới (brownie hoặc bánh quy NY) nhận cốc · số lượng giới hạn",
        "th": "ซื้อครบ 9,000 วอน รวมเมนูใหม่ (บราวนี่หรือคุกกี้) รับแก้ว · จำนวนจำกัด",
        "ru": "При покупке от 9 000 вон, включая новинку (брауни или печенье), — кружка · ограниченный тираж",
        "fr": "Dès 9 000 ₩ avec une nouveauté (brownie ou cookie) : mug · stock limité",
        "de": "Ab 9.000 ₩ inkl. einer Neuheit (Brownie oder Cookie): Tasse · begrenzte Auflage",
        "es": "Con 9.000 ₩ de compra que incluya una novedad (brownie o cookie): taza · unidades limitadas",
        "id": "Belanja 9.000 won termasuk menu baru (brownie/cookie) dapat mug · jumlah terbatas",
        "tl": "Sa 9,000 won na bilihin kasama ang bagong menu (brownie o cookie), may mug · limitado"
      }
    },
    {
      "id": "tenthday",
      "on": true,
      "emoji": "🎂",
      "badge": "appOnly",
      "from": "2026-12-24",
      "to": "2026-12-24",
      "source": "카페051 10주년 당일 이벤트(이데일리 2026-11-30 보도)",
      "title": {
        "ko": "12/24 10주년 — 10년 전 가격",
        "en": "Dec 24 — 10th anniversary prices",
        "ja": "12/24 10周年 — 10年前の価格",
        "zh": "12/24 10周年 — 十年前的价格",
        "tw": "12/24 10週年 — 十年前價格",
        "vi": "24/12 — giá 10 năm trước",
        "th": "24 ธ.ค. ราคาครบ 10 ปี",
        "ru": "24 дек. — 10 лет: цены 10-летней давности",
        "fr": "24 déc. — 10 ans : prix d'il y a 10 ans",
        "de": "24. Dez. — 10 Jahre: Preise von damals",
        "es": "24 dic. — 10 años: precios de hace 10 años",
        "id": "24 Des — 10 tahun: harga 10 tahun lalu",
        "tl": "Dis 24 — 10 taon: presyong 10 taon na ang nakalipas"
      },
      "body": {
        "ko": "카페051 앱 주문 한정: 아메리카노 1,500원 · 카페라떼 2,000원 · 설향우유 3,800원",
        "en": "App orders only: Americano ₩1,500 · Cafe Latte ₩2,000 · Seolhyang milk ₩3,800",
        "ja": "カフェ051アプリ注文限定：アメリカーノ1,500ウォン・カフェラテ2,000ウォン・いちごミルク3,800ウォン",
        "zh": "仅限App下单：美式1,500韩元 · 拿铁2,000韩元 · 草莓牛奶3,800韩元",
        "tw": "僅限App下單：美式1,500韓元 · 拿鐵2,000韓元 · 草莓牛奶3,800韓元",
        "vi": "Chỉ đơn qua app: Americano 1.500 · Latte 2.000 · Sữa dâu 3.800 won",
        "th": "เฉพาะสั่งผ่านแอป: อเมริกาโน่ 1,500 · ลาเต้ 2,000 · นมสตรอว์เบอร์รี 3,800 วอน",
        "ru": "Только заказы в приложении: американо 1 500 · латте 2 000 · клубничное молоко 3 800 вон",
        "fr": "Commandes app uniquement : americano 1 500 ₩ · latte 2 000 ₩ · lait fraise 3 800 ₩",
        "de": "Nur App-Bestellungen: Americano 1.500 ₩ · Latte 2.000 ₩ · Erdbeermilch 3.800 ₩",
        "es": "Solo pedidos en la app: americano 1.500 ₩ · latte 2.000 ₩ · leche de fresa 3.800 ₩",
        "id": "Hanya pesanan aplikasi: americano 1.500 · latte 2.000 · susu stroberi 3.800 won",
        "tl": "App orders lang: americano 1,500 · latte 2,000 · strawberry milk 3,800 won"
      }
    }
  ]
};

/* =====================================================================
   카페051 부평점 — 매장 설정 파일 (조회 전용 메뉴판)
   ---------------------------------------------------------------------
   ★ 사장님이 고치는 곳은 이 파일 하나입니다. (SETUP_GUIDE.md 참고)
   - 서버·구글 시트 연결이 없습니다. 주문 기능이 없는 메뉴판이므로
     api·order·admin 설정도 없습니다. 파일만 올리면 바로 동작합니다.
   - promotions[] 한 항목 = 상단 이벤트 배너 1장 + 눌렀을 때 열리는 상세 팝업.
     img(로컬 이미지 경로)·link(본사 공식 원문)·who(대상)·detail(내용)·
     notes(유의사항 목록)를 13개 언어로 적습니다. 없는 항목은 비워 두면
     팝업이 이미지·링크 없이 깔끔하게 뜹니다.
   ===================================================================== */
window.CAFE051_CONFIG = {
  "store": {
    "brand": "카페051",
    "branch": "부평점",
    "branchEn": "Bupyeong",
    "addressKo": "부산광역시 중구 광복로 5-1 1층 (부평동2가 27-4)",
    "addressEn": "1F, 5-1 Gwangbok-ro, Jung-gu, Busan (27-4 Bupyeong-dong 2-ga)",
    "phone": "0507-2085-3625",
    "hoursKo": "매일 11:00 ~ 23:00 (금·토 00:30까지)",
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
      "badges": [
        "appOnly",
        "limited",
        "verify"
      ],
      "from": "2026-12-01",
      "to": "2026-12-31",
      "verify": true,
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
      },
      "who": {
        "ko": "카페051 앱·패스오더로 주문하는 부평점 방문 고객",
        "en": "Guests at the Bupyeong store ordering in the Cafe051 app or PassOrder",
        "ja": "カフェ051アプリ・パスオーダーで注文するプピョン店のお客様",
        "zh": "通过Cafe051 App或PassOrder下单的富平店顾客",
        "tw": "透過Cafe051 App或PassOrder下單的富平店顧客",
        "vi": "Khách đến cửa hàng Bupyeong đặt hàng qua ứng dụng Cafe051 hoặc PassOrder",
        "th": "ลูกค้าที่สาขาบูพยองซึ่งสั่งผ่านแอป Cafe051 หรือ PassOrder",
        "ru": "Гости кафе в Пупхёне, заказывающие в приложении Cafe051 или PassOrder",
        "fr": "Clients du magasin de Bupyeong commandant via l'app Cafe051 ou PassOrder",
        "de": "Gäste der Filiale Bupyeong, die über die Cafe051-App oder PassOrder bestellen",
        "es": "Clientes de la tienda de Bupyeong que piden con la app Cafe051 o PassOrder",
        "id": "Pelanggan toko Bupyeong yang memesan lewat aplikasi Cafe051 atau PassOrder",
        "tl": "Mga customer ng Bupyeong store na umoorder sa Cafe051 app o PassOrder"
      },
      "detail": {
        "ko": "카페051 앱 또는 패스오더로 아메리카노를 주문하면 100원에 드립니다. 테이크아웃(포장) 주문에 한합니다.",
        "en": "Order an Americano for ₩100 in the Cafe051 app or PassOrder. Takeout (to-go) orders only.",
        "ja": "カフェ051アプリまたはパスオーダーでアメリカーノを注文すると100ウォンでご提供します。テイクアウト（持ち帰り）限定です。",
        "zh": "通过Cafe051 App或PassOrder下单美式咖啡只需100韩元。仅限外带（打包）订单。",
        "tw": "透過Cafe051 App或PassOrder下單美式咖啡只要100韓元。僅限外帶（打包）訂單。",
        "vi": "Đặt Americano với giá 100 won qua ứng dụng Cafe051 hoặc PassOrder. Chỉ áp dụng cho đơn mang đi.",
        "th": "สั่งอเมริกาโน่ราคา 100 วอนผ่านแอป Cafe051 หรือ PassOrder เฉพาะออร์เดอร์กลับบ้านเท่านั้น",
        "ru": "Американо за 100 вон при заказе в приложении Cafe051 или PassOrder. Только навынос.",
        "fr": "Un americano à 100 ₩ via l'app Cafe051 ou PassOrder. À emporter uniquement.",
        "de": "Americano für 100 ₩ über die Cafe051-App oder PassOrder. Nur zum Mitnehmen.",
        "es": "Americano por 100 ₩ con la app Cafe051 o PassOrder. Solo para llevar.",
        "id": "Americano 100 won lewat aplikasi Cafe051 atau PassOrder. Hanya untuk dibawa pulang.",
        "tl": "Americano na 100 won sa Cafe051 app o PassOrder. Takeout lang."
      },
      "notes": [
        {
          "ko": "카페051 앱·패스오더 주문에 한해 적용됩니다.",
          "en": "Applies only to orders placed in the Cafe051 app or PassOrder.",
          "ja": "カフェ051アプリ・パスオーダーでの注文に限り適用されます。",
          "zh": "仅适用于Cafe051 App或PassOrder的订单。",
          "tw": "僅適用於Cafe051 App或PassOrder的訂單。",
          "vi": "Chỉ áp dụng cho đơn đặt qua ứng dụng Cafe051 hoặc PassOrder.",
          "th": "ใช้ได้เฉพาะออร์เดอร์ที่สั่งผ่านแอป Cafe051 หรือ PassOrder",
          "ru": "Действует только для заказов в приложении Cafe051 или PassOrder.",
          "fr": "Valable uniquement pour les commandes via l'app Cafe051 ou PassOrder.",
          "de": "Gilt nur für Bestellungen über die Cafe051-App oder PassOrder.",
          "es": "Solo válido para pedidos en la app Cafe051 o PassOrder.",
          "id": "Hanya berlaku untuk pesanan lewat aplikasi Cafe051 atau PassOrder.",
          "tl": "Para lang sa mga order sa Cafe051 app o PassOrder."
        },
        {
          "ko": "준비된 수량이 소진되면 조기 종료될 수 있습니다.",
          "en": "The offer may end early once the prepared quantity is gone.",
          "ja": "用意した数量がなくなり次第、早期終了する場合があります。",
          "zh": "准备的份数售完后可能提前结束。",
          "tw": "準備的數量售完後可能提前結束。",
          "vi": "Ưu đãi có thể kết thúc sớm khi hết số lượng đã chuẩn bị.",
          "th": "อาจสิ้นสุดก่อนกำหนดเมื่อของที่เตรียมไว้หมด",
          "ru": "Акция может закончиться раньше, когда закончится подготовленное количество.",
          "fr": "L'offre peut se terminer plus tôt une fois la quantité prévue épuisée.",
          "de": "Das Angebot kann früher enden, wenn die vorbereitete Menge aufgebraucht ist.",
          "es": "La oferta puede terminar antes cuando se agote la cantidad preparada.",
          "id": "Promo bisa berakhir lebih awal jika jumlah yang disiapkan habis.",
          "tl": "Maaaring matapos nang mas maaga kapag naubos ang nakahandang dami."
        },
        {
          "ko": "부평점 진행 여부와 남은 수량은 매장에서 확인해 주세요.",
          "en": "Please check at the Bupyeong store for participation and remaining stock.",
          "ja": "プピョン店での実施状況と残数は店舗でご確認ください。",
          "zh": "富平店是否参与及剩余数量请向门店确认。",
          "tw": "富平店是否參與及剩餘數量請向門市確認。",
          "vi": "Vui lòng hỏi cửa hàng Bupyeong về việc áp dụng và số lượng còn lại.",
          "th": "โปรดสอบถามสาขาบูพยองเรื่องการร่วมกิจกรรมและจำนวนคงเหลือ",
          "ru": "Уточните в кафе в Пупхёне, действует ли акция и сколько осталось.",
          "fr": "Renseignez-vous au magasin de Bupyeong (participation et stock restant).",
          "de": "Fragen Sie in der Filiale Bupyeong nach Teilnahme und Restbestand.",
          "es": "Consulta en la tienda de Bupyeong la participación y las unidades restantes.",
          "id": "Tanyakan di toko Bupyeong soal penerapan dan sisa stok.",
          "tl": "Itanong sa Bupyeong store kung kasama at ilan ang natitira."
        }
      ]
    },
    {
      "id": "stamp",
      "on": true,
      "emoji": "☕",
      "badges": [
        "limited",
        "verify"
      ],
      "from": "",
      "to": "",
      "verify": true,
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
      },
      "who": {
        "ko": "부평점에서 음료를 주문하는 고객",
        "en": "Guests ordering drinks at the Bupyeong store",
        "ja": "プピョン店でドリンクをご注文のお客様",
        "zh": "在富平店点单饮品的顾客",
        "tw": "在富平店點購飲品的顧客",
        "vi": "Khách gọi đồ uống tại cửa hàng Bupyeong",
        "th": "ลูกค้าที่สั่งเครื่องดื่มที่สาขาบูพยอง",
        "ru": "Гости, заказывающие напитки в кафе в Пупхёне",
        "fr": "Clients commandant une boisson au magasin de Bupyeong",
        "de": "Gäste, die in der Filiale Bupyeong ein Getränk bestellen",
        "es": "Clientes que piden una bebida en la tienda de Bupyeong",
        "id": "Pelanggan yang memesan minuman di toko Bupyeong",
        "tl": "Mga customer na umoorder ng inumin sa Bupyeong store"
      },
      "detail": {
        "ko": "음료 1잔당 스탬프 1개를 적립해, 10개를 모으면 2,000원 할인 쿠폰을 드립니다.",
        "en": "One stamp per drink. Collect 10 stamps and receive a ₩2,000 discount coupon.",
        "ja": "1杯ごとにスタンプ1個を押印し、10個集めると2,000ウォン割引クーポンを差し上げます。",
        "zh": "每杯饮品集1个印章，集满10个赠送2,000韩元优惠券。",
        "tw": "每杯飲品集1個印章，集滿10個贈送2,000韓元折價券。",
        "vi": "Mỗi ly được 1 tem. Đủ 10 tem nhận phiếu giảm giá 2.000 won.",
        "th": "1 แก้วได้ 1 แสตมป์ ครบ 10 ดวงรับคูปองส่วนลด 2,000 วอน",
        "ru": "Один штамп за напиток. Соберите 10 и получите купон на скидку 2 000 вон.",
        "fr": "Un tampon par boisson. À 10 tampons, vous recevez un bon de 2 000 ₩.",
        "de": "Ein Stempel pro Getränk. Bei 10 Stempeln erhalten Sie einen 2.000-₩-Gutschein.",
        "es": "Un sello por bebida. Con 10 sellos recibes un cupón de 2.000 ₩.",
        "id": "Satu stempel per minuman. Kumpulkan 10 dan dapat kupon diskon 2.000 won.",
        "tl": "Isang stamp bawat inumin. Kapag naka-10, may 2,000 won na discount coupon."
      },
      "notes": [
        {
          "ko": "스탬프 적립과 쿠폰 사용 방법은 매장에서 확인해 주세요.",
          "en": "Please ask the store how stamps are collected and used.",
          "ja": "スタンプの押印方法とクーポンのご利用方法は店舗でご確認ください。",
          "zh": "盖章方式和优惠券使用方法请向门店确认。",
          "tw": "蓋章方式與折價券使用方法請向門市確認。",
          "vi": "Cách tích tem và dùng phiếu vui lòng hỏi cửa hàng.",
          "th": "วิธีสะสมแสตมป์และการใช้คูปอง โปรดสอบถามที่ร้าน",
          "ru": "Как ставятся штампы и как использовать купон, уточните в кафе.",
          "fr": "Demandez au magasin comment les tampons sont apposés et utilisés.",
          "de": "Fragen Sie im Geschäft, wie Stempel vergeben und Gutscheine eingelöst werden.",
          "es": "Pregunta en la tienda cómo se sellan y se usan los cupones.",
          "id": "Tanyakan di toko cara pengumpulan stempel dan pemakaian kupon.",
          "tl": "Itanong sa store kung paano ang stamp at paggamit ng coupon."
        },
        {
          "ko": "쿠폰 사용 조건과 유효기간은 매장 안내를 따릅니다.",
          "en": "Coupon conditions and validity follow the store's notice.",
          "ja": "クーポンの利用条件・有効期限は店舗の案内に従います。",
          "zh": "优惠券使用条件和有效期以门店公告为准。",
          "tw": "折價券使用條件與有效期限以門市公告為準。",
          "vi": "Điều kiện và thời hạn của phiếu theo thông báo tại cửa hàng.",
          "th": "เงื่อนไขและอายุคูปองเป็นไปตามประกาศที่ร้าน",
          "ru": "Условия и срок действия купона — по информации в кафе.",
          "fr": "Les conditions et la validité du bon suivent l'affichage en magasin.",
          "de": "Bedingungen und Gültigkeit des Gutscheins gelten wie im Geschäft angegeben.",
          "es": "Las condiciones y la validez del cupón siguen el aviso de la tienda.",
          "id": "Syarat dan masa berlaku kupon mengikuti pemberitahuan di toko.",
          "tl": "Ang conditions at validity ng coupon ay ayon sa patakaran ng store."
        },
        {
          "ko": "부평점 스탬프 운영은 매장에서 확인해 주세요.",
          "en": "Please check the Bupyeong store for how the stamp card runs.",
          "ja": "プピョン店のスタンプ実施状況は店舗でご確認ください。",
          "zh": "富平店的印章活动请向门店确认。",
          "tw": "富平店的印章活動請向門市確認。",
          "vi": "Tình trạng tích tem tại cửa hàng Bupyeong vui lòng hỏi cửa hàng.",
          "th": "สอบถามเรื่องแสตมป์ที่สาขาบูพยองได้ที่ร้าน",
          "ru": "Уточните в кафе в Пупхёне, как работает карта штампов.",
          "fr": "Renseignez-vous au magasin de Bupyeong sur les tampons.",
          "de": "Fragen Sie in der Filiale Bupyeong nach dem Stempelprogramm.",
          "es": "Consulta en la tienda de Bupyeong cómo funciona el sellado.",
          "id": "Tanyakan di toko Bupyeong soal program stempel.",
          "tl": "Itanong sa Bupyeong store ang tungkol sa stamp."
        }
      ]
    },
    {
      "id": "calendar",
      "on": true,
      "emoji": "🎁",
      "badges": [
        "limited"
      ],
      "from": "2026-12-01",
      "to": "2026-12-31",
      "untilStock": true,
      "img": "assets/events/anniv-calendar.webp",
      "link": "https://www.instagram.com/p/DgMoP_cEk-I/",
      "source": "카페051 공식 인스타그램 10주년 게시물(2026-12-10 확인) · 이데일리 2026-11-30 보도",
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
      },
      "who": {
        "ko": "웰니스 음료 1종을 포함해 10,000원 이상 구매한 고객",
        "en": "Guests spending ₩10,000 or more, including one wellness drink",
        "ja": "ウェルネスドリンク1種を含む10,000ウォン以上のお買い上げのお客様",
        "zh": "含1款健康饮品、消费满10,000韩元的顾客",
        "tw": "含1款健康飲品、消費滿10,000韓元的顧客",
        "vi": "Khách mua từ 10.000 won trở lên, có 1 đồ uống wellness",
        "th": "ลูกค้าซื้อครบ 10,000 วอนขึ้นไป โดยมีเครื่องดื่มเวลเนส 1 รายการ",
        "ru": "Гости, купившие от 10 000 вон, включая один напиток wellness",
        "fr": "Clients avec 10 000 ₩ d'achat ou plus, dont une boisson wellness",
        "de": "Gäste mit einem Einkauf ab 10.000 ₩ inklusive eines Wellness-Getränks",
        "es": "Clientes con una compra de 10.000 ₩ o más que incluya una bebida wellness",
        "id": "Pelanggan dengan belanja minimal 10.000 won termasuk 1 minuman wellness",
        "tl": "Mga customer na bumili ng 10,000 won pataas kasama ang 1 wellness drink"
      },
      "detail": {
        "ko": "브랜드 캐릭터 '오일이' 일러스트가 담긴 2027년 데스크 캘린더를 증정합니다. 12달마다 다른 오일이의 모습을 볼 수 있습니다.",
        "en": "Receive a 2027 desk calendar illustrated with Oil-i, the brand character — a different Oil-i for each of the 12 months.",
        "ja": "ブランドキャラクター「オイルイ」のイラスト入り2027年デスクカレンダーを差し上げます。12か月それぞれ違うオイルイの姿が楽しめます。",
        "zh": "赠送印有品牌角色“오일이(Oil-i)”插画的2027年台历，12个月每月都有不同的오일이形象。",
        "tw": "贈送印有品牌角色「오일이(Oil-i)」插畫的2027年桌曆，12個月每個月都有不同的오일이模樣。",
        "vi": "Tặng lịch để bàn 2027 có hình nhân vật thương hiệu Oil-i, mỗi tháng một dáng Oil-i khác nhau.",
        "th": "รับปฏิทินตั้งโต๊ะปี 2027 ที่มีภาพมาสคอต Oil-i โดยแต่ละเดือนเป็น Oil-i คนละท่า",
        "ru": "Подарок — настольный календарь на 2027 год с иллюстрациями маскота Oil-i: свой на каждый месяц.",
        "fr": "Recevez un calendrier de bureau 2027 illustré par Oil-i, la mascotte : une illustration différente pour chacun des 12 mois.",
        "de": "Sie erhalten einen Tischkalender 2027 mit Illustrationen des Maskottchens Oil-i – für jeden der 12 Monate ein anderes Motiv.",
        "es": "Recibe un calendario de escritorio 2027 ilustrado con Oil-i, la mascota: una imagen distinta para cada mes.",
        "id": "Dapatkan kalender meja 2027 bergambar maskot Oil-i yang berbeda setiap bulan.",
        "tl": "Makakuha ng 2027 desk calendar na may ilustrasyon ng maskot na Oil-i, iba-iba kada buwan."
      },
      "notes": [
        {
          "ko": "증정품은 매장별 한정 수량으로, 소진 시 조기 종료됩니다.",
          "en": "Giveaways are limited per store and end early when they run out.",
          "ja": "ノベルティは店舗ごとの数量限定で、なくなり次第終了します。",
          "zh": "赠品各门店数量有限，送完提前结束。",
          "tw": "贈品各門市數量有限，送完提前結束。",
          "vi": "Quà tặng giới hạn theo từng cửa hàng, hết sớm thì kết thúc sớm.",
          "th": "ของแถมจำกัดจำนวนในแต่ละสาขา หมดแล้วอาจสิ้นสุดก่อนกำหนด",
          "ru": "Подарки ограничены по каждому кафе и заканчиваются при исчерпании.",
          "fr": "Les cadeaux sont limités par magasin et s'arrêtent à épuisement.",
          "de": "Die Geschenke sind pro Filiale begrenzt und enden bei Erschöpfung.",
          "es": "Las unidades son limitadas por tienda y terminan al agotarse.",
          "id": "Hadiah terbatas per toko dan berakhir saat habis.",
          "tl": "Limitado ang giveaway kada store at natatapos kapag naubos."
        },
        {
          "ko": "증정품은 영수증 1장당 1개 제공됩니다.",
          "en": "One giveaway per receipt.",
          "ja": "ノベルティはレシート1枚につき1個のお渡しです。",
          "zh": "每张收据赠送1个。",
          "tw": "每張收據贈送1個。",
          "vi": "Mỗi hóa đơn nhận 1 quà tặng.",
          "th": "ใบเสร็จ 1 ใบรับของแถม 1 ชิ้น",
          "ru": "Один подарок на один чек.",
          "fr": "Un cadeau par ticket.",
          "de": "Ein Geschenk pro Bon.",
          "es": "Un regalo por recibo.",
          "id": "Satu hadiah per struk.",
          "tl": "Isang giveaway kada resibo."
        },
        {
          "ko": "부평점 재고는 매장에서 확인해 주세요.",
          "en": "Please check the Bupyeong store for stock.",
          "ja": "プピョン店の在庫は店舗でご確認ください。",
          "zh": "富平店库存请向门店确认。",
          "tw": "富平店庫存請向門市確認。",
          "vi": "Vui lòng hỏi cửa hàng Bupyeong về tồn kho.",
          "th": "สอบถามสต็อกที่สาขาบูพยองได้ที่ร้าน",
          "ru": "Уточните наличие в кафе в Пупхёне.",
          "fr": "Renseignez-vous sur le stock au magasin de Bupyeong.",
          "de": "Fragen Sie in der Filiale Bupyeong nach dem Bestand.",
          "es": "Consulta el stock en la tienda de Bupyeong.",
          "id": "Tanyakan stok di toko Bupyeong.",
          "tl": "Itanong sa Bupyeong store ang stock."
        }
      ]
    },
    {
      "id": "mug",
      "on": true,
      "emoji": "🍵",
      "badges": [
        "limited"
      ],
      "from": "2026-12-07",
      "to": "2026-12-31",
      "untilStock": true,
      "img": "assets/events/anniv-mug.webp",
      "link": "https://www.instagram.com/p/DgMoP_cEk-I/",
      "source": "카페051 공식 인스타그램 10주년 게시물(2026-12-10 확인) · 이데일리 2026-11-30 보도",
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
      },
      "who": {
        "ko": "쿠키 또는 브라우니 1종을 포함해 9,000원 이상 구매한 고객",
        "en": "Guests spending ₩9,000 or more, including one cookie or brownie",
        "ja": "クッキーまたはブラウニー1種を含む9,000ウォン以上のお買い上げのお客様",
        "zh": "含1款曲奇或布朗尼、消费满9,000韩元的顾客",
        "tw": "含1款餅乾或布朗尼、消費滿9,000韓元的顧客",
        "vi": "Khách mua từ 9.000 won trở lên, có 1 bánh quy hoặc brownie",
        "th": "ลูกค้าซื้อครบ 9,000 วอนขึ้นไป โดยมีคุกกี้หรือบราวนี่ 1 ชิ้น",
        "ru": "Гости, купившие от 9 000 вон, включая печенье или брауни",
        "fr": "Clients avec 9 000 ₩ d'achat ou plus, dont un cookie ou un brownie",
        "de": "Gäste mit einem Einkauf ab 9.000 ₩ inklusive eines Cookies oder Brownies",
        "es": "Clientes con una compra de 9.000 ₩ o más que incluya una cookie o un brownie",
        "id": "Pelanggan dengan belanja minimal 9.000 won termasuk 1 cookie atau brownie",
        "tl": "Mga customer na bumili ng 9,000 won pataas kasama ang 1 cookie o brownie"
      },
      "detail": {
        "ko": "카페051 로고가 새겨진 10주년 기념 머그컵을 증정합니다. 신메뉴 리얼 초코 브라우니나 아메리칸 뉴욕 쿠키 중 1종을 포함해야 합니다.",
        "en": "Receive a 10th-anniversary mug with the Cafe051 logo. Your order must include one of the new Real Choco Brownie or American New York Cookie.",
        "ja": "カフェ051ロゴ入りの10周年記念マグカップを差し上げます。新メニューのリアルチョコブラウニーまたはアメリカンニューヨーククッキーのいずれか1種を含む必要があります。",
        "zh": "赠送刻有Cafe051标志的10周年纪念马克杯。订单需含新品Real Choco Brownie或American New York Cookie中的1款。",
        "tw": "贈送印有Cafe051標誌的10週年紀念馬克杯。訂單需含新品Real Choco Brownie或American New York Cookie中的1款。",
        "vi": "Tặng cốc kỷ niệm 10 năm in logo Cafe051. Đơn cần có 1 trong hai món mới: Real Choco Brownie hoặc American New York Cookie.",
        "th": "รับแก้วครบ 10 ปีที่มีโลโก้ Cafe051 โดยในออร์เดอร์ต้องมี Real Choco Brownie หรือ American New York Cookie อย่างน้อย 1 อย่าง",
        "ru": "Подарок — кружка к 10-летию с логотипом Cafe051. В заказе должен быть Real Choco Brownie или American New York Cookie.",
        "fr": "Recevez un mug des 10 ans au logo Cafe051. La commande doit contenir un Real Choco Brownie ou un American New York Cookie.",
        "de": "Sie erhalten eine Jubiläumstasse mit Cafe051-Logo. Die Bestellung muss einen Real Choco Brownie oder ein American New York Cookie enthalten.",
        "es": "Recibe una taza del 10.º aniversario con el logo de Cafe051. El pedido debe incluir un Real Choco Brownie o una American New York Cookie.",
        "id": "Dapatkan mug 10 tahun berlogo Cafe051. Pesanan harus berisi Real Choco Brownie atau American New York Cookie.",
        "tl": "Makakuha ng 10th anniversary mug na may logo ng Cafe051. Dapat may Real Choco Brownie o American New York Cookie sa order."
      },
      "notes": [
        {
          "ko": "증정품은 매장별 한정 수량으로, 소진 시 조기 종료됩니다.",
          "en": "Giveaways are limited per store and end early when they run out.",
          "ja": "ノベルティは店舗ごとの数量限定で、なくなり次第終了します。",
          "zh": "赠品各门店数量有限，送完提前结束。",
          "tw": "贈品各門市數量有限，送完提前結束。",
          "vi": "Quà tặng giới hạn theo từng cửa hàng, hết sớm thì kết thúc sớm.",
          "th": "ของแถมจำกัดจำนวนในแต่ละสาขา หมดแล้วอาจสิ้นสุดก่อนกำหนด",
          "ru": "Подарки ограничены по каждому кафе и заканчиваются при исчерпании.",
          "fr": "Les cadeaux sont limités par magasin et s'arrêtent à épuisement.",
          "de": "Die Geschenke sind pro Filiale begrenzt und enden bei Erschöpfung.",
          "es": "Las unidades son limitadas por tienda y terminan al agotarse.",
          "id": "Hadiah terbatas per toko dan berakhir saat habis.",
          "tl": "Limitado ang giveaway kada store at natatapos kapag naubos."
        },
        {
          "ko": "증정품은 영수증 1장당 1개 제공됩니다.",
          "en": "One giveaway per receipt.",
          "ja": "ノベルティはレシート1枚につき1個のお渡しです。",
          "zh": "每张收据赠送1个。",
          "tw": "每張收據贈送1個。",
          "vi": "Mỗi hóa đơn nhận 1 quà tặng.",
          "th": "ใบเสร็จ 1 ใบรับของแถม 1 ชิ้น",
          "ru": "Один подарок на один чек.",
          "fr": "Un cadeau par ticket.",
          "de": "Ein Geschenk pro Bon.",
          "es": "Un regalo por recibo.",
          "id": "Satu hadiah per struk.",
          "tl": "Isang giveaway kada resibo."
        },
        {
          "ko": "부평점 재고는 매장에서 확인해 주세요.",
          "en": "Please check the Bupyeong store for stock.",
          "ja": "プピョン店の在庫は店舗でご確認ください。",
          "zh": "富平店库存请向门店确认。",
          "tw": "富平店庫存請向門市確認。",
          "vi": "Vui lòng hỏi cửa hàng Bupyeong về tồn kho.",
          "th": "สอบถามสต็อกที่สาขาบูพยองได้ที่ร้าน",
          "ru": "Уточните наличие в кафе в Пупхёне.",
          "fr": "Renseignez-vous sur le stock au magasin de Bupyeong.",
          "de": "Fragen Sie in der Filiale Bupyeong nach dem Bestand.",
          "es": "Consulta el stock en la tienda de Bupyeong.",
          "id": "Tanyakan stok di toko Bupyeong.",
          "tl": "Itanong sa Bupyeong store ang stock."
        }
      ]
    },
    {
      "id": "tenthday",
      "on": true,
      "emoji": "🎂",
      "badges": [
        "appOnly"
      ],
      "from": "2026-12-24",
      "to": "2026-12-24",
      "img": "assets/events/anniv-price.webp",
      "link": "https://www.instagram.com/p/DgMoP_cEk-I/",
      "source": "카페051 공식 인스타그램 10주년 게시물(2026-12-10 확인) · 이데일리 2026-11-30 보도",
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
      },
      "who": {
        "ko": "카페051 공식 앱으로 주문하는 고객",
        "en": "Guests ordering in the official Cafe051 app",
        "ja": "カフェ051公式アプリでご注文のお客様",
        "zh": "通过Cafe051官方App下单的顾客",
        "tw": "透過Cafe051官方App下單的顧客",
        "vi": "Khách đặt hàng qua ứng dụng chính thức Cafe051",
        "th": "ลูกค้าที่สั่งผ่านแอปทางการของ Cafe051",
        "ru": "Гости, заказывающие в официальном приложении Cafe051",
        "fr": "Clients commandant dans l'app officielle Cafe051",
        "de": "Gäste, die in der offiziellen Cafe051-App bestellen",
        "es": "Clientes que piden en la app oficial de Cafe051",
        "id": "Pelanggan yang memesan di aplikasi resmi Cafe051",
        "tl": "Mga customer na umoorder sa official na Cafe051 app"
      },
      "detail": {
        "ko": "12월 24일 하루, 대표 메뉴 3종을 10년 전 가격으로 드립니다. 아메리카노 2,000원 → 1,500원, 카페라떼 2,900원 → 2,000원, 설향우유 4,100원 → 3,800원.",
        "en": "For one day, Dec 24, three signature drinks go back to their prices from 10 years ago: Americano ₩2,000 → ₩1,500, Cafe Latte ₩2,900 → ₩2,000, Seolhyang milk ₩4,100 → ₩3,800.",
        "ja": "12月24日限定で、代表メニュー3種を10年前の価格でご提供します。アメリカーノ2,000ウォン→1,500ウォン、カフェラテ2,900ウォン→2,000ウォン、ソルヒャンウユ4,100ウォン→3,800ウォン。",
        "zh": "12月24日一天，3款招牌饮品按10年前的价格销售：美式2,000→1,500韩元，拿铁2,900→2,000韩元，草莓牛奶4,100→3,800韩元。",
        "tw": "12月24日一天，3款招牌飲品以10年前價格販售：美式2,000→1,500韓元，拿鐵2,900→2,000韓元，草莓牛奶4,100→3,800韓元。",
        "vi": "Chỉ một ngày 24/12, 3 món chủ lực bán theo giá 10 năm trước: Americano 2.000 → 1.500, Latte 2.900 → 2.000, sữa dâu 4.100 → 3.800 won.",
        "th": "เฉพาะวันที่ 24 ธ.ค. เมนูหลัก 3 รายการขายในราคาเมื่อ 10 ปีก่อน: อเมริกาโน่ 2,000 → 1,500, ลาเต้ 2,900 → 2,000, นมสตรอว์เบอร์รี 4,100 → 3,800 วอน",
        "ru": "Один день, 24 декабря: три главных напитка по ценам десятилетней давности — американо 2 000 → 1 500, латте 2 900 → 2 000, клубничное молоко 4 100 → 3 800 вон.",
        "fr": "Un seul jour, le 24 décembre : trois boissons phares au prix d'il y a 10 ans — americano 2 000 → 1 500 ₩, latte 2 900 → 2 000 ₩, lait fraise 4 100 → 3 800 ₩.",
        "de": "Nur am 24. Dezember: drei Signature-Getränke zu den Preisen von vor 10 Jahren – Americano 2.000 → 1.500 ₩, Latte 2.900 → 2.000 ₩, Erdbeermilch 4.100 → 3.800 ₩.",
        "es": "Solo el 24 de diciembre: tres bebidas estrella al precio de hace 10 años: americano 2.000 → 1.500 ₩, latte 2.900 → 2.000 ₩, leche de fresa 4.100 → 3.800 ₩.",
        "id": "Hanya 24 Desember: tiga menu andalan dengan harga 10 tahun lalu — americano 2.000 → 1.500, latte 2.900 → 2.000, susu stroberi 4.100 → 3.800 won.",
        "tl": "Isang araw lang, Dis 24: tatlong signature drink sa presyong 10 taon na ang nakalipas — americano 2,000 → 1,500, latte 2,900 → 2,000, strawberry milk 4,100 → 3,800 won."
      },
      "notes": [
        {
          "ko": "카페051 공식 앱 주문에만 적용되며, 매장 현장 결제에는 적용되지 않습니다.",
          "en": "Applies only to orders in the official Cafe051 app; not for payment at the store.",
          "ja": "カフェ051公式アプリでの注文に限り適用され、店頭でのお支払いには適用されません。",
          "zh": "仅适用于Cafe051官方App下单，门店现场付款不适用。",
          "tw": "僅適用於Cafe051官方App下單，門市現場付款不適用。",
          "vi": "Chỉ áp dụng cho đơn qua ứng dụng chính thức Cafe051, không áp dụng khi trả tại quầy.",
          "th": "ใช้ได้เฉพาะออร์เดอร์ผ่านแอปทางการ Cafe051 ไม่ใช้กับการจ่ายที่หน้าร้าน",
          "ru": "Действует только для заказов в официальном приложении Cafe051, не для оплаты в кафе.",
          "fr": "Valable uniquement pour les commandes dans l'app officielle Cafe051, pas au comptoir.",
          "de": "Gilt nur für Bestellungen in der offiziellen Cafe051-App, nicht für Zahlung im Geschäft.",
          "es": "Solo válido para pedidos en la app oficial de Cafe051, no para pagar en tienda.",
          "id": "Hanya untuk pesanan di aplikasi resmi Cafe051, bukan pembayaran di kasir.",
          "tl": "Para lang sa order sa official Cafe051 app, hindi sa pagbabayad sa store."
        },
        {
          "ko": "12월 24일 하루 동안만 진행됩니다.",
          "en": "Runs on December 24 only.",
          "ja": "12月24日の1日限りの実施です。",
          "zh": "仅在12月24日一天进行。",
          "tw": "僅在12月24日一天進行。",
          "vi": "Chỉ diễn ra trong ngày 24/12.",
          "th": "จัดเฉพาะวันที่ 24 ธันวาคม",
          "ru": "Проводится только 24 декабря.",
          "fr": "Uniquement le 24 décembre.",
          "de": "Nur am 24. Dezember.",
          "es": "Solo el 24 de diciembre.",
          "id": "Hanya berlangsung 24 Desember.",
          "tl": "Sa Dis 24 lang."
        },
        {
          "ko": "부평점 참여 여부는 매장에서 확인해 주세요.",
          "en": "Please check with the Bupyeong store that it takes part.",
          "ja": "プピョン店での実施状況は店舗でご確認ください。",
          "zh": "富平店是否参与请向门店确认。",
          "tw": "富平店是否參與請向門市確認。",
          "vi": "Vui lòng hỏi cửa hàng Bupyeong xem có áp dụng không.",
          "th": "สอบถามที่สาขาบูพยองว่าข้าร่วมหรือไม่",
          "ru": "Уточните в кафе в Пупхёне, участвует ли оно.",
          "fr": "Renseignez-vous au magasin de Bupyeong sur sa participation.",
          "de": "Fragen Sie in der Filiale Bupyeong nach der Teilnahme.",
          "es": "Consulta en la tienda de Bupyeong si participa.",
          "id": "Tanyakan di toko Bupyeong apakah ikut serta.",
          "tl": "Itanong sa Bupyeong store kung kasama ito."
        }
      ]
    }
  ]
};

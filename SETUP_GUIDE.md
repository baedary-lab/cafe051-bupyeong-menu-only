# 카페051 부평점 — 다국어 QR 메뉴판 설치 가이드 (조회 전용)

외국인 손님이 QR을 찍으면 **13개 언어 메뉴판**이 열립니다. 메뉴 사진·가격·설명·옵션 안내를 보여 주기만 합니다.
**주문·장바구니·관리자 화면·구글 시트·서버가 없습니다.** 파일만 올리면 바로 운영됩니다. 비용 0원.

```
cafe051-bupyeong-menu-only/
├── index.html          ← 손님용 메뉴판 (QR이 여는 페이지)
├── qr-poster.html      ← 카운터·유리문에 붙일 A4 QR 안내판 (13개국어)
├── config.js           ← ★ 매장 설정 (주소·전화·영업시간·결제수단·이벤트)
├── SETUP_GUIDE.md      ← 이 문서
└── assets/
    ├── menu-data.js    ← 메뉴 이름·가격 (부평점 패스오더 실제 메뉴 169개)
    ├── menu-detail.js  ← 메뉴 사진 경로 + 13개 언어 메뉴 설명
    ├── images/         ← 메뉴 사진 썸네일 169장 (420px WebP)
    ├── i18n.js         ← 화면 문구 13개 언어
    ├── app.js          ← 메뉴판 동작 (언어 선택·검색·상세 시트)
    ├── qr.js           ← QR 생성기 (포스터용)
    └── theme.css       ← 디자인
```

---

## 0. 먼저 1분 미리보기

`index.html` 을 더블클릭하면 바로 열립니다. 인터넷·서버 없이도 메뉴·가격·사진·13개 언어 전환이 모두 동작합니다.

- 처음 열면 언어 선택 화면이 뜹니다(국기 + 자국어).
- 메뉴를 누르면 큰 사진·가격·설명·옵션 안내가 열립니다.
- `index.html?lang=ja` 처럼 주소 끝에 언어를 붙여 확인해 보세요.

---

## 1. 무료 호스팅 (약 2분 · GitHub Pages)

1. <https://github.com> 로그인 → **New repository** → 이름 `cafe051-bupyeong-menu-only` → **Public** → Create.
2. **Add file → Upload files** 로 이 폴더의 파일을 **폴더 구조 그대로** 올립니다
   (`index.html`, `qr-poster.html`, `config.js`, `README.md`, `SETUP_GUIDE.md`, `.nojekyll`, `assets/` 폴더와 그 안의 파일·이미지 169장).
3. **Commit changes**.
4. 저장소 **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, 폴더 **/ (root)** → **Save**.
5. 1~2분 뒤 아래 주소가 열립니다 (**현재 배포 완료**):
   - 손님용 메뉴판: <https://baedary-lab.github.io/cafe051-bupyeong-menu-only/>
   - QR 안내판: <https://baedary-lab.github.io/cafe051-bupyeong-menu-only/qr-poster.html>

> **Cloudflare Pages** 를 써도 됩니다: Workers & Pages → Create → Pages → Upload assets → 폴더 업로드. 주소는 `프로젝트.pages.dev`.
> **중요**: 손님 페이지는 `https://` 주소여야 합니다(카메라 앱이 링크를 열 때 필요). GitHub Pages·Cloudflare Pages 모두 무료 HTTPS입니다.

---

## 2. 매장 정보 확인 (1분)

`config.js` 를 메모장으로 열고 매장 정보가 실제와 맞는지 확인하세요.

```js
store: {
  addressKo: "부산광역시 중구 광복로 5-1 1층 (부평동2가 27-4)",
  phone: "0507-2085-3625",
  hours: [ … ],          // 요일별 영업시간 (분 단위, 24시를 넘으면 다음 날 새벽 마감)
  …
},
payments: { card: true, cash: true, naver: true, alipay: false, wechat: false }
```

- `payments` 는 **실제로 받는 결제수단만 `true`** 로 두세요. 알리페이·위챗페이는 매장에서 쓸 때만 켜세요.
- `promotions` 는 이벤트 배너입니다. `on: false` 로 끄고, `from`/`to`(YYYY-MM-DD)를 벗어나면 자동으로 숨겨집니다.
- 영업시간 문구는 `assets/i18n.js` 의 `store.hoursLine`·`store.hoursShort` 에도 있습니다. `config.js` 의 `hours` 와 함께 고쳐 주세요.
  (상단 요약 타일의 라벨은 `store.hours`, 값은 `store.hoursShort` 입니다. 금·토 00:30까지가 값에 들어 있습니다.)

### 이벤트 상세 팝업 — `promotions[]` 한 항목이 배너 1장 + 팝업 1개

```js
{
  id: "calendar",                       // 겹치지 않는 짧은 이름
  on: true,
  emoji: "🎁",
  badges: ["limited"],                  // appOnly(앱 주문 한정) · limited(한정 수량) · verify(매장 확인)
  from: "2026-12-01", to: "2026-12-31", // to 를 비우면 계속 표시
  untilStock: true,                     // 기간을 ‘2026.12.01 ~ 소진 시까지’로 표시
  img: "assets/events/anniv-calendar.webp",  // 없으면 "" — 팝업이 이모지 자리로 뜹니다
  link: "https://www.instagram.com/p/DgMoP_cEk-I/", // 본사 공식 원문(새 탭). 없으면 ""
  title: { ko: "…", en: "…", ja: "…", … },   // 배너·팝업 제목 (13개 언어)
  body:  { ko: "…", … },                     // 배너 요약 + 팝업 상단 요약
  who:   { ko: "대상 …", … },                // 팝업 ‘대상’ 줄
  detail:{ ko: "내용 …", … },                // 팝업 ‘내용’ 줄
  notes: [ { ko: "…", … }, { ko: "…", … } ]  // 팝업 ‘유의사항’ 목록 (13개 언어)
}
```

- 이미지는 **로컬 파일**로 넣으세요(`assets/events/`). 본사 홈페이지·인스타그램 주소를 그대로 쓰면 핫링크 차단으로 깨질 수 있습니다.
- 본사 공식 이미지가 없는 매장 자체 이벤트는 `img` 를 비우고 `badges` 에 `"verify"` 를 넣으면, 이미지 대신 이모지 자리와 **매장 확인** 배지·안내가 뜹니다. **없는 이미지를 지어내지 마세요.**
- `who`·`detail`·`notes` 를 비우면 그 줄은 팝업에서 빠집니다. 문구는 13개 언어를 모두 채워 주세요(테스트가 빈 칸을 잡습니다).

---

## 3. QR 만들기 (1분)

1. <https://baedary-lab.github.io/cafe051-bupyeong-menu-only/qr-poster.html> 을 엽니다
   (배포 주소로 열면 `https://baedary-lab.github.io/cafe051-bupyeong-menu-only/index.html` 이 자동 입력되고 QR도 바로 그려집니다).
2. 주소가 다르면 입력칸에 직접 넣고 **QR 만들기** → **A4 인쇄 / PDF 저장**.
3. 인쇄 설정: **여백 없음, 배율 100%, 배경 그래픽 켜기**. QR은 90mm라서 유리문·카운터 어디서든 잘 찍힙니다.
4. 유리문·카운터·테이블에 붙이세요. **주소가 그대로라, 나중에 메뉴·가격을 고쳐도 QR은 다시 만들 필요가 없습니다.**

> 포스터에는 13개 언어로 “QR을 찍고 언어를 고르면 메뉴 사진·가격·옵션을 볼 수 있다”는 안내가 들어 있습니다.

---

## 4. 메뉴·가격 고치기

### 가격·메뉴 이름 — `assets/menu-data.js`

```js
{ "id": "cof01", "cat": "coffee", "ko": "아메리카노", "price": 1800, … }
```

- `price` 를 고치면 화면 가격과 상세 시트 가격이 함께 바뀝니다.
- `big`(빅사이즈 추가금), `can`(투명캔 추가금), `iceExtra`(ICE 추가금), `shot`/`syrup`/`extra`(옵션 표시 여부)도 이 파일에 있습니다.
- 메뉴 이름 번역은 같은 파일 아래쪽 `names` 에 언어별로 들어 있습니다.

### 사진·설명 — `assets/menu-detail.js`

```js
"cof01": { "img": "assets/images/cof01.webp", "d": { "ko": "…", "en": "…", … } }
```

- 사진은 `assets/images/` 에 같은 파일명으로 넣으면 그대로 바뀝니다(권장 420px WebP).
- 설명은 13개 언어가 모두 있어야 합니다. 비면 영어 → 한국어 순으로 대신 나옵니다.

### 화면 문구 — `assets/i18n.js`

- 85개 문구 × 13개 언어입니다. `?` 설명 버튼, 옵션 안내, 카운터 안내 문구도 여기 있습니다.

> 조회 전용이라 서버가 가격을 검증하지 않습니다. 화면에 보이는 가격이 곧 안내 가격이므로, 가격을 바꾸면
> **카운터 메뉴판·POS 가격도 함께** 맞춰 주세요.

---

## 5. 손님이 보는 화면

1. QR → **언어 선택 화면**(국기 + 자국어) 이 바로 뜹니다. 상단 칩이나 ‘전체 13개 언어’로 언제든 바꿀 수 있습니다.
2. 메뉴 목록: 카테고리 탭, 검색, 인기·신메뉴·ICE/HOT·알레르기 표시.
3. 메뉴를 누르면 **큰 사진 · 가격 · 설명 · 옵션 안내**(ICE/HOT, 사이즈, 샷, 시럽, 추가, 당도, 얼음, 오트밀크) 가 열립니다.
4. `?` 버튼을 누르면 목록에서 설명만 펼쳐 볼 수 있습니다.
5. 주문은 하지 않습니다. 화면 아래 **“카운터에서 주문·결제해 주세요”** 안내만 있습니다.

**언어 기억**: 고른 언어는 손님 폰 브라우저(localStorage)에 저장되어 다음 방문에도 유지됩니다.
`index.html?lang=en` 처럼 주소로 지정하면 그 언어가 우선이고, 그 값도 저장됩니다.

---

## 6. 자주 하는 수정

| 하고 싶은 것 | 고칠 파일 | 방법 |
|---|---|---|
| 가격·메뉴 이름 | `assets/menu-data.js` | 해당 메뉴의 `price`·`ko`·`en` 등 |
| 사진·설명 | `assets/menu-detail.js` + `assets/images/` | `img` 경로와 `d` 13개 언어 |
| 이벤트 배너 켜고 끄기 | `config.js` → `promotions` | `on: false` / `from`·`to` 날짜 |
| 이벤트 팝업 내용·이미지 | `config.js` → `promotions` + `assets/events/` | `img`·`link`·`who`·`detail`·`notes`(13개 언어) |
| 영업시간·전화·주소 | `config.js` → `store` + `assets/i18n.js` 의 `store.hoursLine` | 둘을 함께 고쳐야 ‘영업 중’ 표시까지 맞습니다 |
| 결제수단 | `config.js` → `payments` | 실제 받는 것만 `true` |
| 화면 문구 | `assets/i18n.js` | 13개 언어 모두 같은 키를 채워 주세요 |
| 언어 목록·순서 | `assets/app.js` 의 `LANGS`·`FLAGS`·`LANG_LABEL` | 언어를 줄이면 `assets/i18n.js` 에서도 그 언어를 빼면 됩니다 |
| 포스터 문구 | `qr-poster.html` | 화면 아래 `.p-langs` 문단 |

---

## 7. 운영·개인정보

- **손님 정보를 받지 않습니다.** 이름·전화번호·주문 내역을 저장하는 곳이 없습니다(서버 없음).
- 손님 폰에 저장되는 것은 **고른 언어 하나**뿐입니다(localStorage `c051.lang`).
- 외부 스크립트·추적 도구·광고를 넣지 않았습니다. 모든 파일이 이 폴더 안에 있습니다.
- 결제·주문 기능이 없으므로 결제 사고·주문 오류가 생길 여지가 없습니다.

---

## 8. 문제 해결

| 증상 | 원인 / 해결 |
|---|---|
| 메뉴 사진이 안 보임 | `assets/images/` 를 폴더째 올렸는지, 파일명 대소문자가 맞는지 확인. 사진이 없으면 카테고리 이모지로 대신 나옵니다 |
| 언어 선택 화면이 안 뜸 | 이미 언어를 고른 브라우저입니다(정상). 상단 칩이나 ‘전체 13개 언어’로 바꿀 수 있습니다 |
| 글자가 깨져 보임 | 손님 폰에 해당 언어 폰트가 없을 때. 대부분 기본 탑재되어 있고, 없으면 영어로 대체됩니다 |
| QR이 안 찍힘 | 인쇄 배율 100%, QR 크기 유지, 유리 반사 줄이기. 주소가 `https://` 인지 확인 |
| ‘영업 중’ 표시가 실제와 다름 | `config.js` → `store.hours` 와 `assets/i18n.js` 의 `store.hoursLine`·`store.hoursShort` 를 실제 시간으로 |
| 이벤트가 안 보임 | `promotions` 의 `on`, `from`·`to` 날짜 확인 (지난 이벤트는 자동 숨김) |

---

## 9. 비용·한도 (2026년 기준, 무료)

- **GitHub Pages / Cloudflare Pages**: 무료 (정적 파일 1.7MB, 이미지 169장)
- **서버·데이터베이스·구글 시트**: 사용하지 않음 → 비용 0원, 관리할 것 없음
- **결제·구독 없음**

---

## 10. 검증 테스트 (개발자용)

```bash
python3 tests/cafe051-bupyeong-menu-only/run_tests.py
```

- JS 문법, 13개 언어 문구 완전성, 메뉴 169개 × 13개 언어 이름·설명, 이미지 169장 경로,
  주문·장바구니·관리자 잔여 코드 없음, jsdom 실제 렌더링(메뉴 169개·언어 전환·검색·상세 시트),
  QR 생성·해독, 포스터 13개국어·A4 넘침까지 확인합니다.

---

## 11. 참고 — 데이터 출처

- 메뉴·가격: **카페051 부평점 패스오더 매장 메뉴** (2026-12-09 확인, 169개 품목). 매장이 앱에서 판매 중인 실제 가격입니다.
- 영업시간: 네이버 플레이스 **매일 11:00~23:00 (금·토 00:30까지)** — 2026-12-10 확인.
  ※ 매장 패스오더 안내에는 '평일 08:00~16:30, 주말·공휴일 휴무'로 적혀 있어 서로 다릅니다. 실제 운영시간을 매장에서 확인해 `config.js` → `store.hours` 를 고쳐 주세요.
- 10주년 이벤트: 카페051 공식 보도(2026-11-30) — 12/1 캘린더, 12/7 머그컵, 12/24 10년 전 가격.
- 스탬프 10개 = 2,000원 할인: 매장 패스오더 안내.
- 부평점 100원 아메리카노: 매장 패스오더 진행 중인 이벤트(테이크아웃 한정·수량 소진 시 종료).

> 매장 사정으로 가격·이벤트가 바뀌면 위 4·6번 항목대로 고쳐 주세요. 화면 맨 아래에 “가격은 매장 사정에 따라 달라질 수 있습니다” 안내가 항상 표시됩니다.

---
name: project_kt_home_structure
description: KT 홈 화면의 8개 섹션 구조 및 두 버전(Home/Home1004) 공존 사실
metadata:
  type: project
---

KT 홈 화면은 Home(`/home`)과 Home1004(`/home1004`) 두 버전이 공존하며, 콘텐츠 구조는 동일하다.

**Why:** Home1004는 fixed positioning 방식으로 리팩토링된 버전. Home은 flexbox 기반.

**How to apply:** 새 홈 화면 변경사항은 두 버전 모두에 적용 필요 여부 확인할 것.

공통 8개 섹션 순서:

1. Subtitle ("케이티님 / 행복한 하루되세요!")
2. 인터넷 계정 (labelType: "인터넷 | figmatutor\*\*\*\*")
3. 나의 통신요금 (labelText + Main: 108,170원, 즉시납부/납부방법 변경)
4. 프로모션 배너 (CardBanner/lg)
5. KT 안심 정보 (labelIcon + ListItem: 안심QR)
6. 인기 메뉴 (labelIcon + ChipGroup: 4개 해시태그)
7. 무엇을 도와드릴까요? (labelTextBtn + BannerGroup: CardBanner/sm ×3)
8. KT의 이런 상품 어떠세요? (labelText + ListTextGroup: 모바일/TV)

고정 영역: TopArea(상단, StatusBar+TopNavigation/menu) + BottomCombi(하단, BottomNavigation+HomeIndicator)

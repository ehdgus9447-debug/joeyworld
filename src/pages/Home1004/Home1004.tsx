import type { HTMLAttributes } from "react";
import {
  Benefit,
  BenefitFill,
  Desktop,
  KLogoRedFill,
  KtLogo,
  KtLogoFill,
  Mobile,
  Menu,
  ShopperBag,
  ShopperBagFill,
} from "../../components/icons";
import { CardBanner } from "../../components/ui/Banner";
import {
  BannerGroup,
  CardContents,
  ChipGroup,
  ListItem,
  ListTextGroup,
  Main,
} from "../../components/ui/Card/Contents";
import {
  BottomCombi,
  type BottomNavigationItemData,
} from "../../components/ui/BottomNavigation";
import { Subtitle } from "../../components/ui/Subtitle";
import { TopArea } from "../../components/ui/TopArea";

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const BOTTOM_NAV_ITEMS: BottomNavigationItemData[] = [
  { label: "메뉴", icon: <Menu /> },
  { label: "혜택", icon: <Benefit />, activeIcon: <BenefitFill /> },
  { label: "마이케이티", icon: <KtLogo />, activeIcon: <KtLogoFill /> },
  { label: "샵", icon: <ShopperBag />, activeIcon: <ShopperBagFill /> },
  { label: "마이K", icon: <KLogoRedFill /> },
];

export interface Home1004Props extends HTMLAttributes<HTMLDivElement> {}

export function Home1004({ className, ...props }: Home1004Props) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[360px] min-h-screen bg-surface-primary-02 font-sans",
        className
      )}
      {...props}
    >
      {/* 고정 상단: StatusBar(54px) + TopNavigation(52px) = 106px */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 z-50 w-[360px]">
        <TopArea />
      </div>

      {/* 스크롤 영역: pt-[106px] pb-[90px] */}
      <div className="flex flex-col items-center gap-4 pt-[106px] pb-[90px]">
        {/* 1. Subtitle */}
        <Subtitle line1="케이티님" line2="행복한 하루되세요!" />

        {/* 2. 인터넷 계정 (labelType / off) */}
        <CardContents
          style={{
            marginTop: "calc(var(--space-40, 40px) - var(--space-16, 16px))",
          }}
          titleArea={{
            type: "labelType",
            typeLabel: "인터넷",
            label: "figmatutor****",
          }}
        />

        {/* 3. 나의 통신요금 (labelText / main) */}
        <CardContents
          titleArea={{
            type: "labelText",
            title: "나의 통신요금",
            date: "26.05.01~26.05.31",
            description: "이번 달 납부하실 금액이에요",
          }}
          contentsArea={
            <Main
              totalAmount="108,170"
              rows={[
                { label: "휴대폰", amount: "149,171" },
                { label: "할인", amount: "-149,171", negative: true },
              ]}
              buttonArea={{
                primaryLabel: "즉시납부",
                secondaryLabel: "납부방법 변경",
              }}
            />
          }
        />

        {/* 4. 프로모션 배너 (CardBanner/lg) */}
        <CardBanner
          size="lg"
          alt="유심 셀프개통 프로모션"
          title={
            <>
              <p>유심 셀프개통하고</p>
              <p>최대 3만원 받자</p>
            </>
          }
          description="6.1 ~ 6.31"
        />

        {/* 5. KT 안심 정보 (labelIcon / listItem) */}
        <CardContents
          titleArea={{
            type: "labelIcon",
            title: "KT 안심 정보",
            titleIcon: false,
          }}
          contentsArea={
            <ListItem
              label="안심QR"
              title="큐싱 사기, 안심QR로 예방하세요"
              banner={{
                alt: "유심 셀프개통 배너",
                title: (
                  <>
                    <p>유심 셀프개통하고</p>
                    <p>최대 3만원 받자</p>
                  </>
                ),
              }}
            />
          }
        />

        {/* 6. 인기 메뉴 (labelIcon / chipGroup) */}
        <CardContents
          titleArea={{
            type: "labelIcon",
            title: "인기 메뉴",
            description: "내게 유용한 서비스",
          }}
          contentsArea={
            <ChipGroup
              chips={[
                { label: "#번호도용문자 차단서비스" },
                { label: "#휴대폰결제" },
                { label: "#콘텐츠 이용료" },
                { label: "#VOD이용내역" },
              ]}
            />
          }
        />

        {/* 7. 무엇을 도와드릴까요? (labelTextBtn / bannerGroup) */}
        <CardContents
          titleArea={{
            type: "labelTextBtn",
            title: "무엇을 도와드릴까요?",
            buttonLabel: "더보기",
          }}
          contentsArea={
            <BannerGroup
              banners={[
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
              ]}
            />
          }
        />

        {/* 8. KT의 이런 상품 어떠세요? (labelText / listTextGroup) */}
        <CardContents
          titleArea={{ type: "labelText", title: "KT의 이런 상품 어떠세요?" }}
          contentsArea={
            <ListTextGroup
              items={[
                {
                  icon: <Mobile size="xsmall" />,
                  text: "모바일 추천 상품보기",
                },
                { icon: <Desktop size="xsmall" />, text: "TV 추천 상품보기" },
              ]}
            />
          }
        />
      </div>

      {/* 고정 하단: BottomNavigation(56px) + HomeIndicator(34px) = 90px */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 w-[360px]">
        <BottomCombi items={BOTTOM_NAV_ITEMS} activeIndex={2} />
      </div>
    </div>
  );
}

import { apiRequest } from "@/api/api";
import type { Range, RangeKey } from "@/constants/guide";
import type { GuideData } from "@/types/guide";

// ApiError 는 api.ts 로 옮겼어요. 가이드 페이지의 기존 import 가 깨지지 않게 다시 내보내요.
export { ApiError } from "@/api/api";

/** 위치 좌표 (useCoords 훅이 돌려주는 coords 의 모양과 같아야 해요) */
export interface Coords {
  latitude: number;
  longitude: number;
}

/** NEXT_PUBLIC_API_URL 이 비어 있으면 목업으로 동작해요. (백엔드 준비 전용) */
export const USE_MOCK = !process.env.NEXT_PUBLIC_API_URL;

/* ----------------------------- 목업 데이터 ----------------------------- */

// 이미지는 임시 플레이스홀더예요.
const img = (text: string) =>
  `https://placehold.co/400x400/0e1526/9ca3af?text=${encodeURIComponent(text)}`;

const MOCK: Record<RangeKey, GuideData> = {
  under5: {
    tip_message:
      "바람을 막아주는 롱패딩이나 패딩 아우터는 필수입니다! 교복 셔츠 안에 발열 내의(히트텍)을 겹쳐 입으면 체감 온도가 크게 올라갑니다.",
    recommendations: [
      { name: "롱패딩 / 숏패딩", feature: "방풍 헤비 아우터", image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlT5QOK6cqlcLTpBas6H_uytsp_DAEn_R8lHhw8He_ZKRXpby7PkizpaDc&s=10" },
      { name: "발열 내의 (히트텍)", feature: "체온 유지 이너", image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdZV_qLyxwjOX-eomfjaYLlEIhXBAo66YBypMNxOdsyA&s=10" },
      { name: "교복 자켓 + 니트", feature: "방한 보온 레이어", image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuRKUo_WATv841EXMfnL93FAXclAQZWe1tL3e_Jsq5vsmQ-3HlY3i0OvA&s=10" },
      { name: "방한 목도리 / 장갑", feature: "체온 체감 방어", image_url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwqicAV02nJxMxN4MbpkH2a5ho2_ifvjcc82y_PZ4KKA&s" },
      { name: "기모 타이즈 / 스타킹", feature: "하체 방한 보온", image_url: "https://cafe24img.poxo.com/reddotcr/web/product/big/202604/5521bcd2d59ebf75a7612e761f709902.jpg" },
    ],
  },
  "5to9": {
    tip_message:
      "두꺼운 코트나 패딩 조끼에 니트를 겹쳐 입으면 따뜻해요. 목도리 하나만 더해도 체감 온도가 달라집니다.",
    recommendations: [
      { name: "울 코트 / 패딩 조끼", feature: "보온 아우터", image_url: "https://images.kolonmall.com/Prod_Img/10003159/2024/LL1/K1732677481223066BK01_LL1.jpg" },
      { name: "교복 자켓 + 니트", feature: "방한 보온 레이어", image_url: "https://m.gyobokmall.co.kr/web/product/big/202410/0e1ac9d775be6ed47433607d490e7a21.jpg" },
      { name: "기모 맨투맨", feature: "따뜻한 이너", image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROdsEr4UHjfmH5q5YEECZ_Qa5HgRYEqEGkP61S2nfU9Pe6OdZsml2ywN3O&s=10" },
      { name: "목도리", feature: "목 보온", image_url: "https://m.kimera-j.co.kr/web/product/big/202012/29cd5b4d3ed9ce0926b1d303ba69c42d.jpg" },
      { name: "기모 스타킹", feature: "하체 보온", image_url: "https://m.ddmsox.com/web/product/big/202508/c4543c7afc70980c5eaa16086ae96d5a.jpg" },
    ],
  },
  "10to14": {
    tip_message:
      "아침저녁 일교차가 커요. 벗고 입기 쉬운 가디건이나 자켓을 챙겨 보세요.",
    recommendations: [
      { name: "교복 자켓", feature: "기본 아우터", image_url: "https://freedomwhatever.com/web/product/big/202508/73ebb2910aa3e40339f85de82cbed181.jpg" },
      { name: "가디건", feature: "간편 레이어", image_url: "https://i.namu.wiki/i/T9v4k4F0WaJi0pEUma9_B22tW7c8ihdI6bOPXvygo462L1Azv_Zs0eCNdcbJfrLnFdES_ScJa5Lym74Is-irBA.webp" },
      { name: "얇은 니트 조끼", feature: "가벼운 보온", image_url: "https://image.yes24.com/goods/117873659/XL" },
      { name: "후드집업", feature: "활동성 아우터", image_url: "https://image.msscdn.net/images/goods_img/20210204/1778404/1778404_1_500.jpg" },
    ],
  },
  "15to19": {
    tip_message:
      "가벼운 가디건이면 충분해요. 낮에는 벗어도 괜찮도록 얇은 겉옷을 추천해요.",
    recommendations: [
      { name: "얇은 가디건", feature: "가벼운 겉옷", image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKnrGjmBLXqsw_9mdioh8B7mkSLoP7gLShbdwzevtX2FdNOMlmwvwO7rw&s=10" },
      { name: "교복 셔츠", feature: "기본 이너", image_url: "https://m.skoolooks.com/data/goods/1/2024/01/116_temp_17066811913352view.jpg" },
      { name: "니트 조끼", feature: "산뜻한 레이어", image_url: "https://cf.product-image.s.zigzag.kr/original/d/2024/5/30/36279_202405301116340024_42294.jpeg?width=400&height=400&quality=80&format=webp" },
    ],
  },
  over20: {
    tip_message:
      "통풍이 잘 되는 반팔 셔츠가 좋아요. 자외선이 강하니 모자나 선크림도 챙기세요.",
    recommendations: [
      { name: "반팔 교복 셔츠", feature: "시원한 이너", image_url:"https://cf.product-image.s.zigzag.kr/original/d/2024/9/5/23436_202409051039510651_25432.jpeg?width=400&height=400&quality=80&format=webp" },
      { name: "린넨 조끼", feature: "통풍 레이어", image_url: "https://ecimg.cafe24img.com/pg2379b45456998089/danssen99/web/product/big/20260723/8133360b8821571228f96ef5f074defd.jpg" },
      { name: "얇은 양말", feature: "쾌적한 착용감", image_url: "https://thumb.cjonstyle.net/unsafe/720x0/itemimage.cjonstyle.net/goods_images/20/620/2085855620L.jpg?t=20260530090739" },
    ],
  },
};

function getMockGuide(range: Range, signal?: AbortSignal): Promise<GuideData> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve(MOCK[range.key]), 600);

    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });
}


export function fetchGuide(
  range: Range,
  coords: Coords,
  signal?: AbortSignal,
): Promise<GuideData> {
  if (USE_MOCK) return getMockGuide(range, signal);

  return apiRequest<GuideData>("/outfit", {
    query: {
      apparentStart: range.start,
      apparentEnd: range.end,
      latitude: coords.latitude,
      longitude: coords.longitude,
    },
    signal,
    errors: {
      400: "요청 값이 올바르지 않아요",
      500: "추천을 불러오지 못했어요. 잠시 후 다시 시도해주세요",
    },
  });
}
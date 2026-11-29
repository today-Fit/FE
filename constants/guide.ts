export const RANGES = [
  {
    key: "under5",
    label: "5°C 미만",
    start: -50,
    end: 5,
    weatherLabel: "추운 겨울 날씨",
    badge: "< 5°C",
    title: "5°C 미만 추천 착장",
  },
  {
    key: "5to9",
    label: "5 ~ 9°C",
    start: 5,
    end: 10,
    weatherLabel: "쌀쌀한 날씨",
    badge: "5 ~ 9°C",
    title: "5 ~ 9°C 추천 착장",
  },
  {
    key: "10to14",
    label: "10 ~ 14°C",
    start: 10,
    end: 15,
    weatherLabel: "선선한 날씨",
    badge: "10 ~ 14°C",
    title: "10 ~ 14°C 추천 착장",
  },
  {
    key: "15to19",
    label: "15 ~ 20°C",
    start: 15,
    end: 21,
    weatherLabel: "포근한 날씨",
    badge: "15 ~ 20°C",
    title: "15 ~ 20°C 추천 착장",
  },
  {
    key: "over20",
    label: "20°C 이상",
    start: 20,
    end: undefined,
    weatherLabel: "따뜻한 날씨",
    badge: "20°C 이상",
    title: "20°C 이상 추천 착장",
  },
] as const;

export type Range = (typeof RANGES)[number];
export type RangeKey = Range["key"];
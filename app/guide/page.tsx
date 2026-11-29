"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { RANGES, type Range, type RangeKey } from "@/constants/guide";
import { ApiError, USE_MOCK, fetchGuide } from "@/api/guide";
import { useCoords } from "@/hooks/useCoords";
import type { GuideData } from "@/types/guide";

type Result = { key: RangeKey; data?: GuideData; error?: string };

const MOCK_COORDS = { latitude: 37.5665, longitude: 126.978 };

export default function Guide() {
  const router = useRouter();
  const location = useCoords();
  const [range, setRange] = useState<Range>(RANGES[0]);
  const [result, setResult] = useState<Result | null>(null);

  const coords = USE_MOCK
    ? MOCK_COORDS
    : location.status === "ready"
      ? location.coords
      : null;

  // 좌표 객체 대신 숫자 값을 의존성으로 써요.
  // 객체가 렌더링마다 새로 만들어져도 같은 위치면 다시 요청하지 않아요.
  const lat = coords?.latitude;
  const lng = coords?.longitude;
  const hasCoords = lat !== undefined && lng !== undefined;

  useEffect(() => {
    if (lat === undefined || lng === undefined) return;
    const controller = new AbortController();

    fetchGuide(range, { latitude: lat, longitude: lng }, controller.signal)
      .then((data) => setResult({ key: range.key, data }))
      .catch((e) => {
        if (e.name === "AbortError") return;
        if (e instanceof ApiError && e.status === 401)
          return router.push("/login");
        if (e instanceof ApiError && e.status === 409)
          return router.push("/setting");
        setResult({ key: range.key, error: e.message });
      });

    return () => controller.abort();
  }, [range, lat, lng, router]);

  // 위치를 받는 중이거나, 위치는 받았는데 현재 탭의 결과가 아직 없을 때 로딩 중
  const loading =
    (!USE_MOCK && location.status === "loading") ||
    (hasCoords && result?.key !== range.key);
  const data = loading ? undefined : result?.data;
  const error =
    !USE_MOCK && location.status === "denied"
      ? location.message
      : loading
        ? undefined
        : result?.error;

  return (
    <div className="min-h-screen w-full bg-[#0b0e15] text-[#f8fafc]">
      <main className="w-full pt-9">
        <h1 className="m-0 text-center text-[28px] font-bold tracking-[-0.8px] text-[#f8fafc] max-[768px]:text-[22px]">
          체감 온도별 교복 착장 가이드
        </h1>

        {/* 온도 탭 */}
        <div className="mt-[30px] mb-[34px] flex justify-center">
          <div className="flex items-center gap-2 rounded-[30px] border border-[#252c3a] bg-[#111722] p-[7px] max-[600px]:w-[calc(100%-32px)] max-[600px]:gap-1">
            {RANGES.map((r) => {
              const active = r.key === range.key;
              return (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setRange(r)}
                  className={`cursor-pointer whitespace-nowrap rounded-3xl border px-5 py-2.5 text-sm transition-all duration-200 max-[600px]:flex-1 max-[600px]:px-2 max-[600px]:py-[9px] max-[600px]:text-[11px] ${
                    active
                      ? "border-[#3b82f6] bg-[#2563eb] font-bold text-white hover:bg-[#2563eb]"
                      : "border-[#252c3a] bg-[#171e2b] font-medium text-[#a8b4c7] hover:bg-[#252f40]"
                  }`}
                >
                  {r.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 패널 */}
        <section className="box-border w-full rounded-t-3xl border border-[#252c3a] bg-[#151b27] px-7 pt-10 pb-9 max-[768px]:px-[18px] max-[768px]:py-7">
          <div className="flex min-h-[68px] items-center justify-between gap-6 max-[900px]:flex-col max-[900px]:items-start">
            <div className="flex items-center gap-4">
              <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-2xl bg-[#1d2636]">
                <span className="text-[25px] text-[#60a5fa]">❄</span>
              </div>
              <div>
                <div className="mb-2 flex items-center gap-2.5 text-sm text-[#93b9ed]">
                  <span>{range.weatherLabel}</span>
                  <span className="text-[#64748b]">•</span>
                  <span className="rounded-[7px] border border-[#1d4ed8] bg-[#172640] px-2.5 py-1 text-[13px] text-[#60a5fa]">
                    {range.badge}
                  </span>
                </div>
                <h2 className="m-0 text-[21px] font-bold tracking-[-0.5px] text-[#f8fafc] max-[600px]:text-[17px]">
                  {range.title}
                </h2>
              </div>
            </div>

            {data && (
              <div className="box-border flex max-w-[620px] items-start gap-3 rounded-2xl border border-[#202a3b] bg-[#101622] px-4 py-3.5 max-[900px]:w-full max-[900px]:max-w-none">
                {/* 아이콘 자리 (기존 코드에서 비어 있어서 그대로 뒀어요) */}
                <span className="shrink-0 text-[19px] text-[#facc15]" />
                <p className="m-0 text-[13px] leading-[1.7] text-[#cbd5e1]">
                  {data.tip_message}
                </p>
              </div>
            )}
          </div>

          <div className="mt-7 mb-6 h-px w-full bg-[#252d3b]" />

          <h3 className="mb-4 flex items-center gap-[9px] text-sm font-semibold text-[#93b9ed]">
            {/* 아이콘 자리 (기존 코드에서 비어 있어서 그대로 뒀어요) */}
            <span className="text-[18px] text-[#60a5fa]" />
            추천 교복 아이템 {data && `(${data.recommendations.length}종)`}
          </h3>

          {loading && (
            <p className="my-10 text-center text-sm text-[#9ca3af]">
              불러오는 중...
            </p>
          )}
          {error && (
            <p className="my-10 text-center text-sm text-[#9ca3af]">{error}</p>
          )}

          {data && (
            <div className="grid grid-cols-5 gap-5 max-[1200px]:grid-cols-3 max-[768px]:grid-cols-2 max-[768px]:gap-3 max-[480px]:grid-cols-1">
              {data.recommendations.map((item, i) => (
                <article
                  key={item.name}
                  className="flex min-w-0 flex-col items-stretch rounded-[20px] border border-[#293244] bg-[#1b2332] p-5 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#3b82f6] max-[768px]:p-3.5"
                >
                  <span className="mb-4 inline-flex h-6 w-[35px] items-center justify-center rounded-md bg-[#222e40] text-xs font-semibold text-[#93b9ed]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mb-[18px] box-border flex h-[186px] w-full items-center justify-center overflow-hidden rounded-[20px] border-8 border-[#101622] bg-[#171f2e] p-2 max-[768px]:h-[150px] max-[768px]:border-[5px]">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="block h-[176px] w-full rounded-xl object-cover"
                    />
                  </div>
                  <h4 className="m-0 mb-1.5 text-center text-sm font-bold text-[#f8fafc]">
                    {item.name}
                  </h4>
                  <p className="m-0 text-center text-xs leading-normal text-[#93b9ed]">
                    {item.feature}
                  </p>
                </article>
              ))}
            </div>
          )}

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#252d3b] pt-4 max-[600px]:flex-col max-[600px]:items-start">
            <button
              type="button"
              className="flex cursor-pointer items-center gap-2 bg-transparent px-0 py-1 text-[13px] font-semibold text-[#93b9ed] hover:text-[#60a5fa]"
            >
              체질 맞춤 변경 <span className="text-xl leading-none">›</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
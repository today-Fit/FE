"use client";

import styled from "@emotion/styled";
import Header from "../../../shared/ui/Header";
import { WeatherCard, PMCard, MenualCard } from "../../../shared/ui/Card";
import axios from "axios";
import { useState, useEffect } from "react";

export default function Home() {
  const getWeather = async (region: string) => {
    const { data } = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/api/weather`,
      {
        params: { region },
      },
    );

    return data;
  };

  const getLocationWeather = () => {
    if (!navigator.geolocation) {
      console.log("이 브라우저는 위치 기능을 지원하지 않습니다.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        console.log("위치 수신 성공:", position.coords);

        const { latitude, longitude } = position.coords;

        try {
          const { data } = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}/api/geocode/reverse`,
            {
              params: {
                lat: latitude,
                lng: longitude,
              },
            },
          );

          console.log("지역 변환 결과:", data);

          const region = data.region;

          const weatherData = await getWeather(region);

          console.log("날씨 데이터:", weatherData);

          setWeather(weatherData);
        } catch (error) {
          console.error("서버 요청 실패:", error);
        }
      },
      (error) => {
        console.error("GPS 조회 실패:", error.code, error.message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  };

  useEffect(() => {
    getLocationWeather();
  }, []);

  interface WeatherData {
    name: string;
    temp: string;
    humidity: string;
    description: string;
  }

  const [weather, setWeather] = useState<WeatherData | null>(null);

  return (
    <>
      <Header />
      <div className="flex gap-4 p-4">
        {weather && (
          <WeatherCard
            title="오늘의 날씨"
            celsius={weather.temp}
            weather={weather.description}
            feelsLike="28"
            humidity={weather.humidity}
            rainChance="10"
          />
        )}
        <PMCard title="미세먼지" PMNum="30" PMLevel="좋음" />
        <MenualCard
          title="바로 설정하고 보기"
          body={"시간대와 체질을 설정하면 \n 맞춤형 착장을 추천해드려요!"}
          buttonText="설정하러 가기"
        />
      </div>
    </>
  );
}

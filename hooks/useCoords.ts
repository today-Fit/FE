"use client";

import { useEffect, useState } from "react";
import type { Coords } from "@/api/guide";

type State =
  | { status: "loading" }
  | { status: "ready"; coords: Coords }
  | { status: "denied"; message: string };

export function useCoords(): State {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({ status: "denied", message: "위치 기능을 지원하지 않는 브라우저예요" });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) =>
        setState({
          status: "ready",
          coords: { lat: pos.coords.latitude, lng: pos.coords.longitude },
        }),
      () =>
        setState({
          status: "denied",
          message: "위치 권한을 허용해야 가이드를 볼 수 있어요",
        }),
    );
  }, []);

  return state;
}
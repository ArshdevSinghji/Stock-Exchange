"use client";

import { useEffect, useRef, useState } from "react";
import OrderCard from "./order-card";
const Orders = () => {
  const [showRecenterButton, setShowRecenterButton] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handelRecenter = () => {
    const container = containerRef.current?.parentElement;
    if (container) {
      const centerMarker = containerRef.current?.querySelector(
        ".sticky"
      ) as HTMLElement | null;
      if (centerMarker) {
        centerMarker.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const checkScrollPosition = () => {
    const container = containerRef.current?.parentElement;
    if (container) {
      const currentScroll = container.scrollTop;
      const middleScroll =
        (container.scrollHeight - container.clientHeight) / 2;

      const tolerance = 50;
      const isAtCenter = Math.abs(currentScroll - middleScroll) <= tolerance;
      setShowRecenterButton(!isAtCenter);
    }
  };

  useEffect(() => {
    handelRecenter();

    const container = containerRef.current?.parentElement;
    if (container) {
      container.addEventListener("scroll", checkScrollPosition);
      checkScrollPosition();

      return () => {
        container.removeEventListener("scroll", checkScrollPosition);
      };
    }
  }, []);

  return (
    <div ref={containerRef}>
      <div className="flex flex-col gap-1">
        {Array.from({ length: 18 }).map((_, index) => (
          <OrderCard
            key={index}
            type={"sell"}
            price={109931.9}
            size={0.0082 + index}
            total={2.30676}
          />
        ))}
      </div>
      <div className="flex justify-between flex-row py-1 px-3 sticky top-0 bottom-0 bg-[#14151b] z-10">
        <div className="flex items-center flex-row gap-1.5">
          <p className="font-medium text-[#00C278]">109,755.4</p>
          <p className="text-sm font-normal text-[#969FAF]">109,768.5</p>
        </div>
        {showRecenterButton && (
          <button
            className="text-xs text-[#4c94ff] font-medium hover:cursor-pointer hover:opacity-80 transition-opacity opacity-100 duration-500"
            onClick={handelRecenter}
          >
            Recenter
          </button>
        )}
      </div>
      <div className="flex flex-col gap-1">
        {Array.from({ length: 18 }).map((_, index) => (
          <OrderCard
            key={index}
            type={"buy"}
            price={109931.9}
            size={0.0082 + index}
            total={2.30676}
          />
        ))}
      </div>
    </div>
  );
};

export default Orders;

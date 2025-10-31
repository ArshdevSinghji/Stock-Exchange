"use client";

import { useState } from "react";
import Orders from "./orders";
import Trades from "./trades";

const Booking = () => {
  const [selectedTab, setSelectedTab] = useState("book");

  return (
    <div className="w-[300px] bg-[#14151b] rounded-lg flex flex-col">
      <div className="shrink-0">
        <div className="flex gap-2 p-4">
          <button
            className={`py-1 px-3 rounded-md inline-block cursor-pointer text-sm ${
              selectedTab === "book" ? "bg-[#202127]" : ""
            }`}
            onClick={() => {
              setSelectedTab("book");
            }}
          >
            Book
          </button>
          <button
            className={`py-1 px-3 rounded-md inline-block cursor-pointer text-sm ${
              selectedTab === "trades" ? "bg-[#202127]" : ""
            }`}
            onClick={() => {
              setSelectedTab("trades");
            }}
          >
            Trades
          </button>
        </div>

        {selectedTab === "book" && (
          <div className="flex justify-between px-4 pb-2">
            <div>
              <p className="text-xs font-semibold">Price (USD)</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#969FAF]">Size (BTC)</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#969FAF]">Total</p>
            </div>
          </div>
        )}
        {selectedTab === "trades" && (
          <div className="flex w-2/3 justify-between text-[#969FAF] pl-4 pb-2">
            <div>
              <p className="text-xs font-semibold">Price (USD)</p>
            </div>
            <div>
              <p className="text-xs font-semibold">Qty (BTC)</p>
            </div>
          </div>
        )}
      </div>

      {selectedTab === "book" ? (
        <div className={`flex-1 overflow-y-auto scrollbar-hide relative`}>
          <Orders />
        </div>
      ) : (
        <div className={`flex-1 overflow-y-auto scrollbar-hide`}>
          <Trades />
        </div>
      )}
    </div>
  );
};

export default Booking;

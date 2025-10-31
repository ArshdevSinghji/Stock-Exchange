"use client";

import { useEffect, useState } from "react";
import { Slider } from "../ui/slider";
import { useAppDispatch } from "@/store/hoooks";
import { placeOrderAction } from "@/features/order/place-order/place-order.action";

const BuySell = () => {
  const dispatch = useAppDispatch();

  const [price, setPrice] = useState<string>("");
  const [quantity, setQuantity] = useState<string>("");
  const [orderValue, setOrderValue] = useState<string>("");
  const [activeField, setActiveField] = useState<string>("");
  const [isBuying, setIsBuying] = useState<boolean>(true);

  function validate(s: string) {
    var rgx = /^[0-9]*\.?[0-9]*$/;
    return s.match(rgx);
  }

  const handleInput = (
    event: React.ChangeEvent<HTMLInputElement>,
    label: string
  ) => {
    let el = event.currentTarget;
    let value = el.value.trim();

    if (!validate(value) && value.length > 0) {
      value = value.slice(0, -1);
      el.value = value;
    }

    setActiveField(label);

    if (label === "quantity") {
      setQuantity(value);
    } else if (label === "price") {
      setPrice(value);
    } else if (label === "orderValue") {
      setOrderValue(value);
    }
  };

  const handleBlur = () => {
    setActiveField("");
  };

  useEffect(() => {
    if (price !== "" && orderValue !== "" && activeField !== "quantity") {
      const priceNum = parseFloat(price);
      const orderValueNum = parseFloat(orderValue);
      if (!isNaN(priceNum) && !isNaN(orderValueNum) && priceNum > 0) {
        setQuantity((orderValueNum / priceNum).toFixed(5));
      }
    } else if (
      price !== "" &&
      quantity !== "" &&
      activeField !== "orderValue"
    ) {
      const priceNum = parseFloat(price);
      const quantityNum = parseFloat(quantity);
      if (!isNaN(priceNum) && !isNaN(quantityNum)) {
        setOrderValue((priceNum * quantityNum).toFixed(2));
      }
    } else if (price === "" && orderValue !== "") {
      setOrderValue("");
    }
  }, [price, quantity, orderValue, activeField]);

  return (
    <div className="flex flex-col h-[716px] w-[332px] gap-4 rounded-lg p-4 bg-[#14151b] text-[#969faf]">
      <div className="flex flex-col gap-4">
        <div className="bg-[#202127] flex h-12 w-full overflow-hidden rounded-xl">
          <button
            className={`w-full overflow-hidden rounded-xl text-sm font-semibold ${
              isBuying
                ? "bg-[#00C27814] background-transparent text-[#00C278]"
                : "bg-transparent text-low-emphasis"
            } hover:text-[#00C278]`}
            onClick={() => setIsBuying(!isBuying)}
          >
            Buy / Long
          </button>
          <button
            className={`w-full rounded-xl text-sm font-semibold ${
              !isBuying
                ? "bg-[#EA383B1F] background-transparent text-[#FD4B4E]"
                : "bg-transparent text-low-emphasis"
            } hover:text-[#FD4B4E]`}
            onClick={() => setIsBuying(!isBuying)}
          >
            Sell / Short
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-row">
            <div className="items-center justify-center flex-row flex gap-2 gap-x-0">
              <div className="flex justify-center flex-col cursor-pointer rounded-lg py-1 font-medium outline-hidden hover:opacity-90 text-high-emphasis px-3 h-8 text-sm bg-[#202127]">
                Limit
              </div>
              <div className="flex justify-center flex-col cursor-pointer rounded-lg py-1 font-medium outline-hidden hover:opacity-90 text-med-emphasis px-3 h-8 text-sm">
                Market
              </div>
            </div>

            <div className="flex flex-row group">
              <button
                className="text-med-emphasis h-8 rounded-l-lg pr-1 pl-3 text-sm font-medium group-hover:opacity-90"
                type="button"
              >
                Conditional
              </button>
              <button
                className="text-med-emphasis h-8 rounded-r-lg border-l border-none pr-2 text-sm font-medium group-hover:opacity-90"
                type="button"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-chevron-down text-base-icon hover:text-high-emphasis"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex flex-col text-high-emphasis flex-1 gap-3">
              <div className="flex justify-between flex-row">
                <p className="text-med-emphasis relative text-xs font-normal">
                  Available Equity
                </p>
                <p className="text-high-emphasis text-xs font-medium text-[#f4f4f6]">
                  $0.00
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between flex-row">
                  <p className="text-med-emphasis text-xs font-normal">Price</p>
                  <div className="flex flex-row">
                    <button className="font-medium transition-opacity hover:cursor-pointer hover:opacity-80 text-[#4c94ff] text-xs">
                      Mid
                    </button>
                    <div className="flex-col bg-[#969FAF] mx-2 h-4 w-px" />
                    <button className="font-medium transition-opacity hover:cursor-pointer hover:opacity-80 text-[#4c94ff] text-xs">
                      BBO
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <div className="flex flex-col relative">
                    <div className="flex flex-row relative w-full">
                      <input
                        step="0.1"
                        placeholder="0"
                        className="border-[#202127] bg-[#202127] placeholder-med-emphasis focus:outline-none focus:ring-2 focus:ring-[#4c94ff] h-12 w-full rounded-lg border-2 border-solid pl-4 pr-10 text-left ring-0 transition-colors text-2xl text-[#f4f4f6]"
                        type="text"
                        inputMode="numeric"
                        value={price}
                        onChange={(e) => handleInput(e, "price")}
                        onBlur={handleBlur}
                      />
                      <div className="flex flex-row pointer-events-none absolute top-1/2 right-1 -translate-y-1/2 p-2">
                        <div className="relative">
                          <div
                            className="relative flex-none overflow-hidden rounded-full"
                            style={{ width: 24, height: 24 }}
                          >
                            <div className="relative">
                              <img
                                alt="USD Logo"
                                loading="lazy"
                                width="24"
                                height="24"
                                decoding="async"
                                src="https://backpack.exchange/coins/usd.svg"
                                style={{ color: "transparent" }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-med-emphasis text-xs font-normal">
                  Quantity
                </p>
                <div className="flex flex-col relative">
                  <div className="flex flex-row relative w-full">
                    <input
                      step="0.00001"
                      placeholder="0.00000"
                      className="border-[#202127] bg-[#202127] placeholder-med-emphasis focus:outline-none focus:ring-2 focus:ring-[#4c94ff] h-12 w-full rounded-lg border-2 border-solid pl-4 pr-10 text-left ring-0 transition-colors text-2xl text-[#f4f4f6]"
                      type="text"
                      inputMode="numeric"
                      value={quantity}
                      onChange={(e) => handleInput(e, "quantity")}
                      onBlur={handleBlur}
                    />
                    <div className="flex flex-row pointer-events-none absolute top-1/2 right-1 -translate-y-1/2 p-2">
                      <div className="relative">
                        <div
                          className="relative flex-none overflow-hidden rounded-full"
                          style={{ width: 24, height: 24 }}
                        >
                          <div className="relative">
                            <div
                              className="relative flex-none overflow-hidden rounded-full"
                              style={{ width: 24, height: 24 }}
                            >
                              <div className="relative">
                                <img
                                  alt="BTC Logo"
                                  loading="lazy"
                                  width="24"
                                  height="24"
                                  decoding="async"
                                  data-nimg="1"
                                  src="https://backpack.exchange/_next/image?url=%2Fcoins%2Fbtc.png&amp;w=48&amp;q=95"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className="mt-4 mb-1"
                    role="group"
                    aria-label="Percentage Slider"
                    data-orientation="horizontal"
                    style={{ position: "relative", touchAction: "none" }}
                  >
                    <Slider defaultValue={[100]} max={100} step={1} />

                    <div className="flex justify-between flex-row mt-2">
                      <p className="text-med-emphasis font-normal pl-1 text-xs">
                        0
                      </p>
                      <p className="text-med-emphasis font-normal text-xs">
                        100%
                      </p>
                    </div>
                  </div>

                  <p className="text-med-emphasis text-xs font-normal mb-1">
                    Order Value
                  </p>
                  <div className="flex flex-col relative">
                    <div className="flex flex-row relative w-full">
                      <input
                        placeholder="0"
                        className="border-[#202127] bg-[#202127] placeholder-med-emphasis focus:outline-none focus:ring-2 focus:ring-[#4c94ff] h-12 w-full rounded-lg border-2 border-solid pl-4 pr-10 text-left ring-0 transition-colors text-2xl text-[#f4f4f6]"
                        type="text"
                        inputMode="numeric"
                        value={orderValue}
                        onChange={(e) => handleInput(e, "orderValue")}
                        onBlur={handleBlur}
                      />
                      <div className="flex flex-row pointer-events-none absolute top-1/2 right-1 -translate-y-1/2 p-2">
                        <div className="relative">
                          <div
                            className="relative flex-none overflow-hidden rounded-full"
                            style={{ width: 24, height: 24 }}
                          >
                            <div className="relative">
                              <img
                                alt="USD Logo"
                                loading="lazy"
                                width="24"
                                height="24"
                                decoding="async"
                                src="https://backpack.exchange/coins/usd.svg"
                                style={{ color: "transparent" }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col">
                  <div className="flex justify-between flex-row">
                    <p className="text-med-emphasis relative text-xs font-normal">
                      Margin Required
                    </p>
                    <p className="text-high-emphasis text-xs font-medium">-</p>
                  </div>
                </div>

                <div className="flex flex-col">
                  <div className="flex justify-between flex-row">
                    <button className="cursor-help" type="button">
                      <p className="text-med-emphasis relative text-xs font-normal">
                        Est. Liquidation Price
                      </p>
                    </button>
                    <p className="text-high-emphasis text-xs font-medium">-</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <button
                    className={`inline-flex justify-center focus:none items-center text-center font-semibold hover:opacity-90 focus:ring-blue-200 focus:outline-hidden disabled:opacity-80 disabled:hover:opacity-80 text-button-primary-text ${
                      isBuying ? " bg-[#00C278]" : "bg-[#FD4B4E]"
                    } h-12 rounded-xl px-4 py-2 text-[#14151B]`}
                    onClick={() =>
                      dispatch(
                        placeOrderAction({
                          channel: "BTC",
                          type: isBuying ? "buy" : "sell",
                          price: parseFloat(price),
                          quantity: parseFloat(quantity),
                          orderValue: parseFloat(orderValue),
                        })
                      )
                    }
                  >
                    Place Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuySell;

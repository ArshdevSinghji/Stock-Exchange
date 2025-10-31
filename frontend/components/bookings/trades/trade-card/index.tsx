interface TradeCardProps {
  price: number;
  type: "sell" | "buy";
  size: number;
  total: number;
}

const TradeCard = ({ price, size, total, type }: TradeCardProps) => {
  return (
    <div className={`flex h-[25px] items-center justify-between px-4`}>
      <div>
        <p
          className={`text-sm w-[50px] ${
            type === "sell" ? "text-[#FD4B4E]" : "text-[#00C278]"
          }`}
        >
          {price.toFixed(1)}
        </p>
      </div>
      <div>
        <p className="text-sm text-gray-400">{size}</p>
      </div>
      <div>
        <p className="text-sm text-gray-400">{total}</p>
      </div>
    </div>
  );
};

export default TradeCard;

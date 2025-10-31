interface OrderCardProps {
  price: number;
  type: "sell" | "buy";
  size: number;
  total: number;
}

const OrderCard = ({ price, size, total, type }: OrderCardProps) => {
  return (
    <div
      className={`flex h-[25px] items-center justify-between px-4  ${
        type === "sell" ? "bg-[#391e23]" : "bg-[#0b3227]"
      }`}
    >
      <div>
        <p
          className={`text-xs w-[50px] ${
            type === "sell" ? "text-red-500" : "text-green-500"
          }`}
        >
          {price.toLocaleString("en-US", {
            maximumFractionDigits: 1,
            useGrouping: true,
          })}
        </p>
      </div>
      <div>
        <p className="text-xs text-gray-400">{size}</p>
      </div>
      <div>
        <p className="text-xs text-gray-400">{total}</p>
      </div>
    </div>
  );
};

export default OrderCard;

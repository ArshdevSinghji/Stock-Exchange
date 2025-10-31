import TradeCard from "./trade-card";

const Trades = () => {
  return (
    <div>
      <div className="flex flex-col gap-1">
        {Array.from({ length: 18 }).map((_, index) => (
          <TradeCard
            key={index}
            type={"sell"}
            price={100 - index}
            size={1 + index}
            total={100 * (index + 1)}
          />
        ))}
      </div>
    </div>
  );
};

export default Trades;

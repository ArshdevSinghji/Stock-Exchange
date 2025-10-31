import Booking from "@/components/bookings";
import BuySell from "@/components/buy-sell";
import Header from "@/components/header";
import TradingView from "@/components/graph";

const Home = () => {
  return (
    <div className="flex h-screen p-4 gap-2">
      <div className="flex flex-col gap-2 flex-1">
        <Header />
        <div className="flex h-full gap-2 max-h-[620px]">
          <TradingView />
          <Booking />
        </div>
      </div>
      <BuySell />
    </div>
  );
};

export default Home;

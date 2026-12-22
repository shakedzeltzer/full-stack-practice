import { useState } from "react";
import "./App.css";

interface BuyingItem {
  name: string;
  price: number;
}

const App = () => {
  const [buyingList, setBuyingList] = useState<BuyingItem[]>([
    { name: "item 1", price: 50 },
  ]);

  return (
    <>
      {buyingList.map((buyingItem) => (
        <div>
          <div className="itemContainer">name: {buyingItem.name}</div>
          <div>price: {buyingItem.price}</div>
        </div>
      ))}
    </>
  );
};

export default App;

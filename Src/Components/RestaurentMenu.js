import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { MENU_API } from "../Utilis/constants";
const RestaurentMenu = () => {
  const [info, setInfo] = useState(null);
  const {resId} = useParams();
  const fetchMenu = async () => {
    const data = await fetch(
      MENU_API + resId
    );
    const json = await data.json();
    setInfo(json);
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  if (!info) return <h2>Loading...</h2>;

  const { name, cuisines, costForTwoMessage } =
    info?.data?.cards[2]?.card?.card?.info || {};

  const { itemCards } =
    info?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR
      ?.cards[1]?.card?.card || {};

  return (
    <div className="menu-container">
      <h1>{name}</h1>
      <h3>
        {cuisines?.join(", ")} - {costForTwoMessage}
      </h3>

      <h2>Menu</h2>

    
        {itemCards?.map((item) => (
          <li key={item.card.info.id}>
            {item.card.info.name}- RS {item.card.info.price/100 || item.card.info.defaultPrice/100 } 
          </li>
        ))}

    </div>
  );
};

export default RestaurentMenu;
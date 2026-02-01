import { useEffect, useState } from "react";
import API from "../services/api";

function MenuPage() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    API.get("/menu")
      .then(res => {
        console.log("MENU DATA:", res.data);
        setMenu(res.data);
      })
      .catch(err => console.error("Menu error:", err));
  }, []);

  return (
    <div>
      <h2>Menu Management</h2>

      {menu.length === 0 ? (
        <p>No menu items found</p>
      ) : (
        <ul>
          {menu.map(item => (
            <li key={item._id}>
              {item.name} - ₹{item.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MenuPage;

import { useState } from "react";
import MenuPage from "./pages/MenuPage";
import OrdersPage from "./pages/OrdersPage";

function App() {
  const [page, setPage] = useState("menu");

  return (
    <div>
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setPage("menu")}>Menu</button>
        <button onClick={() => setPage("orders")}>Orders</button>
      </div>

      {page === "menu" ? <MenuPage /> : <OrdersPage />}
    </div>
  );
}

export default App;

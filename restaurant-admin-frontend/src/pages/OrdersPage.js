import { useEffect, useState } from "react";
import API from "../services/api";

function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/orders")
      .then(res => {
        console.log("ORDERS DATA:", res.data);
        setOrders(res.data);
      })
      .catch(err => console.error("Orders error:", err));
  }, []);

  return (
    <div>
      <h2>Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <ul>
          {orders.map(order => (
            <li key={order._id}>
              {order.customerName} - {order.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default OrdersPage;

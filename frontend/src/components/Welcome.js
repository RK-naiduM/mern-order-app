import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import OrderStepper from "./OrderStepper";

function Welcome() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Laptop A",
      price: "$999",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 2,
      name: "Laptop B",
      price: "$1299",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 3,
      name: "Laptop C",
      price: "$899",
      image: "https://images.unsplash.com/photo-1587202372775-7f789bfc85f5?auto=format&fit=crop&w=200&q=80"
    }
  ];

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      setUser({ token });
      axios.get("http://localhost:5000/api/auth/protected", {
        headers: { Authorization: token }
      })
      .then(res => console.log("Protected route response:", res.data))
      .catch(err => console.error("Protected route error:", err.response?.data || err.message));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleBuyClick = (product) => {
    setSelectedProduct(product);
  };

  const handleCancelStepper = () => {
    setSelectedProduct(null);
  };

  return (
    <div style={{ padding: "20px", position: "relative", minHeight: "100vh", backgroundColor: "#f0f2f5" }}>
      {user && (
        <>
          <button
            onClick={handleLogout}
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              padding: "8px 16px",
              backgroundColor: "#f44336",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>

          <h1 style={{ textAlign: "center" }}>Welcome!</h1>

          <h2 style={{ marginTop: "40px", textAlign: "center" }}>Our Products</h2>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center", marginTop: "20px" }}>
            {products.map(product => (
              <div
                key={product.id}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: "10px",
                  width: "220px",
                  textAlign: "center",
                  boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
                  backgroundColor: "white"
                }}
              >
                <img src={product.image} alt={product.name} style={{ width: "200px", height: "150px" }} />
                <h3>{product.name}</h3>
                <p>{product.price}</p>
                <button
                  onClick={() => handleBuyClick(product)}
                  style={{
                    padding: "8px 16px",
                    backgroundColor: "#4CAF50",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Buy
                </button>
              </div>
            ))}
          </div>

          {/* Stepper Modal */}
          {selectedProduct && (
            <div style={{
              position: "fixed",
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1000
            }}>
              <div style={{ width: "600px", backgroundColor: "white", borderRadius: "8px", padding: "20px" }}>
                <OrderStepper
                  product={selectedProduct}
                  token={user.token}
                  onCancel={handleCancelStepper}
                />
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Welcome;

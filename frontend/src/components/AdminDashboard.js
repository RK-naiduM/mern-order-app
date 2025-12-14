import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Select, MenuItem } from "@mui/material";
import jwt_decode from "jwt-decode";

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    // Decode token to check role
    try {
      const decoded = jwt_decode(token);
      if (decoded.role !== "admin") {
        navigate("/welcome", { replace: true });
        return;
      }
    } catch (err) {
      localStorage.removeItem("token");
      navigate("/login", { replace: true });
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/orders", {
          headers: { Authorization: token }
        });
        setOrders(res.data);
      } catch (err) {
        console.error("Error fetching orders:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true }); // Replace history to prevent back button
  };

  const token = localStorage.getItem("token"); // Needed for update requests

  return (
    <Box sx={{ padding: 4, minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 4 }}>
        <Typography variant="h4" fontWeight="bold">Admin Dashboard</Typography>
        <Box>
          <Button variant="contained" color="error" onClick={handleLogout}>Logout</Button>
        </Box>
      </Box>

      {/* Orders Table */}
      {loading ? (
        <Typography>Loading orders...</Typography>
      ) : orders.length === 0 ? (
        <Typography>No orders found.</Typography>
      ) : (
        <TableContainer component={Paper} sx={{ boxShadow: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Order ID</b></TableCell>
                <TableCell><b>User</b></TableCell>
                <TableCell><b>Product</b></TableCell>
                <TableCell><b>Price</b></TableCell>
                <TableCell><b>Mobile</b></TableCell>
                <TableCell><b>Email</b></TableCell>
                <TableCell><b>Address</b></TableCell>
                <TableCell><b>Date</b></TableCell>
                <TableCell><b>Status</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell>{order._id}</TableCell>
                  <TableCell>{order.firstName} {order.lastName}</TableCell>
                  <TableCell>{order.productName}</TableCell>
                  <TableCell>{order.price}</TableCell>
                  <TableCell>{order.mobile}</TableCell>
                  <TableCell>{order.email}</TableCell>
                  <TableCell>{order.address}</TableCell>
                  <TableCell>{new Date(order.createdAt).toLocaleString()}</TableCell>
                  <TableCell>
                    <Select
                      value={order.status || "Pending"}
                      onChange={async (e) => {
                        try {
                          const res = await axios.put(
                            `http://localhost:5000/api/admin/orders/${order._id}/status`,
                            { status: e.target.value },
                            { headers: { Authorization: token } }
                          );
                          const updatedOrders = orders.map(o =>
                            o._id === order._id ? res.data.order : o
                          );
                          setOrders(updatedOrders);
                        } catch (err) {
                          console.error("Failed to update status", err);
                        }
                      }}
                      size="small"
                    >
                      <MenuItem value="Pending">Pending</MenuItem>
                      <MenuItem value="Shipped">Shipped</MenuItem>
                      <MenuItem value="Delivered">Delivered</MenuItem>
                      <MenuItem value="Cancelled">Cancelled</MenuItem>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}

export default AdminDashboard;

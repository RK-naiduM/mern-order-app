import { useState } from "react";
import axios from "axios";
import { Button, Box, Paper, Typography, TextField } from "@mui/material";
import { Link } from "react-router-dom";
import jwt_decode from "jwt-decode";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password
      });

      const token = res.data.token;
      localStorage.setItem("token", token);
      setMessage(res.data.message);
      setEmail(""); 
      setPassword("");

      // Decode token to get user info including role
      const decoded = jwt_decode(token);

      // Redirect based on role
      if (decoded.role === "admin") {
        window.location.href = "/admin/dashboard";
      } else {
        window.location.href = "/welcome";
      }

    } catch (error) {
      setMessage(error.response?.data?.message || "Error logging in");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        position: "relative",
        backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1950&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Home Button */}
      <Link to="/" style={{ position: "fixed", top: 10, left: 10, zIndex: 999 }}>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#008CBA",
            color: "white",
            fontWeight: "bold",
            borderRadius: 2,
            "&:hover": { backgroundColor: "#005F73" },
            boxShadow: "0 4px 8px rgba(0,0,0,0.3)"
          }}
        >
          Home
        </Button>
      </Link>

      {/* Centered Form */}
      <Paper
        elevation={10}
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          padding: 5,
          borderRadius: 4,
          backdropFilter: "blur(15px)",
          backgroundColor: "rgba(255,255,255,0.2)",
          maxWidth: 400,
          width: "90%",
          color: "white",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
        }}
      >
        <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold", textAlign: "center" }}>
          Login
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <Button
            type="submit"
            variant="contained"
            sx={{
              mt: 3,
              width: "100%",
              background: "linear-gradient(45deg, #008CBA, #4FC3F7)",
              "&:hover": { background: "linear-gradient(45deg, #005F73, #29B6F6)" },
            }}
          >
            Login
          </Button>
        </form>

        {message && <Typography sx={{ mt: 2, textAlign: "center" }}>{message}</Typography>}
      </Paper>
    </Box>
  );
}

export default Login;

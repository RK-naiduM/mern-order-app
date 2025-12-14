import { useState } from "react";
import axios from "axios";
import { Button, Box, Paper, Typography, TextField } from "@mui/material";
import { Link } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", {
        name,
        email,
        age,
        password
      });
      setMessage(res.data.message);
      setName(""); setEmail(""); setAge(""); setPassword("");
    } catch (error) {
      setMessage(error.response?.data?.message || "Error signing up");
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
            backgroundColor: "#4CAF50",
            color: "white",
            fontWeight: "bold",
            borderRadius: 2,
            "&:hover": { backgroundColor: "#388E3C" },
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
          Signup
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth margin="normal" required />
          <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth margin="normal" required />
          <TextField label="Age" type="number" value={age} onChange={(e) => setAge(e.target.value)} fullWidth margin="normal" required />
          <TextField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} fullWidth margin="normal" required />
          <Button
            type="submit"
            variant="contained"
            sx={{
              mt: 3,
              width: "100%",
              background: "linear-gradient(45deg, #4CAF50, #81C784)",
              "&:hover": { background: "linear-gradient(45deg, #388E3C, #66BB6A)" },
            }}
          >
            Signup
          </Button>
        </form>

        {message && <Typography sx={{ mt: 2, textAlign: "center" }}>{message}</Typography>}
      </Paper>
    </Box>
  );
}

export default Signup;

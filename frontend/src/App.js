import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Welcome from "./components/Welcome";
import AdminDashboard from "./components/AdminDashboard";
import { Box, Paper, Typography, Button } from "@mui/material";

function App() {
  return (
    <Router>
      <Routes>
        {/* Homepage with scenic background */}
        <Route
          path="/"
          element={
            <Box
              sx={{
                minHeight: "100vh",
                backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1950&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: 2
              }}
            >
              <Paper
                elevation={10}
                sx={{
                  padding: 5,
                  borderRadius: 4,
                  backdropFilter: "blur(15px)",
                  backgroundColor: "rgba(255,255,255,0.2)",
                  textAlign: "center",
                  maxWidth: 500,
                  color: "white",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
                }}
              >
                <Typography variant="h3" sx={{ fontWeight: "bold", mb: 2 }}>
                  Welcome to Our MERN App!
                </Typography>
                <Typography sx={{ fontSize: "18px", mb: 4 }}>
                  Please signup or login to continue.
                </Typography>

                <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
                  <Link to="/signup" style={{ textDecoration: "none" }}>
                    <Button
                      variant="contained"
                      sx={{
                        background: "linear-gradient(45deg, #4CAF50, #81C784)",
                        color: "white",
                        fontWeight: "bold",
                        px: 4,
                        py: 1.5,
                        borderRadius: 3,
                        "&:hover": { background: "linear-gradient(45deg, #388E3C, #66BB6A)" },
                      }}
                    >
                      Signup
                    </Button>
                  </Link>
                  <Link to="/login" style={{ textDecoration: "none" }}>
                    <Button
                      variant="contained"
                      sx={{
                        background: "linear-gradient(45deg, #008CBA, #4FC3F7)",
                        color: "white",
                        fontWeight: "bold",
                        px: 4,
                        py: 1.5,
                        borderRadius: 3,
                        "&:hover": { background: "linear-gradient(45deg, #005F73, #29B6F6)" },
                      }}
                    >
                      Login
                    </Button>
                  </Link>
                </Box>
              </Paper>
            </Box>
          }
        />

        {/* Other pages without homepage background */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;

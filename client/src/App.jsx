import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";

function App() {
  const token = sessionStorage.getItem("token"); // Session timeout used for when user closed the home page it will logout token is removed .  if refresh means it cant log out. that is call session 

  return (
    <Routes>
      <Route
        path="/"
        element={token ? <Home /> : <Navigate to="/login" />}
      />

      <Route
        path="/login"
        element={!token ? <Login /> : <Navigate to="/" />}
      />

      <Route
        path="/register"
        element={!token ? <Register /> : <Navigate to="/" />}
      />
    </Routes>
  );
}

export default App;

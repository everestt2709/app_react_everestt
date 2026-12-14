
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Users from "./pages/Users";
import Posts from "./pages/Posts";
import UserDetail from "./pages/UserDetail";

function App() {
  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/usuarios" element={<Users />} />

          <Route path="/publicaciones" element={<Posts />} />

          <Route
            path="/usuarios/:id"
            element={<UserDetail />}
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

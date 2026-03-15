import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import MahasiswaList from "./pages/MahasiswaList";

import ProtectedRoute from "./components/ProtectedRoute";

import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* redirect root ke login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* public route */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />

        <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />

        {/* protected route */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mahasiswa"
          element={
            <ProtectedRoute>
              <MahasiswaList />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;
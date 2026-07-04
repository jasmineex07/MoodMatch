import { Routes, Route } from "react-router-dom";
import MoodSelection from "./pages/MoodSelection/MoodSelection";
import Playlist from "./pages/Playlist/Playlist";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Features from "./components/Features/Features";

import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </>
  );
}

function App() {
  return (
    <div
      style={{
        background: "#080808",
        minHeight: "100vh",
      }}
    >
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/mood" element={<MoodSelection />} />
        <Route path="/playlist" element={<Playlist />} />
      </Routes>
    </div>
  );
}

export default App;
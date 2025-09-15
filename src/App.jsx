import React from "react";
import Navbar from "./Components/Navbar";
import { useLocation } from "react-router";
import Home from "./Pages/Home";
import { Routes, Route } from "react-router";
import HotelCard from "./Components/HotelCard";
import Offers from "./Components/Offers";
import Testimonials from "./Components/Testimonial";
import AllHotels from "./Pages/AllHotels";
import RoomDetails from "./Pages/RoomDetails";
import MyBoking from "./Pages/MyBoking";
function App() {
  const isDashboard = useLocation().pathname.includes("dashboard");
  return (
    <>
      {!isDashboard && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/hotels" element={<AllHotels />} />
        <Route path="/rooms/:id" element={<RoomDetails />} />
        <Route path="/my-booking" element={<MyBoking />} />
      </Routes>
      <HotelCard />
      <Offers />
      <Testimonials />
      <AllHotels />
      <MyBoking />
    </>
  );
}

export default App;

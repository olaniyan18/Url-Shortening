/** @format */

import React from "react";
import First from "./First/First";
import Navbar from "./NavBar/Navbar";
import Second from "./Second/Second";
import Third from "./Third/Third";
import Fourth from "./Fourth/Fourth";
import Footer from "./Footer/Footer";

export default function LandingPage() {
  return (
    <div>
      <Navbar />
      <First />
      <Second />
      <Third />
      <Fourth />
      <Footer />
    </div>
  );
}

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Cards from "./components/Cards";
import Cart from "./components/Cart";
import Gallery from "./components/GalleryCard";
import Calender from "./components/calender/index";

import "./App.css";

const App = () => {
  const [searchInput, setSearchInput] = useState("");

  const onsearch = (value) => {
    setSearchInput(value);
  };

  // if (window.location.pathname.replace(/\/+$/, "") === "/calendar") {
  //   return <Calender />;
  // }

  return (
    <>
      <Navbar onsearch={onsearch} />
      <Hero />
      <section id="Cards">
        <Cards searchname={searchInput} />
      </section>
      <section id="Cart">
        <Cart />
      </section>
      <section id="Gallery">
        <Gallery />
      </section>
      <section id="Calender">
        <Calender />
      </section>
    </>
  );
};

export default App;

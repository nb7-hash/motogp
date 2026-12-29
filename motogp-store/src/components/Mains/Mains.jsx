import { useState } from "react";
import Navbar from "../Navbar";
import Hero from "../Hero";
import Cards from "../Cards";
import Cart from "../Cart";
import Gallery from "../GalleryCard";
import Calender from "../calender/index";
import Footer from "../Footer"
import "./App.css";

const Mains = () => {
  const [searchInput, setSearchInput] = useState("");

  const onsearch = (value) => {
    setSearchInput(value);
  };

  // if (window.location.pathname.replace(/\/+$/, "") === "/calendar") {
  //   return <Calender />;
  // }

  return (
    <>
      {/* <Navbar onsearch={onsearch} />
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
      </section> */}
      <Footer/>
    </>
  );
};

export default Mains;

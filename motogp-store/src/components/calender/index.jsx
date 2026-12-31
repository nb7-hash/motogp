import Headers from "./CalenderHeader/Headers";
import CalButton from "./calender-btn";
import CardHeader from "./Card-header";
import "./Calender.css";
import Calcoursole from "./Upcoming Races";
import { useState } from "react";

const btnLst = [
  {
    id: 1,
    text: "Upcoming",
  },
  {
    id: 2,
    text: "Completed",
  },
  {
    id: 3,
    text: "All",
  },
];

const Calender = () => {
  const [activeCategory, setActiveCategory] = useState("upcoming");

  return (
    <div className="calender-container">
      <Headers />
      <CalButton
        btnLst={btnLst}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <CardHeader/>
      <Calcoursole category={activeCategory} />
    </div>
  );
};

export default Calender;

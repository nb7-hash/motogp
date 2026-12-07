import Headers from "./CalenderHeader/Headers";
import CalButton from "./calender-btn";
import CardHeader from "./Card-header";
import "./index.css";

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
  return (
    <div className="calender-container">
      <Headers />
      <CalButton btnLst={btnLst}/>
      <CardHeader/>
    </div>
  );
};

export default Calender;

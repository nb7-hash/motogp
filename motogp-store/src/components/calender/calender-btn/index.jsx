import "./index.css";
const CalButton = (props) => {
  const { btnLst } = props;
  return (
    <div className="calBtn-container">
      {btnLst.map((each) => (
        <button className="race-btn">{each.text}</button>
      ))}
    </div>
  );
};

export default CalButton;

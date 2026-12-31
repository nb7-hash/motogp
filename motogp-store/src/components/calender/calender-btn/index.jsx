import "./CalenderBtn.css";
const CalButton = (props) => {
  const { btnLst, activeCategory, onCategoryChange } = props;
  
  return (
    <div className="calBtn-container">
      {btnLst.map((each) => (
        <button
          className={`race-btn${activeCategory === each.text.toLowerCase() ? "active" : ""}`}
          key={each.id}
          onClick={() => onCategoryChange(each.text.toLowerCase())}
        >
          {each.text}
        </button>
      ))}
    </div>
  );
};

export default CalButton;

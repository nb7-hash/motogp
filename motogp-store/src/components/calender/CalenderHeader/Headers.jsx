import "./CalenderHeader.css";

const Headers = () => {
  return (
    <header className="calender-header">
      <div>
        <h1>
          Race <span className="race-span">Calender</span>
        </h1>
        <p>Feel the thrill-check out upcoming MotoHub races.</p>
      </div>
      <div className="calender-image-container">
        <img src="https://img.magnific.com/free-photo/red-3d-calendar-icon-black_23-2152009992.jpg?semt=ais_hybrid&w=740&q=80" className="calender-img"/>
      </div>
    </header>
  );
};

export default Headers;
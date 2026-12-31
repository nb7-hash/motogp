import { Carousel } from "antd";
import "./UpcomingRaces.css";
const raceCalendar = [
  {
    round: 1,
    country: "Qatar",
    date: "March 8–10, 2026",
    category: "completed",
    circuit: "Lusail International Circuit",
    flag: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592286/Flag_of_Qatar.svg_kjcior.webp",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592522/Lusail_International_Circuit_2023.svg_v7kuo6.webp",
  },
  {
    round: 2,
    country: "Portugal",
    date: "March 22–24, 2026",
    category: "completed",
    circuit: "Autodromo Internacional do Algarve",
    flag: "",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592522/Aut%C3%B3dromo_Internacional_do_Algarve_oh0q2l.png",
  },
  {
    round: 3,
    country: "Spain",
    date: "April 5–7, 2026",
    category: "completed",
    circuit: "Circuito de Jerez – Ángel Nieto",
    flag: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592286/Flag_of_Spain__1785_1873__1875_1931.svg_qpw0hl.webp",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592522/Circuito_de_Jerez_1994-2003_g6nsu6.png",
  },
  {
    round: 4,
    country: "France",
    date: "April 19–21, 2026",
    category: "completed",
    circuit: "Bugatti Circuit",
    flag: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592285/Flag_of_France__1958_1976.svg_ucu4pt.webp",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592521/Bugatti_Circuit_1991-1996_h1futk.png",
  },
  {
    round: 5,
    country: "Italy",
    date: "May 3–5, 2026",
    category: "completed",
    circuit: "Autodromo Internazionale del Mugello",
    flag: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592285/Flag_of_Italy.svg_uivfxv.webp",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592482/Circuit_Mugello__test_qrxh0x.png",
  },
  {
    round: 6,
    country: "Netherlands",
    date: "May 17–19, 2026",
    category: "completed",
    circuit: "TT Circuit Assen",
    flag: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592285/Flag_of_the_Netherlands.svg_t031ui.webp",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592481/TT_Circuit_Assen_2005.svg_k34x0q.webp",
  },
  {
    round: 7,
    country: "Germany",
    date: "March 7-9, 2027",
    category: "upcoming",
    circuit: "Sachsenring",
    flag: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592285/Flag_of_Germany.svg_cosgvt.webp",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592480/Sachsenring_2001-2002.svg_iufrbg.webp",
  },
  {
    round: 8,
    country: "United Kingdom",
    date: "March 21-23, 2027",
    category: "upcoming",
    circuit: "Silverstone Circuit",
    flag: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592285/Flag_of_the_United_Kingdom__3-5.svg_bawxb1.webp",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592480/Silverstone_Circuit_2003-2009_gadgfa.png",
  },
  {
    round: 9,
    country: "Austria",
    date: "April 4-6, 2027",
    category: "upcoming",
    circuit: "Red Bull Ring",
    flag: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592285/Flag_of_Austria.svg_ypphfh.webp",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592481/Red_Bull_Ring_2022_ou0ysz.png",
  },
  {
    round: 10,
    country: "San Marino",
    date: "April 18-20, 2027",
    category: "upcoming",
    circuit: "Misano World Circuit Marco Simoncelli",
    flag: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592285/Flag_of_San_Marino__pre_2011.svg_gp0kuu.webp",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592479/Misano_World_Circuit__pre-1993.svg_aimeo2.webp",
  },
  {
    round: 11,
    country: "Japan",
    date: "May 2-4, 2027",
    category: "upcoming",
    circuit: "Mobility Resort Motegi",
    flag: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592284/Flag_of_Japan__Bakumatsu.svg_r4q6rv.webp",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797593088/Twin_Ring_Motegi_east_map.svg_gzzztm.webp",
  },
  {
    round: 12,
    country: "Australia",
    date: "May 16-18, 2027",
    category: "upcoming",
    circuit: "Phillip Island Grand Prix Circuit",
    flag: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592262/Flag_of_Australia.svg_m2pqby.webp",
    motogpCircuit: "https://res.cloudinary.com/dkvjzljuz/image/upload/v1797592479/Phillip_Island_Grand_Prix_Circuit_v2022.svg_tp2lve.webp",
  },
];

const Calcoursole = ({ category = "all" }) => {
  const visibleRaces = raceCalendar.filter(
    (race) => category === "all" || race.category === category,
  );
  const jsxEle=(visibleRaces)=>{

  }
  return (<>
    <section className="Calender-cards-container1">
          {visibleRaces.map((race) => (
          <div className="Calender-cards1" key={race.round}>
            <div className="card-tag">
              <span className="upcomingrace">
                <p className="upcomtag">Round {race.round}</p>
              </span>
              <img
                src={race.flag}
                className="upcomflag"
                alt={`${race.country} flag`}
              />
            </div>
            <div className="card-content-details">
              <div>
                <h3 className="upcomstate">{race.country}</h3>
                <p>
                  <span>Date: </span>{race.date}
                </p>
                <p>
                  <span>Circuit: </span>{race.circuit}
                </p>
              </div>
              <div>
                <img src={race.motogpCircuit} alt={`${race.circuit} track`}  className="cicuit-track"/>
              </div>
            </div>
          </div>
        ))}
    </section>
    <div className="Calender-cards-container">
      <Carousel autoplay>
        {visibleRaces.map((race) => (
          <div className="Calender-cards" key={race.round}>
            <div className="card-tag">
              <span className="upcomingrace">
                <p className="upcomtag">Round {race.round}</p>
              </span>
              <img
                src={race.flag}
                className="upcomflag"
                alt={`${race.country} flag`}
              />
            </div>
            <div className="card-content-details">
              <div>
                <h3 className="upcomstate">{race.country}</h3>
                <p>
                  <span>Date: </span>{race.date}
                </p>
                <p>
                  <span>Circuit: </span>{race.circuit}
                </p>
              </div>
              <div>
                <img src={race.motogpCircuit} alt={`${race.circuit} track`}  className="cicuit-track"/>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
   
    </div>

    </>
  );
};

export default Calcoursole;

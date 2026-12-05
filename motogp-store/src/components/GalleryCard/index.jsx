import { useState } from "react";
import photolst, { photoCategories } from "./photlst";
import "./index.css";

const  Gallery =()=> {
  

  const[activeBtn,setActivebtn]=useState(photoCategories[0].id)

  const clicks = (id) => {
     setActivebtn(id)
  };

  const getLst=()=>{
   const filterlst=photolst.filter(each=>each.name===activeBtn)
   return filterlst
  }
 console.log(activeBtn)

  
    return (
      <div className="gallery-container">
        <div className="photo-txt">
          <h1>Photo Gallery</h1>
          <p>Feel the speed.Relieve the moments</p>
        </div>
        <ul className="photo-moment-btn">
          {photoCategories.map((each) => (
            <li key={each.id}>
            
              <button  type="button" className={each.id===activeBtn?"active-btn":"photo-btn"} onClick={()=>clicks(each.id)}>
                {each.id}
              </button>
          </li>
          ))}
        </ul>
       <div className="photo-grid">
          {getLst().map((each) => (
            <div
              className="phot-card"
              key={each.id}
              style={{ backgroundImage: `url("${each.image}")` }}
            >
              <div className="photo-tag">
                <div>
                  <i className="fa-solid fa-camera fa-sm"></i>
                  <p className="line">_____</p>
                </div>
                <div>
                  <p>{each.tagName}</p>
                  <p>{each.teamName}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }


export default Gallery;

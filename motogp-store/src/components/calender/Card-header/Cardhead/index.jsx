import Track from "../Track"
import "./Cardhead.css"

const Cardhead=()=>{
return (
   <header className="lapcontainer">
      <div className="lapcontent">
    <div className="round-tag-container">
        <span className="racetag">Next race . ROUND 18</span>
     <div className="country">
       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjZxC8fHZz3rbl0VnQsVWt-61zC6VDqViMRnH_P3NlZKmdrlxG" className="flag-ims"/>
       <span>MYS</span>
     </div>
    </div>
    <div className="trakname-container">
      <h1>Malaysia GP</h1>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjZxC8fHZz3rbl0VnQsVWt-61zC6VDqViMRnH_P3NlZKmdrlxG" className="flag-ims"/>
    <span>Oct 23-25,2026</span>
    <p><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjZxC8fHZz3rbl0VnQsVWt-61zC6VDqViMRnH_P3NlZKmdrlxG" className="flag-ims"/>
    <span>Sepang International Cicuit</span></p>
    </div>
    </div>
    <Track/>
   </header>
)
}



export default Cardhead
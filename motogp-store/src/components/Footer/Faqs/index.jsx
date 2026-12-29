import FaqItems from "../FaqItems"
import { useState } from "react";
import "./index.css"
const footerLinks = [
  {
    id: 1,
    title: "Explore",
    links: [
      { id: 1, name: "Riders" },
      { id: 2, name: "Teams" },
      { id: 3, name: "Calendar" },
      { id: 4, name: "Standings" },
      { id: 5, name: "Results" }
    ]
  },
  {
    id: 2,
    title: "Experience",
    links: [
      { id: 1, name: "News" },
      { id: 2, name: "Gallery" },
      { id: 3, name: "Highlights" },
      { id: 4, name: "Merchandise" }
    ]
  },
  {
    id: 3,
    title: "About",
    links: [
      { id: 1, name: "About Us" },
      { id: 2, name: "Contact" },
      { id: 3, name: "Careers" },
      { id: 4, name: "FAQ" }
    ]
  }
];

const Faqs=()=>{
  const [active,setactive]=useState("")
  const activeId=(id)=>{
   setactive(current => current === id ? "" : id)
  }


    return (
      <>
<div className="foot-opt-container">      {
        footerLinks.map(each=>(
          <FaqItems key={each.id} items={each} activeId={activeId} isTrue={active===each.id}/>
        ))
      }
      </div>
      </>
    )
}

export default Faqs

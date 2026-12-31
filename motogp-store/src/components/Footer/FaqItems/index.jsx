import "./FaqItems.css";
const FaqItems = (props) => {
  const { items, activeId, isTrue } = props;
  const { id, title, links} = items;
  const clickIt = () => {
    activeId(id);
  };
  const lsts=()=>{
    return(
      <ul className="lsts-items">
       {
        links.map(each=>(
          <li>{each.name}</li>
        ))
  }
      </ul>
      )
  }
  return (
    <>
      <div className="foot-opt">
        <h4 className="lsts-title"><i className="fa-solid fa-slash fa-rotate-90 slash" ></i>{title}</h4>
        <button onClick={clickIt} className="dropdown-btn">{!isTrue?(<i className="fa-solid fa-angle-down"></i>):(<i className="fa-solid fa-chevron-up" ></i>)}</button>
      </div>
      <hr className="faq-divider" />
      {
        isTrue?(lsts()):""
      }
      
        <div className="lap-approach">
                    <h5 className="lsts-title"><i className="fa-solid fa-slash fa-rotate-90 slash" ></i>{title}</h5>

         {lsts()}
        </div>
    </>
  );
};

export default FaqItems;

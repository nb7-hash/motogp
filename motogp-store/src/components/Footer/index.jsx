import FootHead from "./FootHead";
import Faqs from "./Faqs";
import BottomFaqs from "./BottomFaqs";
import "./Footer.css";

const Footer = () => {
  return (
    <>
      <section className="Foot-container">
        <div className="boxes">
        <FootHead />
        <Faqs />
        </div>
              <BottomFaqs />

      </section>

    </>
  );
};

export default Footer;

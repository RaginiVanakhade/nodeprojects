import { Link } from "react-router-dom";
import "../../styles/abouthome.css";

// Sample text: change it to match your company
const INFO = [
    { title: "What we do", text: "We plan and build residential projects, with layouts designed for everyday family life." },
    { title: "How we work", text: "We explain pricing, plans and timelines clearly, so you can decide with confidence." },
    { title: "After you book", text: "Our team stays in touch and guides you through each step up to handover." },
];

const Abouthome = ({ company }) => (
    <section className="about-block">
        <h2>About our company</h2>
        <p className="about-vision">{company?.vision || "Creating spaces for better living."}</p>

        <div className="about-info">
            {INFO.map((item) => (
                <article key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                </article>
            ))}
        </div>

        <Link to="/about" className="about-button">Know more about us</Link>
    </section>
);

export default Abouthome;
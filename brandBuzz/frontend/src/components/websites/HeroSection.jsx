import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/nav.css";
import photo1 from "../../assets/one.jpg";
import photo2 from "../../assets/two.avif";
import photo3 from "../../assets/three.jpg";

// Sample text: replace with your real details
const SLIDES = [
    { image: photo1, name: "Exterior", title: "Homes designed around your life" },
    { image: photo2, name: "Interior", title: "Bright rooms with space to breathe" },
    { image: photo3, name: "Amenities", title: "Weekends without leaving home" },
];

const HeroSection = ({ company }) => {
    const [active, setActive] = useState(0);

    // Changes the background automatically every 5 seconds
    useEffect(() => {
        const timer = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="slider-hero">
            {SLIDES.map((slide, i) => (
                <div
                    key={slide.name}
                    aria-hidden="true"
                    className={`slide ${i === active ? "is-active" : ""}`}
                    style={{ backgroundImage: `url("${slide.image}")` }}
                />
            ))}

            <div className="slider-text">
                <p>{company?.companyName || "BrandBuzz Developers"}</p>
                <h1>{SLIDES[active].title}</h1>
                <Link to="/contact" className="slider-primary">Book a site visit</Link>
                <Link to="/projects" className="slider-secondary">View projects</Link>
            </div>

            <div className="slider-labels" aria-hidden="true">
                {SLIDES.map((slide, i) => (
                    <span key={slide.name} className={i === active ? "is-active" : ""}>
                        {slide.name}
                    </span>
                ))}
            </div>
        </section>
    );
};

export default HeroSection;
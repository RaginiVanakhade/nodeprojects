import { useEffect, useRef, useState } from "react";
import { Grid, Box, Typography } from "@mui/material";
import "../../styles/statussection.css";

// Replace with your real company figures
const stats = [
    { value: 10, suffix: "+", label: "Years Experience" },
    { value: 25, suffix: "+", label: "Projects Delivered" },
    { value: 500, suffix: "+", label: "Happy Families" },
    { value: 100, suffix: "%", label: "Commitment" },
];

const StatsSection = () => {
    const sectionRef = useRef(null);
    const [progress, setProgress] = useState(0);

    // Count up once, when the section comes into view
    useEffect(() => {
        let frame;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();

                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                    setProgress(1);
                    return;
                }

                const start = performance.now();
                const tick = (now) => {
                    const t = Math.min(Math.max((now - start) / 1800, 0), 1);
                    setProgress(1 - Math.pow(1 - t, 3));
                    if (t < 1) frame = requestAnimationFrame(tick);
                };
                frame = requestAnimationFrame(tick);
            },
            { threshold: 0.3 }
        );
        observer.observe(sectionRef.current);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <Box component="section" ref={sectionRef} className="stats-section">
            <Grid container spacing={3} className="stats-grid">
                {stats.map((item) => (
                    <Grid size={{ xs: 6, md: 3 }} key={item.label}>
                        <Box className="stat-card">
                            <Typography className="stat-number">
                                {Math.round(item.value * progress)}
                                <span>{item.suffix}</span>
                            </Typography>
                            <Typography className="stat-label">{item.label}</Typography>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default StatsSection;
import { useState } from "react";
import { useParams, Link } from "react-router-dom";

import { useProjectDetails } from "../../hooks/useProjects";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";
import { getImageUrl } from "../../utils/imageUrl";
import "../../styles/projectdetails.css";

const ProjectDetails = () => {
    const { id } = useParams();
    const { data, isLoading, isError } = useProjectDetails(id);
    const [active, setActive] = useState(0);

    if (isLoading) return <Loader />;
    if (isError || !data?.project) {
        return <ErrorMessage message="Project not found." />;
    }

    const project = data.project;
    const images = project.images || [];
    const mainImage = images[active] || images[0];

    return (
        <div className="pd-page">
            <div className="pd-wrap">
                <Link to="/projects" className="pd-back">Back to all projects</Link>

                <section className="pd-top">
                    <div>
                        {mainImage && (
                            <img className="pd-main" src={getImageUrl(mainImage.url)} alt={project.title} />
                        )}
                        {images.length > 1 && (
                            <div className="pd-thumbs">
                                {images.map((image, index) => (
                                    <button
                                        key={image._id || index}
                                        type="button"
                                        onClick={() => setActive(index)}
                                        className={image === mainImage ? "active" : ""}
                                        aria-label={`Show photo ${index + 1}`}
                                    >
                                        <img src={getImageUrl(image.url)} alt="" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="pd-info">
                        <span className={`pd-status pd-status-${String(project.status || "").toLowerCase()}`}>
                            {project.status}
                        </span>
                        <h1>{project.title}</h1>
                        <p>{project.location}</p>
                        <strong>{project.price || "Contact us for pricing"}</strong>
                        <Link to={`/contact?project=${project._id}`}>Enquire about this project</Link>
                    </div>
                </section>

                <section className="pd-bottom">
                    <div>
                        <h2>About this project</h2>
                        <p>{project.description}</p>
                    </div>
                    {project.amenities?.length > 0 && (
                        <div>
                            <h2>Amenities</h2>
                            <ul>
                                {project.amenities.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default ProjectDetails;
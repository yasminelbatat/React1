import { FaStar } from "react-icons/fa";
import "./About.css";

export default function About() {
    return (
        <div className="abouttt">
            <h1 className="text-white text-center pt-5 fw-bolder">ABOUT COMPONENT</h1>
            <div className="d-flex align-items-center justify-content-center my-3">
                <div className="line"></div>
                <FaStar size={30} color="white" />
                <div className="line"></div>
            </div>
            <div className="container my-5">
                <div className="row g-4">
                    <div className="col-12 col-md-6">
                        <div className="card h-100">
                            <div className="card-body">
                                <p className="card-text text-center">
                                    Freelancer is a free bootstrap theme created by Route. 
                                    The download includes the complete source files including HTML, CSS, 
                                    and JavaScript as well as optional SASS stylesheets for easy customization.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="card h-100">
                            <div className="card-body">
                                <p className="card-text text-center">
                                    Freelancer is a free bootstrap theme created by Route. 
                                    The download includes the complete source files including HTML, CSS, 
                                    and JavaScript as well as optional SASS stylesheets for easy customization.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

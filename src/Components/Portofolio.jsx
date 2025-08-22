import "./Portofolio.css"
import { FaStar } from "react-icons/fa";
import port1 from "../assets/port1.png";
import port2 from "../assets/port2.png";
import port3 from "../assets/port3.png";
import { FaPlus } from "react-icons/fa";

export default function Portofolio() {
    return (
        <div className="py-5 porto">
            <h1 className=" text-center pt-5 fw-bolder">PORTOFOLIO COMPONENT</h1>
            <div className="d-flex align-items-center justify-content-center my-3">
                <div className="lines"></div>
                    <FaStar size={30} color="#2C3E50" />
                <div className="lines"></div>
            </div>
            <div className="container1 p-5">
              <div className="row mb-3">
                <div className="card col-md-4">
                  <img src={port1} alt="img1" />
                  <div className="layer"><FaPlus size={100} color="white" className="layer-icon" /></div>
                </div>
                <div className="card col-md-4">
                  <img src={port2} alt="img1" />
                  <div className="layer"><FaPlus size={100} color="white" className="layer-icon" /></div>
                </div>
                <div className="card col-md-4">
                  <img src={port3} alt="img1" />
                  <div className="layer"><FaPlus size={100} color="white" className="layer-icon" /></div>
                </div>
              </div>
              <div className="row">
                <div className="card col-md-4">
                  <img src={port1} alt="img1" />
                  <div className="layer"><FaPlus size={100} color="white" className="layer-icon" /></div>
                </div>
                <div className="card col-md-4">
                  <img src={port2} alt="img1" />
                  <div className="layer"><FaPlus size={100} color="white" className="layer-icon" /></div>
                </div>
                <div className="card col-md-4">
                  <img src={port3} alt="img1" />
                  <div className="layer"><FaPlus size={100} color="white" className="layer-icon" /></div>
                </div>
              </div>
            </div>
        </div>
    )
}
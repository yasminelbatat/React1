import avatar from "../assets/avatar.svg";
import { FaStar } from "react-icons/fa";
import "./Home.css"

export default function Home() {
    return (
        <div className="text-center mainpg">
            <img src={avatar} alt="avatar" width="300" />
            <h1 className="text-white fw-bold fs-1">START FRAMEWORK</h1>
            <div className="d-flex align-items-center justify-content-center my-3">
                <div className="line"></div>
                    <FaStar size={30} color="white" />
                <div className="line"></div>
            </div>
            <p className="text-white fs-4">
                Graphic Artist - Web Designer - Illustrator
            </p>
        </div>
    );
}

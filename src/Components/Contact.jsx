import "./Contact.css";
import { FaStar } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="contact py-1">
      <h1 className="text-center pt-5 fw-bold">CONTACT SECTION</h1>
      <div className="d-flex align-items-center justify-content-center my-3">
        <div className="lines"></div>
        <FaStar size={30} color="#2C3E50" />
        <div className="lines"></div>
      </div>
      <div className="container">
        <div className="my-5">
          <input type="text"className="form-control custom-input"id="exampleFormControlInput1"placeholder="userName"/>
        </div>
        <div className="my-5">
          <input type="number"className="form-control custom-input"id="exampleFormControlInput1"placeholder="userAge"/>
        </div>
        <div className="my-5">
          <input type="email"className="form-control custom-input"id="exampleFormControlInput1"placeholder="userEmail"/>
        </div>
        <div className="my-5">
          <input type="password"className="form-control custom-input"id="exampleFormControlInput1"placeholder="userPassword"/>
        </div>
        <div className="my-5">
          <button type="submit" class="btn btn-primary mb-3">Send Message</button>
        </div>
      </div>
    </div>
  );
}

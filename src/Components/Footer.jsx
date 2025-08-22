import "./Footer.css";

export default function Footer() {
    return (
        <footer className="bg-dark text-white">
            <div className="footer1 pt-5">
                <div className="container">
                    <div className="row text-center text-sm-start">
                        <div className="col-12 col-sm-4 mb-4 mb-sm-0">
                            <h5>LOCATION</h5>
                            <p className="mb-1">2215 John Daniel Drive</p>
                            <p>Clark, MO 65243</p>
                        </div>
                        <div className="col-12 col-sm-4 mb-4 mb-sm-0">
                            <h5>AROUND THE WEB</h5>
                            <p>Facebook, Twitter, Instagram</p>
                        </div>
                        <div className="col-12 col-sm-4">
                            <h5>ABOUT FREELANCER</h5>
                            <p className="mb-0">
                            Freelance is a free to use, licensed Bootstrap theme created by Route
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="text-center pt-4 pb-3 footer2">
                <p className="mb-0">&copy; Your Website 2024</p>
            </div>
        </footer>
    );
}
import {Link } from "react-router-dom";
import Footer from './common/Footer';
import Header from './common/Header';

export default function Home() {
    return(
        <div>
            <Header/>
            <br></br>
            <h1>
                VACCINATION CENTER MANAGEMENT SYSTEM
            </h1>
           <br></br>
            <p>
                <Link to="/admin/login" className="me-4 fw-bold fs-5">Admin Login</Link>
                <Link to="/patient/login" className="me-4 fw-bold fs-5">Patient login </Link>
                <Link to="/patient/registration" className="me-4 fw-bold fs-5">Patient registration </Link>
                <br></br>
               
            </p>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            
            <Footer/>
           
          
        </div>
    );
}
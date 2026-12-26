
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

export default function PatientDashboard() {

    const navigate = useNavigate();
    const location = useLocation();

    // Get logged-in patient ID from PatientSignIn.js
    const patientId = location.state?.patientId;

    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch Patient Dashboard Details
    useEffect(() => {

        if (!patientId) {
            alert("Please login again");
            navigate("/patient/login");
            return;
        }

        axios.get(
            `http://localhost:5000/api/patients/dashboard/${patientId}`
        )
            .then(response => {

                // Display complete backend response in console
                console.log(
                    "PATIENT DASHBOARD API RESPONSE:",
                    response.data
                );

                setDetails(response.data.data);
                setLoading(false);

            })
            .catch(error => {

                console.log("Dashboard API Error:", error);

                setLoading(false);

                alert("Unable to fetch patient dashboard details");

            });

    }, [patientId, navigate]);


    // Logout Function
    async function handleLogout() {

        try {

            const response = await axios.post(
                "http://localhost:5000/api/patients/logout",
                {}
            );

            alert(response.data.message);

            setDetails(null);

            navigate("/patient/login");

        }
        catch (error) {

            console.log(error);

            alert("Logout failed");

        }
    }


    // Loading Message
    if (loading) {

        return (
            <h4 className="text-center mt-5">
                Loading...
            </h4>
        );

    }


    // If Patient Details Not Available
    if (!details) {

        return (
            <div className="text-center mt-5">

                <h4>No patient details found</h4>

            </div>
        );

    }


    const patient = details.patient;
    const center = details.vaccinationCenter;


    return (

        <div className="container mt-4">

            {/* Dashboard Heading and Logout Button */}

            <div className="position-relative text-center mb-4">

                <h3 className="text-primary text-center w-100">
                    WELCOME TO PATIENT DASHBOARD
                </h3>

                <button
                    className="btn btn-danger position-absolute"
                    style={{ right: "0", top: "0" }}
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>


            {/* Patient Basic Details */}

            <h4 className=" mb-3">
                Patient Basic Details
            </h4>

            <table className="table table-bordered table-striped">

                <tbody>

                    <tr>
                        <th>Name</th>
                        <td>{patient?.name}</td>
                    </tr>

                    <tr>
                        <th>Email</th>
                        <td>{patient?.email}</td>
                    </tr>

                    <tr>
                        <th>Age</th>
                        <td>{patient?.age}</td>
                    </tr>

                    <tr>
                        <th>Gender</th>
                        <td>{patient?.gender}</td>
                    </tr>

                    <tr>
                        <th>Height</th>
                        <td>{patient?.height}</td>
                    </tr>

                    <tr>
                        <th>Weight</th>
                        <td>{patient?.weight}</td>
                    </tr>

                    <tr>
                        <th>City</th>
                        <td>{patient?.city}</td>
                    </tr>

                    <tr>
                        <th>Pincode</th>
                        <td>{patient?.pincode}</td>
                    </tr>

                </tbody>

            </table>


            {/* Vaccination Assignment Details */}

            <h4 className="mt-4 mb-3">
                Vaccination Assignment Details
            </h4>

            <p>

                <strong>Assignment Status: </strong>

                <span className={
                    details.assignmentStatus === "Assigned"
                        ? "text-success fw-bold"
                        : "text-danger fw-bold"
                }>

                    {details.assignmentStatus}

                </span>

            </p>


            {/* Vaccination Center Details */}

            {center ? (

                <table className="table table-bordered table-striped">

                    <tbody>

                        <tr>
                            <th>Center Name</th>
                            <td>{center.centerName}</td>
                        </tr>

                        <tr>
                            <th>Address</th>
                            <td>{center.address}</td>
                        </tr>

                        <tr>
                            <th>City</th>
                            <td>{center.city}</td>
                        </tr>

                        <tr>
                            <th>Pincode</th>
                            <td>{center.pincode}</td>
                        </tr>

                        <tr>
                            <th>Vaccine Name</th>
                            <td>{center.vaccineName}</td>
                        </tr>

                        <tr>
                            <th>Vaccination Date</th>
                            <td>
                                {center.vaccinationDate
                                    ? new Date(
                                        center.vaccinationDate
                                    ).toLocaleDateString("en-IN")
                                    : ""}
                            </td>
                        </tr>

                        <tr>
                            <th>Reporting Time</th>
                            <td>{center.reportingTime}</td>
                        </tr>

                    </tbody>

                </table>

            ) : (

                <p className="text-danger">
                    No vaccination center assigned yet.
                </p>

            )}

        </div>

    );

}

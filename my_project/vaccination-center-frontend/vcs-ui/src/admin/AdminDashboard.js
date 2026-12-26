
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {

    const navigate = useNavigate();

    const apiURL = "http://localhost:5000/api/admin/centers";
    const assignmentURL = "http://localhost:5000/api/admin/assignments";

    const [details, setDetails] = useState([]);
    const [assignments, setAssignments] = useState([]);

    // GET API - Display vaccination centers
    const fetchCenters = () => {
        axios.get(apiURL)
            .then(response => {
                setDetails(response.data.data);
            })
            .catch(err => console.log(err));
    };

    // GET API - Display patient assignments
    const fetchAssignments = () => {
        axios.get(assignmentURL)
            .then(response => {
                console.log("PATIENT ASSIGNMENTS:", response.data);
                setAssignments(response.data.data);
            })
            .catch(err => console.log(err));
    };

    useEffect(() => {
        fetchCenters();
        fetchAssignments();
    }, []);

    // DELETE API - Delete vaccination center
    const deleteCenter = (id) => {

        if (!window.confirm("Are you sure you want to delete this vaccination center?")) {
            return;
        }

        axios.delete(`${apiURL}/${id}`)
            .then(response => {

                alert(response.data.message);

                // Reload latest vaccination centers
                fetchCenters();
                fetchAssignments();

            })
            .catch(err => {
                console.log(err);
                alert("Unable to delete vaccination center");
            });
    };

    return (

        <div className="container mt-5">

            <h1 className="text-primary text-center">
                WELCOME TO ADMIN DASHBOARD
            </h1>

            <br />

            {/* VACCINATION CENTERS TABLE */}

            <h3 className="text-center mb-4">
                VACCINATION CENTERS DETAILS
            </h3>

            <div className="table-responsive">

                <table className="table table-bordered table-hover text-center align-middle shadow">

                    <thead className="table-dark">

                        <tr>
                            <th className="table-dark text-nowrap">CENTER NAME</th>
                            <th>ADDRESS</th>
                            <th>CITY</th>
                            <th>PINCODE</th>
                            <th className="text-nowrap">VACCINE NAME</th>
                            <th className="text-nowrap">VACCINATION DATE</th>
                            <th className="text-nowrap">REPORTING TIME</th>
                            <th className="text-nowrap">AVAILABLE SLOTS</th>
                            <th>DESCRIPTION</th>
                            <th>ACTION</th>
                        </tr>

                    </thead>

                    <tbody>

                        {
                            details.map(detail => (

                                <tr key={detail._id || detail.centerId}>

                                    <td>{detail.centerName}</td>
                                    <td>{detail.address}</td>
                                    <td>{detail.city}</td>
                                    <td>{detail.pincode}</td>
                                    <td>{detail.vaccineName}</td>
                                    <td>{detail.vaccinationDate}</td>
                                    <td>{detail.reportingTime}</td>
                                    <td>{detail.availableSlots}</td>
                                    <td>{detail.description}</td>

                                    <td className="text-nowrap">

                                        {/* EDIT BUTTON */}
                                        <button
                                            className="btn btn-primary btn-sm me-2"
                                            onClick={() =>
                                                navigate(
                                                    "/admin/updatevaccinationcenter",
                                                    { state: detail }
                                                )
                                            }
                                        >
                                            EDIT
                                        </button>

                                        {/* DELETE BUTTON */}
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                deleteCenter(detail._id || detail.centerId)
                                            }
                                        >
                                            DELETE
                                        </button>

                                    </td>

                                </tr>

                            ))
                        }

                    </tbody>

                </table>

            </div>
            <br></br>

            <button
                onClick={() => navigate('/admin/vaccinationonboard')}
                className="btn btn-primary"
            >
                Add Vaccination Center
            </button>


            <br />
            <br />
            <hr />
            <br />


            {/* PATIENT ASSIGNMENTS TABLE */}

            <h3 className="text-center mb-4">
                PATIENT VACCINATION ASSIGNMENTS
            </h3>

            <div className="table-responsive">

                <table className="table table-bordered table-hover text-center align-middle shadow">

                    <thead className="table-dark">

                        <tr>
                            <th className="table-dark text-nowrap">PATIENT NAME</th>
                            <th>EMAIL</th>
                            <th>AGE</th>
                            <th>CITY</th>
                            <th>PINCODE</th>
                            <th className="table-dark text-nowrap">CENTER NAME</th>
                            <th>ADDRESS</th>
                            <th className="table-dark text-nowrap">VACCINE NAME</th>
                            <th className="table-dark text-nowrap">VACCINATION DATE</th>
                            <th className="table-dark text-nowrap">REPORTING TIME</th>
                            <th className="table-dark text-nowrap">ASSIGNED DATE</th>
                            <th>STATUS</th>
                        </tr>

                    </thead>

                    <tbody>

                        {
                            assignments.length > 0 ? (

                                assignments.map(assignment => (

                                    <tr key={assignment.assignmentId}>

                                        <td>{assignment.patient?.name || "-"}</td>

                                        <td>{assignment.patient?.email || "-"}</td>

                                        <td>{assignment.patient?.age || "-"}</td>

                                        <td>{assignment.patient?.city || "-"}</td>

                                        <td>{assignment.patient?.pincode || "-"}</td>

                                        <td>
                                            {assignment.vaccinationCenter?.centerName || "Not Assigned"}
                                        </td>

                                        <td>
                                            {assignment.vaccinationCenter?.address || "-"}
                                        </td>

                                        <td>
                                            {assignment.vaccinationCenter?.vaccineName || "-"}
                                        </td>

                                        <td>
                                            {assignment.vaccinationCenter?.vaccinationDate
                                                ? new Date(
                                                    assignment.vaccinationCenter.vaccinationDate
                                                ).toLocaleDateString("en-IN")
                                                : "-"}
                                        </td>

                                        <td>
                                            {assignment.vaccinationCenter?.reportingTime || "-"}
                                        </td>

                                        <td>
                                            {assignment.assignedDate
                                                ? new Date(
                                                    assignment.assignedDate
                                                ).toLocaleDateString("en-IN")
                                                : "-"}
                                        </td>

                                        <td>

                                            <span className={
                                                assignment.status === "Assigned"
                                                    ? "badge bg-success"
                                                    : "badge bg-danger"
                                            }>
                                                {assignment.status}
                                            </span>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="12">
                                        No patient assignments found
                                    </td>
                                </tr>

                            )
                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

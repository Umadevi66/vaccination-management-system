
import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

export default function UpdateVaccinationCentre() {

    const location = useLocation();
    const navigate = useNavigate();

    // Get selected center details
    const center = location.state;

    const [details, setDetails] = useState(() => ({
        centerName: center?.centerName || "",
        address: center?.address || "",
        city: center?.city || "",
        pincode: center?.pincode || "",
        vaccineName: center?.vaccineName || "",
        vaccinationDate: center?.vaccinationDate
            ? center.vaccinationDate.substring(0, 10)
            : "",
        reportingTime: center?.reportingTime || "",
        availableSlots: center?.availableSlots ?? "",
        description: center?.description || ""
    }));

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setDetails({
            ...details,
            [name]: value
        });
    };

    // PUT API - Update vaccination center
    const handleUpdate = (e) => {

        e.preventDefault();

        if (!center?._id && !center?.centerId) {
            alert("Vaccination center details not found");
            return;
        }

        const id = center._id || center.centerId;

        const updatedData = {
            ...details,
            vaccinationDate: `${details.vaccinationDate}T00:00:00.000Z`,
            availableSlots: Number(details.availableSlots)
        };

        axios.put(
            `http://localhost:5000/api/admin/centers/${id}`,
            updatedData
        )
            .then(response => {

                alert(response.data.message);

                // Redirect to Admin Dashboard
                navigate("/admin/adminDashboard");

            })
            .catch(err => {

                console.log(err);

                alert("Unable to update vaccination center");

            });
    };

    // Handle direct page access
    if (!center) {
        return (
            <div className="container mt-5">

                <p className="text-danger">
                    Please select a vaccination center from Admin Dashboard.
                </p>

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/admin/adminDashboard")}
                >
                    Back to Dashboard
                </button>

            </div>
        );
    }

    return (

        <div className="container mt-5">

            <h3 className="text-center mb-4">
                UPDATE VACCINATION CENTER
            </h3>

            <form onSubmit={handleUpdate}>

                <div className="row mb-3 align-items-center">

                    <label className="col-md-3 col-form-label fw-bold">
                        Center Name :
                    </label>

                    <div className="col-md-9">
                        <input
                            type="text"
                            name="centerName"
                            className="form-control"
                            value={details.centerName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                <div className="row mb-3 align-items-center">

                    <label className="col-md-3 col-form-label fw-bold">
                        Address :
                    </label>

                    <div className="col-md-9">
                        <input
                            type="text"
                            name="address"
                            className="form-control"
                            value={details.address}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                <div className="row mb-3 align-items-center">

                    <label className="col-md-3 col-form-label fw-bold">
                        City :
                    </label>

                    <div className="col-md-9">
                        <input
                            type="text"
                            name="city"
                            className="form-control"
                            value={details.city}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                <div className="row mb-3 align-items-center">

                    <label className="col-md-3 col-form-label fw-bold">
                        Pincode :
                    </label>

                    <div className="col-md-9">
                        <input
                            type="text"
                            name="pincode"
                            className="form-control"
                            value={details.pincode}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                <div className="row mb-3 align-items-center">

                    <label className="col-md-3 col-form-label fw-bold">
                        Vaccine Name :
                    </label>

                    <div className="col-md-9">
                        <input
                            type="text"
                            name="vaccineName"
                            className="form-control"
                            value={details.vaccineName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                <div className="row mb-3 align-items-center">

                    <label className="col-md-3 col-form-label fw-bold">
                        Vaccination Date :
                    </label>

                    <div className="col-md-9">
                        <input
                            type="date"
                            name="vaccinationDate"
                            className="form-control"
                            value={details.vaccinationDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                <div className="row mb-3 align-items-center">

                    <label className="col-md-3 col-form-label fw-bold">
                        Reporting Time :
                    </label>

                    <div className="col-md-9">
                        <input
                            type="text"
                            name="reportingTime"
                            className="form-control"
                            value={details.reportingTime}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                <div className="row mb-3 align-items-center">

                    <label className="col-md-3 col-form-label fw-bold">
                        Available Slots :
                    </label>

                    <div className="col-md-9">
                        <input
                            type="number"
                            name="availableSlots"
                            className="form-control"
                            value={details.availableSlots}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                <div className="row mb-3 align-items-center">

                    <label className="col-md-3 col-form-label fw-bold">
                        Description :
                    </label>

                    <div className="col-md-9">
                        <textarea
                            name="description"
                            className="form-control"
                            value={details.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                <div className="text-center mt-4">

                    <button
                        type="submit"
                        className="btn btn-primary me-2"
                    >
                        Update
                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => navigate("/admin/adminDashboard")}
                    >
                        Cancel
                    </button>

                </div>

            </form>

        </div>

    );

}

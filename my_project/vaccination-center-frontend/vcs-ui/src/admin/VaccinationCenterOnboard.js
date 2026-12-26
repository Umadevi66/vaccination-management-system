import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function VaccinationCenterOnboard() {

    const navigate = useNavigate();
    const [centerName, setCenterName] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [pincode, setPincode] = useState('');
    const [vaccineName, setVaccineName] = useState('');
    const [vaccinationDate, setVaccinationDate] = useState('');
    const [reportingTime, setReportingTime] = useState('');
    const [availableSlots, setAvailableSlots] = useState('');
    const [description, setDescription] = useState('');
    const [errors, setErrors] = useState({
        centername: '',
        address: '',
        city: '',
        pincode: '',
        vaccinename: '',
        vaccinationDate: '',
        reportingTime: '',
        availableSlots: '',
        description: ''

    });
    async function validation(e) {
        e.preventDefault()
        alert("Added Successfully")
        setErrors({
            centerName: centerName === '' ? 'Enter centername' : '',
            address: address === '' ? 'Enter address' : '',
            city: city === '' ? 'Enter city' : '',
            pincode: pincode === '' ? 'Enter pincode' : '',
            vaccineName: vaccineName === '' ? 'Enter vaccinename' : '',
            vaccinationDate: vaccinationDate === '' ? 'Enter vaccinationdate' : '',
            reportingTime: reportingTime === '' ? 'Enter reportingtime' : '',
            availableSlots: availableSlots === '' ? 'Enter availableslots' : '',
            description: description === '' ? 'Enter description' : '',



        });
        if (
            centerName === '' ||
            address === '' ||
            city === '' ||
            pincode === '' ||
            vaccineName === '' ||
            vaccinationDate === '' ||
            reportingTime === '' ||
            availableSlots === '' ||
            description === ''
        ) {
            return;
        }

        try {
             await axios.post("http://localhost:5000/api/admin/centers", {
                centerName: centerName,
                address: address,
                city: city,
                pincode: pincode,
                vaccineName: vaccineName,
                vaccinationDate: vaccinationDate,
                reportingTime: reportingTime + (Number(reportingTime.split(":")[0]) < 12 ? " AM" : " PM"),
                availableSlots: Number(availableSlots),
                description: description
            });

            alert("Added Successfully");
            navigate("/adminDashboard");

        } catch (error) {
            console.log("Status:", error.response.status);
            console.log("Backend Message:", error.response.data);
            alert(JSON.stringify(error.response.data));
        }
    }


    return (
        <div>
            <br></br>
            <h2 className="text-center">ADD VACCINATION CENTERS</h2>
            <br></br>

            <form className="d-flex justify-content-center" onSubmit={validation}>
                <table>
                    <tbody>
                        <tr>
                            <td>
                                <label className="me-3 fw-bold" >Center Name:</label>
                            </td>
                            <td>
                                <input type="text" placeholder="Enter center name" value={centerName} onChange={(e) => setCenterName(e.target.value)} className="form-control mb-3" ></input>
                                {errors.centerName && <span id="id1">{errors.centerName}</span>}
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <label className="me-3 fw-bold" >Address:</label>
                            </td>
                            <td>
                                <input type="text" placeholder="Enter Address" value={address} onChange={(e) => setAddress(e.target.value)} className="form-control mb-3" ></input>
                                {errors.address && <span id="id1">{errors.address}</span>}
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <label className="me-3 fw-bold" >City:</label>
                            </td>
                            <td>
                                <input type="text" placeholder="Enter City" value={city} onChange={(e) => setCity(e.target.value)} className="form-control mb-3"   ></input>
                                {errors.city && <span id="id1">{errors.city}</span>}
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <label className="me-3 fw-bold">Pincode:</label>
                            </td>
                            <td>
                                <input type="number" placeholder="Enter Pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} className="form-control mb-3"   ></input>
                                {errors.pincode && <span id="id1">{errors.pincode}</span>}
                            </td>
                        </tr>




                        <tr>
                            <td>
                                <label className="me-3 fw-bold">Vaccine Name::</label>
                            </td>
                            <td>
                                <input type="text" placeholder="Enter Vaccine Name:" value={vaccineName} onChange={(e) => setVaccineName(e.target.value)} className="form-control mb-3"  ></input>
                                {errors.vaccineName && <span id="id1">{errors.vaccineName}</span>}
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <label className="me-3 fw-bold">Vaccination Date:</label>
                            </td>
                            <td>
                                <input type="date" placeholder="Enter Vaccination date" value={vaccinationDate} onChange={(e) => setVaccinationDate(e.target.value)} className="form-control mb-3"  ></input>
                                {errors.vaccinationDate && <span id="id1">{errors.vaccinationDate}</span>}
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <label className="me-3 fw-bold">Reporting Time:</label>
                            </td>
                            <td>
                                <input type="time" placeholder="Enter reportingtime" value={reportingTime} onChange={(e) => setReportingTime(e.target.value)} className="form-control mb-3"  ></input>
                                {errors.reportingTime && <span id="id1">{errors.reportingTime}</span>}
                            </td>
                        </tr>


                        <tr>
                            <td>
                                <label className="me-3 fw-bold">Available Slots:</label>
                            </td>
                            <td>
                                <input type="number" placeholder="Enter availableslots" value={availableSlots} onChange={(e) => setAvailableSlots(e.target.value)} className="form-control mb-3"   ></input>
                                {errors.availableSlots && <span id="id1">{errors.availableSlots}</span>}
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <label className="me-3 fw-bold">Description:</label>
                            </td>
                            <td>
                                <input type="text" placeholder="Enter Description" value={description} onChange={(e) => setDescription(e.target.value)} className="form-control mb-3"  ></input>
                                {errors.description && <span id="id1">{errors.description}</span>}
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <input type="submit" value="Add" className="btn btn-primary" onClick={() => navigate('/admin/adminDashboard')} ></input>
                            </td>
                            <td>
                                <input type="reset" value="Cancel" className="btn btn-primary" onClick={() => navigate('/admin/adminDashboard')}></input>
                            </td>
                        </tr>
                    </tbody>

                </table>
            </form>
        </div>
    );
}
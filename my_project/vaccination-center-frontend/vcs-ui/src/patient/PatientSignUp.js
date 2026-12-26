import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function AdminSignUp() {
    const patientSignUpUrl = "http://localhost:5000/api/patients/register";
    const navigate = useNavigate()
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [city, setCity] = useState('');
    const [pincode, setPincode] = useState('');  
    const [message, setMessage] = useState('');  
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        password: '',
        age: '',
        height: '',
        weight: '',
        city: '',
        pincode: ''

    });
    async function validation (e) {
        e.preventDefault()
        setErrors({
            name: name === '' ? 'Enter name' : '',
            email: email === '' ? 'Enter email' : '',
            password: password === '' ? 'Enter password' : '',
            age: age === '' ? 'Enter age' : '',
            gender: gender === '' ? 'Select gender' : '',
            height: height === '' ? 'Enter height' : '',
            weight: weight === '' ? 'Enter weight' : '',
            city: city === '' ? 'Enter city' : '',
            pincode: pincode === '' ? 'Enter pincode' : '',



        });
        try {
            const response=await axios.post(patientSignUpUrl, {name,email,password,age,gender,height,weight,city,pincode})
            console.log(response)
            alert("rigistered successfully")
            if (response.data.success) {
                navigate("/patient/login")
            }
            else {
                setMessage("something went wrong")
            }
        } catch (error) {
            setMessage(error.response?.data?.message||"SignUp failed please try again")
        }



    };
    return (
        <div>
            <br></br>
            <h1 classNmae="text-center">PATIENT REGISTRATION</h1>
            <br></br>
            <p className="error-message">{message}</p>
            <form className="d-flex justify-content-center" onSubmit={validation}>
                <table>
                    <tr>
                        <td>
                            <lable className="me-3 fw-bold">Name:</lable>
                        </td>
                        <td>
                            <input type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} className="form-control mb-3" ></input>
                            {errors.name && <span id="id1">{errors.name}</span>}
                        </td>
                    </tr>
                   
                    <tr>
                        <td>
                            <lable className="me-3 fw-bold">Email:</lable>
                        </td>
                        <td>
                            <input type="text" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control mb-3" ></input>
                            {errors.email && <span id="id1">{errors.email}</span>}
                        </td>
                    </tr>
                    
                    <tr>
                        <td>
                            <lable className="me-3 fw-bold">Password:</lable>
                        </td>
                        <td>
                            <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control mb-3"  ></input>
                            {errors.password && <span id="id1">{errors.password}</span>}
                        </td>
                    </tr>
                    
                    <tr>
                        <td>
                            <lable className="me-3 fw-bold">Age:</lable>
                        </td>
                        <td>
                            <input type="number" placeholder="Enter Age" value={age} onChange={(e) => setAge(e.target.value)} className="form-control mb-3"  ></input>
                            {errors.age && <span id="id1">{errors.age}</span>}
                        </td>
                    </tr>
                   

                    <tr>
                        <td>
                            <lable className="me-3 fw-bold">Gender:</lable>
                        </td>
                        <td>
                            <select className="from-select w-100 form-control mb-3" name="gender" value={gender} onChange={(e) => setGender(e.target.value)} >
                                <option value="Gender">Select</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                        </td>
                    </tr>
                    
                    <tr>
                        <td>
                            <lable className="me-3 fw-bold">Height:</lable>
                        </td>
                        <td>
                            <input type="number" placeholder="Enter Height" value={height} onChange={(e) => setHeight(e.target.value)} className="form-control mb-3"  ></input>
                            {errors.height && <span id="id1">{errors.height}</span>}
                        </td>
                    </tr>
                    
                    <tr>
                        <td>
                            <lable className="me-3 fw-bold">Weight:</lable>
                        </td>
                        <td>
                            <input type="number" placeholder="Enter Weight" value={weight} onChange={(e) => setWeight(e.target.value)} className="form-control mb-3" ></input>
                            {errors.weight && <span id="id1">{errors.weight}</span>}
                        </td>
                    </tr>
                    
                    <tr>
                        <td>
                            <lable className="me-3 fw-bold">City:</lable>
                        </td>
                        <td>
                            <input type="text" placeholder="Enter city" value={city} onChange={(e) => setCity(e.target.value)} className="form-control mb-3" ></input>
                            {errors.city && <span id="id1">{errors.city}</span>}
                        </td>
                    </tr>
                    

                    <tr>
                        <td>
                            <lable className="me-3 fw-bold">Pincode:</lable>
                        </td>
                        <td>
                            <input type="text" placeholder="Enter pincode" value={pincode} onChange={(e) => setPincode(e.target.value)}  className="form-control mb-3" ></input>
                            {errors.pincode && <span id="id1">{errors.pincode}</span>}
                        </td>
                    </tr>
                    
                    <tr>
                        <td>
                            <input type="submit" value="Register" className="btn btn-primary"></input>
                        </td>
                        <td>
                            <input type="reset" value="Cancel" className="btn btn-primary" ></input>
                        </td>
                    </tr>

                </table>
            </form>
        </div>
    );
}
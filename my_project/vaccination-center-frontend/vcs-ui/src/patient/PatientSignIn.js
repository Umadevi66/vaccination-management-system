
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function PatientSignInSignIn() {

    const patientLoginUrl = "http://localhost:5000/api/patients/login";
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const [errors, setErrors] = useState({
        username: '',
        password: ''
    });

    async function validation(e) {
        e.preventDefault();

        setErrors({
            username: email === '' ? 'Enter username' : '',
            password: password === '' ? 'Enter password' : ''
        });

        if (email === '' || password === '') {
            return;
        }

        try {
            const response = await axios.post(patientLoginUrl, {
                email,
                password
            });

            console.log(response.data);

            if (response.data.success) {

                const patientId = response.data.data._id;

                navigate("/patient/dashboard", {
                    state: { patientId: patientId }
                });

            } else {
                setMessage("Invalid username or password");
            }

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Login failed please try again"
            );
        }
    }

    return (
        <div>
            <br></br>

            <h1>PATIENT LOGIN</h1>

            <br></br>

            <p className="error-message">{message}</p>

            <form onSubmit={validation}>

                <div className="mb-3">
                    <label className="me-3 fw-bold">Username:</label>

                    <input
                        type="text"
                        placeholder="Enter Username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <br></br>

                    {errors.username &&
                        <span id="id1">{errors.username}</span>
                    }
                </div>

                <div className="mb-2">
                    <label className="me-3 fw-bold">Password:</label>

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <br></br>

                    {errors.password &&
                        <span id="id2">{errors.password}</span>
                    }

                    <br></br>
                </div>

                <input
                    type="submit"
                    value="signIn"
                    className="btn btn-primary"
                />

            </form>
        </div>
    );
}

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function AdminSignIn() {
    const adminLoginUrl = "http://localhost:5000/api/admin/login";
    const navigate = useNavigate()
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({
        username: '',
        password: ''
    });
    async function validation(e) {
        e.preventDefault()
        setErrors({
            username: username === '' ? 'Enter your username' : '',
            password: password === '' ? 'Enter your password' : ''

        });
        try {
            const response=await axios.post(adminLoginUrl, { username, password })
            console.log(response)
            if (response.data.success) {
                navigate("/admin/adminDashboard")
            }
            else {
                setMessage("Invalid username or password")
            }
        } catch (error) {
            setMessage(error.response?.data?.message||"Login failed please try again")
        }

    }; 

    return (
        <div> 
            <br></br>
            <h1>ADMIN LOGIN</h1>
            <br></br>
            <p className="error-message">{message}</p>
            <form onSubmit={validation}>
                <div className="mb-3">
                    <lable className="me-3 fw-bold">Username:</lable>
                    <input type="text" placeholder="Enter name" value={username} onChange={(e) => setUsername(e.target.value)}  ></input> <br></br>
                    {errors.username && <span id="id1">{errors.username}</span>}
                </div>

                <div className="mb-2">
                    <lable className="me-3 fw-bold">Password:</lable>
                    <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} ></input> <br></br>
                    {errors.password && <span id="id2">{errors.password}</span>}
                    <br></br>
                </div>

                <input type="submit" value="signIn" className="btn btn-primary" ></input>
            </form>
        </div>
    );
}
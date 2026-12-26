
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home';
import AdminSignIn from './admin/AdminSignIn';
import PatientSignIn from './patient/PatientSignIn';
import PatientSignUp from './patient/PatientSignUp';
import AdminDashboard from './admin/AdminDashboard';
import PatientDashboard from './patient/PatientDashboard';
import VaccinationCenterOnboard from './admin/VaccinationCenterOnboard';
import UpdateVaccinationCentre from './admin/UpdateVaccinationCentre';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/admin/login" element={<AdminSignIn />}></Route>
          <Route path="/admin/adminDashboard" element={<AdminDashboard />}></Route>
          <Route path="/admin/vaccinationonboard" element={<VaccinationCenterOnboard />}></Route>
          <Route path="/patient/login" element={<PatientSignIn />}></Route>
          <Route path="/patient/dashboard" element={<PatientDashboard />}></Route>
          <Route path="/patient/registration" element={<PatientSignUp />}></Route>
          <Route path="/admin/updatevaccinationcenter" element={<UpdateVaccinationCentre />}/>
        </Routes>
      </BrowserRouter>


    </div>
  );
}

export default App;

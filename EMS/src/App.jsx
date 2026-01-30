import React, { useState, useContext, useEffect } from 'react';
import { Authcontext } from './Context/AuthProvider';
import Login from './Components/Auth/Login';
import Employeedhbrd from './Components/DashBoard/Employeedhbrd';
import AdminDshbrd from './Components/DashBoard/AdminDshbrd';

const App = () => {
  const { userdata } = useContext(Authcontext);
  const [user, setUser] = useState(null);
  const [loggedinuserData, setLoggedinuserData] = useState(null);

  // check localStorage
  useEffect(() => {
    const logged = JSON.parse(localStorage.getItem('Loggedinuser'));
    if (logged) {
      setUser(logged.role);
      if (logged.role === 'employee') {
        const emp = userdata.employees.find(e => e.email === logged.email);
        setLoggedinuserData(emp);
      }
    }
  }, [userdata]);

  const handlelogin = (email, password) => {
    // admin login
    const admin = userdata.admin.find(a => a.email === email && a.password === password);
    if (admin) {
      setUser('admin');
      localStorage.setItem('Loggedinuser', JSON.stringify({ role: 'admin', email }));
      return;
    }

    // employee login
    const employee = userdata.employees.find(e => e.email === email && e.password === password);
    if (employee) {
      setUser('employee');
      setLoggedinuserData(employee);
      localStorage.setItem('Loggedinuser', JSON.stringify({ role: 'employee', email }));
      return;
    }

    alert('Invalid credentials');
  };

  const handleLogout = () => {
    setUser(null);
    setLoggedinuserData(null);
    localStorage.removeItem('Loggedinuser');
  };

  return (
    <div>
      {!user && <Login handlelogin={handlelogin} />}
      {user === 'admin' && <AdminDshbrd handleLogout={handleLogout} />}
      {user === 'employee' && <Employeedhbrd data={loggedinuserData} handleLogout={handleLogout} />}
    </div>
  );
};

export default App;

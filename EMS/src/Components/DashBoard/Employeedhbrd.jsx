import React, { useState, useContext, useEffect } from 'react';
import Header from '../other/Header';
import TaskNumber from '../other/TaskNumber';
import TaskList from '../other/TaskList';
import { Authcontext } from '../../Context/AuthProvider';

const Employeedhbrd = ({ data, handleLogout }) => {
  const { userdata, setUserdata } = useContext(Authcontext);
  const [tasks, setTasks] = useState(data?.tasks || []);

  useEffect(() => {
    const updatedEmployee = userdata.employees.find(e => e.id === data.id);
    if (updatedEmployee) setTasks(updatedEmployee.tasks);
  }, [userdata, data.id]);

  const handleUpdateTask = (index, status) => {
    const newTasks = [...tasks];
    if (status === 'completed') {
      newTasks[index] = { ...newTasks[index], completed: true, failed: false, active: false, newTask: false };
    } else if (status === 'failed') {
      newTasks[index] = { ...newTasks[index], failed: true, completed: false, active: false, newTask: false };
    }
    setTasks(newTasks);

    const updatedEmployees = userdata.employees.map(emp => {
      if (emp.id === data.id) return { ...emp, tasks: newTasks };
      return emp;
    });

    setUserdata(prev => ({ ...prev, employees: updatedEmployees }));
    localStorage.setItem('employees', JSON.stringify(updatedEmployees));
  };

  const taskNumbers = {
    newTask: tasks.filter(t => t.newTask).length,
    active: tasks.filter(t => t.active).length,
    completed: tasks.filter(t => t.completed).length,
    failed: tasks.filter(t => t.failed).length,
  };

  return (
    <div className='p-10 bg-[#1c1c1c] min-h-screen text-white'>
      <div className='flex justify-between items-center mb-5'>
        <Header data={data} />
        <button onClick={handleLogout} className='bg-red-500 px-3 py-1 rounded hover:bg-red-600'>Logout</button>
      </div>
      <TaskNumber data={{ taskNumbers }} />
      <TaskList data={tasks} onUpdateTask={handleUpdateTask} />
    </div>
  );
};

export default Employeedhbrd;

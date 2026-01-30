import React, { useContext, useState } from 'react';
import { Authcontext } from '../../Context/AuthProvider';
import TaskList from '../other/TaskList';

const AdminDshbrd = ({ handleLogout }) => {
  const { userdata, setUserdata } = useContext(Authcontext);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('');
  const [assignTo, setAssignTo] = useState(userdata.employees[0]?.name || '');

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!title || !description || !date || !category || !assignTo) {
      alert('Please fill all fields');
      return;
    }

    const employeeIndex = userdata.employees.findIndex(emp => emp.name === assignTo);
    if (employeeIndex === -1) {
      alert('Employee not found');
      return;
    }

    const newTask = {
      title,
      description,
      date,
      category,
      active: true,
      newTask: true,
      completed: false,
      failed: false,
      employeeName: assignTo
    };

    const updatedEmployees = [...userdata.employees];
    updatedEmployees[employeeIndex].tasks.push(newTask);
    setUserdata({ ...userdata, employees: updatedEmployees });

    setTitle('');
    setDescription('');
    setDate('');
    setCategory('');
    setAssignTo(updatedEmployees[0]?.name || '');
  };

  const allTasks = [];
  userdata.employees.forEach(emp => {
    emp.tasks.forEach(task => {
      allTasks.push({ ...task, employeeName: emp.name });
    });
  });

  return (
    <div className='min-h-screen w-full p-10 bg-[#0f172a] text-slate-200'>
      <div className='flex justify-between mb-5'>
        <h1 className='text-2xl font-bold'>Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className='bg-red-500 px-3 py-1 rounded hover:bg-red-600'
        >
          Logout
        </button>
      </div>

      {/* Create Task Form */}
      <form onSubmit={handleCreateTask} className='w-full max-w-4xl bg-[#111827] p-8 rounded-2xl shadow-xl border border-white/10 mb-10'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <div className='flex flex-col gap-3'>
            <input type="text" placeholder="Task Title" value={title} onChange={e => setTitle(e.target.value)} className='px-4 py-2 rounded-lg bg-[#1f2933] border border-white/10 outline-none' />
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className='px-4 py-2 rounded-lg bg-[#1f2933] border border-white/10 outline-none' />
            <select value={assignTo} onChange={e => setAssignTo(e.target.value)} className='px-4 py-2 rounded-lg bg-[#1f2933] border border-white/10 outline-none'>
              {userdata.employees.map(emp => (
                <option key={emp.id} value={emp.name}>{emp.name}</option>
              ))}
            </select>
            <input type="text" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} className='px-4 py-2 rounded-lg bg-[#1f2933] border border-white/10 outline-none' />
          </div>
          <div>
            <textarea placeholder="Description" rows={6} value={description} onChange={e => setDescription(e.target.value)} className='w-full px-4 py-3 rounded-lg bg-[#1f2933] border border-white/10 outline-none resize-none'></textarea>
          </div>
        </div>
        <button type="submit" className='mt-5 w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 transition-all duration-300'>Create Task</button>
      </form>

      {/* All Tasks */}
      <TaskList data={allTasks} showEmployee={true} />
    </div>
  );
};

export default AdminDshbrd;

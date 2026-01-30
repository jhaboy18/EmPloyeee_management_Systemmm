import React from "react";

const TaskNumber = ({ data }) => {
  if (!data || !data.taskNumbers) return null;

  const { newTask, active, completed, failed } = data.taskNumbers;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 px-5">

      <div className="rounded-xl bg-red-400 px-9 py-6">
        <h2 className="text-3xl font-bold">{newTask}</h2>
        <h3 className="text-xl font-medium">New Task</h3>
      </div>

      <div className="rounded-xl bg-blue-400 px-9 py-6">
        <h2 className="text-3xl font-bold">{active}</h2>
        <h3 className="text-xl font-medium">In Progress</h3>
      </div>

      <div className="rounded-xl bg-green-400 px-9 py-6">
        <h2 className="text-3xl font-bold">{completed}</h2>
        <h3 className="text-xl font-medium">Completed</h3>
      </div>

      <div className="rounded-xl bg-yellow-400 px-9 py-6">
        <h2 className="text-3xl font-bold">{failed}</h2>
        <h3 className="text-xl font-medium">On Hold</h3>
      </div>

    </div>
  );
};

export default TaskNumber;

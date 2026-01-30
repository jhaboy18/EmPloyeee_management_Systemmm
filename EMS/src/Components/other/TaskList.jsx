import React from "react";

const TaskList = ({ data, showEmployee }) => {
  if (!data || data.length === 0) {
    return <p className="text-white px-5 mt-5">No tasks available</p>;
  }

  const colors = [
    "bg-red-400",
    "bg-green-400",
    "bg-yellow-400",
    "bg-blue-400",
    "bg-pink-600",
  ];

  return (
    <div className="flex gap-5 mt-10 px-4 w-full overflow-x-auto flex-nowrap scrollbar-hidden">
      {data.map((task, index) => {
        let statusColor = "bg-yellow-400"; // default active/new
        let statusText = "Active";

        if (task.completed) {
          statusColor = "bg-green-400";
          statusText = "Completed";
        } else if (task.failed) {
          statusColor = "bg-red-500";
          statusText = "Failed";
        }

        return (
          <div
            key={index}
            className={`h-full w-[300px] ${colors[index % colors.length]} ${statusColor} rounded-xl flex-shrink-0 flex flex-col justify-start p-5 gap-3`}
          >
            <div className="flex justify-between items-center">
              <h3 className="bg-red-600 text-white px-4 py-1 rounded">
                {task.category}
              </h3>
              <h4 className="text-white text-sm">{task.date}</h4>
            </div>

            <h2 className="mt-5 text-2xl font-semibold">{task.title}</h2>
            <p className="text-sm mt-2">{task.description}</p>

            {showEmployee && (
              <p className="mt-2 text-white/90 text-sm">
                Assigned To: <b>{task.employeeName}</b>
              </p>
            )}

            <p className="mt-1 font-semibold text-white">
              Status: <span className="capitalize">{statusText}</span>
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;

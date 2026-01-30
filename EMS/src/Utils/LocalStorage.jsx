const employees = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "emp1@example.com",
    password: "123",
    taskNumbers: { active: 1, newTask: 1, completed: 1, failed: 1 },
    tasks: [
      { title: "Design Login Page", description: "Create responsive login UI using Tailwind CSS", date: "2026-01-10", category: "Frontend", active: true, newTask: true, completed: false, failed: false },
      { title: "Fix Navbar Bug", description: "Resolve mobile navbar alignment issue", date: "2026-01-08", category: "Bug Fix", active: false, newTask: false, completed: true, failed: false },
      { title: "API Integration", description: "Integrate login API with frontend", date: "2026-01-12", category: "Backend", active: false, newTask: false, completed: false, failed: true }
    ]
  },
  {
    id: 2,
    name: "Amit Verma",
    email: "emp2@example.com",
    password: "123",
    taskNumbers: { active: 2, newTask: 1, completed: 1, failed: 1 },
    tasks: [
      { title: "Create Dashboard UI", description: "Build admin dashboard layout in React", date: "2026-01-09", category: "Frontend", active: true, newTask: true, completed: false, failed: false },
      { title: "Redux Setup", description: "Configure Redux store and slices", date: "2026-01-07", category: "State Management", active: false, newTask: false, completed: true, failed: false }
    ]
  }
];

const admin = [
  { id: 1, email: "admin@example.com", password: "123" }
];

export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees));
  localStorage.setItem('admin', JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem('employees')) || [];
  const admin = JSON.parse(localStorage.getItem('admin')) || [];
  return { employees, admin };
};

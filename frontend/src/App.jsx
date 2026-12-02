
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const fetchEmployees = async () => {
    try {
      const response = await axios.get("/employees");
      setEmployees(response.data);
    } catch (error) {
      setMessage("Unable to load employees");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      if (editingId) {
        await axios.put(`/employees/${editingId}`, { name, role });
        setMessage("Employee updated successfully");
      } else {
        await axios.post("/employees", { name, role });
        setMessage("Employee added successfully");
      }

      setName("");
      setRole("");
      setEditingId(null);
      fetchEmployees();
    } catch (error) {
      setMessage("Unable to save employee");
      console.error(error);
    }
  };

  const handleEdit = (employee) => {
    setName(employee.name);
    setRole(employee.role);
    setEditingId(employee._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await axios.delete(`/employees/${id}`);
      setMessage("Employee deleted successfully");
      fetchEmployees();
    } catch (error) {
      setMessage("Unable to delete employee");
      console.error(error);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Employee Management</h1>
        <p>Manage your employee records</p>
      </header>

      <main className="container">
        <section className="form-card">
          <h2>{editingId ? "Update Employee" : "Add Employee"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Employee Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Employee Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />

            <button type="submit">
              {editingId ? "Update Employee" : "Add Employee"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel"
                onClick={() => {
                  setEditingId(null);
                  setName("");
                  setRole("");
                }}
              >
                Cancel
              </button>
            )}
          </form>

          {message && <p className="message">{message}</p>}
        </section>

        <section className="table-card">
          <h2>Employee List ({employees.length})</h2>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr key={employee._id}>
                  <td>{employee.name}</td>
                  <td>{employee.role}</td>
                  <td>
                    <button
                      className="edit"
                      onClick={() => handleEdit(employee)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() => handleDelete(employee._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {employees.length === 0 && (
                <tr>
                  <td colSpan="3">No employees found</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;

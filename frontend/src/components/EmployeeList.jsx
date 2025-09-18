import { useEffect, useState } from 'react';
import api from '../api/axios';
import EmployeeForm from './EmployeeForm';

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (e) {
      setError(e?.response?.data?.error || 'Failed to load');
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const onCreate = () => { setEditing(null); setShowForm(true); };
  const onEdit = (emp) => { setEditing(emp); setShowForm(true); };
  const onDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    await api.delete(`/employees/${id}`);
    load();
  };

  const onSave = async (form) => {
    try {
      if (editing) await api.put(`/employees/${editing.id}`, form);
      else await api.post('/employees', form);
      setShowForm(false);
      setEditing(null);
      load();
    } catch (e) {
      alert(e?.response?.data?.error || 'Save failed');
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{color:'red'}}>{error}</p>;

  return (
    <div>
      <div className="header">
        <h2>Employees</h2>
        <button onClick={onCreate}>+ Add</button>
      </div>

      {showForm && (
        <EmployeeForm initialData={editing} onCancel={() => {setShowForm(false); setEditing(null);}} onSave={onSave} />
      )}

      <table>
        <thead>
          <tr>
            <th>ID</th><th>First</th><th>Last</th><th>Email</th><th>Phone</th><th>Dept</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.phone}</td>
              <td>{emp.department}</td>
              <td>
                <button onClick={() => onEdit(emp)}>Edit</button>
                <button className="danger" onClick={() => onDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

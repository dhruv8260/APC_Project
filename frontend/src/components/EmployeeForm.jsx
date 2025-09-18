import { useEffect, useState } from 'react';

export default function EmployeeForm({ initialData, onCancel, onSave }) {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', department: ''
  });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={submit} className="card">
      <h3>{initialData ? 'Edit Employee' : 'Add Employee'}</h3>
      <div className="row">
        <input name="firstName" placeholder="First Name" value={form.firstName} onChange={change} required />
        <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={change} required />
      </div>
      <div className="row">
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={change} />
      </div>
      <div className="row">
        <input name="department" placeholder="Department" value={form.department} onChange={change} />
      </div>
      <div className="actions">
        <button type="submit">Save</button>
        <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

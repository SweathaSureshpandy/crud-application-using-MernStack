import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';

const API = "http://localhost:4000";

function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({ 
    name: "", 
    age: "", 
    dept: "", 
    email: "", 
    phone: "", 
    address: "", 
    year: "" 
  });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ 
    name: "", 
    age: "", 
    dept: "", 
    email: "", 
    phone: "", 
    address: "", 
    year: "" 
  });

  // Load users
  async function load() {
    try {
      const res = await axios.get(`${API}/`);
      setPeople(res.data);
    } catch (error) {
      console.error("Failed to load people", error);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // Create user
  async function addPerson(e) {
    e.preventDefault();
    if (!form.name || !form.age || !form.dept || !form.email || !form.phone || !form.address || !form.year) {
      return alert("Enter all details!");
    }

    try {
      const res = await axios.post(`${API}/`, {
        name: form.name,
        age: Number(form.age),
        dept: form.dept,
        email: form.email,
        phone: form.phone,
        address: form.address,
        year: form.year
      });
      setPeople([...people, res.data]);
      setForm({ name: "", age: "", dept: "", email: "", phone: "", address: "", year: "" });
    } catch (error) {
      console.error("Failed to add person", error);
    }
  }

  // Start editing
  function startEdit(p) {
    setEditId(p._id);
    setEditForm({
      name: p.name,
      age: String(p.age),
      dept: p.dept,
      email: p.email,
      phone: p.phone || "",
      address: p.address || "",
      year: p.year || ""
    });
  }

  // Cancel editing
  function cancelEdit() {
    setEditId(null);
  }

  // Save edited user
  async function saveEdit(id) {
    if (!editForm.name || !editForm.age || !editForm.dept || !editForm.email || !editForm.phone || !editForm.address || !editForm.year) {
      return alert("Enter all details!");
    }

    try {
      const res = await axios.put(`${API}/${id}`, {
        name: editForm.name,
        age: Number(editForm.age),
        dept: editForm.dept,
        email: editForm.email,
        phone: editForm.phone,
        address: editForm.address,
        year: editForm.year
      });
      setPeople(people.map(p => (p._id === id ? res.data : p)));
      setEditId(null);
    } catch (error) {
      console.error("Failed to save edit", error);
    }
  }

  // Delete user
  async function remove(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      setPeople(people.filter(p => p._id !== id));
    } catch (error) {
      console.error("Failed to delete user", error);
    }
  }
  
  return (
    <div className='container mt-5'>
      <div className='row justify-content-center'>
        <div className='col-md-6'>
          <h2>BIT - ADD STUDENTS</h2>
          <hr />
          <form onSubmit={addPerson}>
            <input type='text' className='form-control mb-3' placeholder='Enter Name'
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input type='number' className='form-control mb-3' placeholder='Enter Age'
              value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required />
            <input type='text' className='form-control mb-3' placeholder='Enter Dept'
              value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} required />
            <input type='email' className='form-control mb-3' placeholder='Enter Mail ID'
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input type='tel' className='form-control mb-3' placeholder='Enter Mobile Number'
              value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            <input type='text' className='form-control mb-3' placeholder='Enter Address'
              value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
            <input type='text' className='form-control mb-3' placeholder='Enter Year'
              value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} required />
            <button className='btn btn-primary w-100'>Create</button>
          </form>
        </div>
      </div>

      <div className='row mt-5'>
        <div className='col'>
          <h3 className='mb-3'>Students List</h3>
          {people.length === 0 ? (
            <p>No students Found</p>
          ) : (
            <table className='table table-bordered table-striped'>
              <thead className='table-dark'>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Year</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {people.map(p => (
                  <tr key={p._id}>
                    <td>{editId === p._id ? <input type='text' className='form-control' value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}/> : p.name}</td>
                    <td>{editId === p._id ? <input type='number' className='form-control' value={editForm.age} onChange={(e) => setEditForm({ ...editForm, age: e.target.value })}/> : p.age}</td>
                    <td>{editId === p._id ? <input type='text' className='form-control' value={editForm.dept} onChange={(e) => setEditForm({ ...editForm, dept: e.target.value })}/> : p.dept}</td>
                    <td>{editId === p._id ? <input type='email' className='form-control' value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}/> : p.email}</td>
                    <td>{editId === p._id ? <input type='tel' className='form-control' value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}/> : p.phone}</td>
                    <td>{editId === p._id ? <input type='text' className='form-control' value={editForm.address} onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}/> : p.address}</td>
                    <td>{editId === p._id ? <input type='text' className='form-control' value={editForm.year} onChange={(e) => setEditForm({ ...editForm, year: e.target.value })}/> : p.year}</td>
                    <td>
                      {editId === p._id ? (
                        <>
                          <button className='btn btn-success me-2' onClick={() => saveEdit(p._id)}>Save</button>
                          <button className='btn btn-info' onClick={cancelEdit}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <button className='btn btn-warning me-2' onClick={() => startEdit(p)}>Edit</button>
                          <button className='btn btn-danger' onClick={() => remove(p._id)}>Delete</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

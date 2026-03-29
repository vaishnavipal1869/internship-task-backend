'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Task {
  _id: string;
  title: string;
  description: string;
  status: string;
  userId: string;
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [form, setForm] = useState({ title: '', description: '', status: 'pending' });
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    fetchTasks();
  }, [router]);

  const fetchTasks = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch('/api/tasks', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setTasks(data);
    } else {
      setError('Failed to fetch tasks');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const token = localStorage.getItem('token');
    const method = editing ? 'PUT' : 'POST';
    const url = editing ? `/api/tasks/${editing}` : '/api/tasks';
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      setSuccess(editing ? 'Task updated' : 'Task created');
      setForm({ title: '', description: '', status: 'pending' });
      setEditing(null);
      fetchTasks();
    } else {
      setError(data.error);
    }
  };

  const handleEdit = (task: Task) => {
    setForm({ title: task.title, description: task.description, status: task.status });
    setEditing(task._id);
  };

  const handleDelete = async (id: string) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`/api/tasks/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setSuccess('Task deleted');
      fetchTasks();
    } else {
      setError('Failed to delete task');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl mb-4">Tasks</h1>
        {error && <p className="text-red-500">{error}</p>}
        {success && <p className="text-green-500">{success}</p>}
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md mb-6">
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full p-2 mb-2 border"
            required
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full p-2 mb-2 border"
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="w-full p-2 mb-2 border"
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <button type="submit" className="bg-blue-500 text-white p-2">
            {editing ? 'Update Task' : 'Add Task'}
          </button>
          {editing && <button type="button" onClick={() => { setEditing(null); setForm({ title: '', description: '', status: 'pending' }); }} className="bg-gray-500 text-white p-2 ml-2">Cancel</button>}
        </form>
        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task._id} className="bg-white p-4 rounded shadow-md">
              <h2 className="text-xl">{task.title}</h2>
              <p>{task.description}</p>
              <p>Status: {task.status}</p>
              <button onClick={() => handleEdit(task)} className="bg-yellow-500 text-white p-1 mr-2">Edit</button>
              <button onClick={() => handleDelete(task._id)} className="bg-red-500 text-white p-1">Delete</button>
            </div>
          ))}
        </div>
        <a href="/dashboard" className="bg-blue-500 text-white p-2 mt-4 inline-block">Back to Dashboard</a>
      </div>
    </div>
  );
}
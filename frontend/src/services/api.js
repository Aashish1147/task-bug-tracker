const API_BASE = '/api';

export async function fetchTasks(filters = {}) {
  const params = new URLSearchParams();
  if (filters.status) params.append('status', filters.status);
  if (filters.priority) params.append('priority', filters.priority);
  if (filters.assigneeId) params.append('assigneeId', filters.assigneeId);

  const url = `${API_BASE}/tasks${params.toString() ? `?${params}` : ''}`;
  const response = await fetch(url);
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to fetch tasks');
  }
  return response.json();
}

export async function createTask(taskData) {
  const response = await fetch(`${API_BASE}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(taskData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || err.details?.join(', ') || 'Failed to create task');
  }
  return response.json();
}

export async function updateTask(id, taskData) {
  const response = await fetch(`${API_BASE}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(taskData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update task');
  }
  return response.json();
}

export async function updateTaskStatus(id, status) {
  const response = await fetch(`${API_BASE}/tasks/${id}/status?status=${status}`, {
    method: 'PATCH',
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update status');
  }
  return response.json();
}

export async function assignTask(taskId, userId) {
  const url = `${API_BASE}/tasks/${taskId}/assign${userId ? `?userId=${userId}` : ''}`;
  const response = await fetch(url, {
    method: 'PATCH',
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to assign task');
  }
  return response.json();
}

export async function deleteTask(id) {
  const response = await fetch(`${API_BASE}/tasks/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete task');
  }
  return true;
}

export async function fetchUsers() {
  const response = await fetch(`${API_BASE}/users`);
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  return response.json();
}

export async function createUser(userData) {
  const response = await fetch(`${API_BASE}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || err.details?.join(', ') || 'Failed to create user');
  }
  return response.json();
}

const API_URL = '/api';

const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const loadingState = document.getElementById('loadingState');
const modalOverlay = document.getElementById('modalOverlay');
const taskForm = document.getElementById('taskForm');
const modalTitle = document.getElementById('modalTitle');
const taskIdInput = document.getElementById('taskId');
const taskTitleInput = document.getElementById('taskTitle');
const taskDescriptionInput = document.getElementById('taskDescription');
const taskStatusInput = document.getElementById('taskStatus');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelBtn = document.getElementById('cancelBtn');
const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const filterBtns = document.querySelectorAll('.filter-btn');

let tasks = [];
let currentFilter = 'all';

function getAuthToken() {
    return localStorage.getItem('token');
}

function getAuthHeaders() {
    const token = getAuthToken();
    const headers = { 'Content-Type': 'application/json' };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
}

function isLoggedIn() {
    return !!getAuthToken();
}

function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.reload();
}

document.addEventListener('DOMContentLoaded', () => {
    updateUserUI();
    fetchTasks();
    setupEventListeners();
});

function updateUserUI() {
    const user = getCurrentUser();
    const headerStats = document.querySelector('.header-stats');
    
    if (user && headerStats) {
        const userInfoHtml = `
            <div class="stat-item user-info">
                <span class="stat-label">Welcome</span>
                <span class="stat-value" style="font-size: 1rem;">${user.name.split(' ')[0]}</span>
            </div>
            <button class="logout-btn" onclick="logout()" title="Logout">
                🚪
            </button>
        `;
        headerStats.insertAdjacentHTML('beforeend', userInfoHtml);
    } else if (headerStats) {
        headerStats.insertAdjacentHTML('beforeend', `
            <a href="/auth.html" class="login-link">Login</a>
        `);
    }
}

window.logout = logout;

function setupEventListeners() {
    openModalBtn.addEventListener('click', () => openModal());
    closeModalBtn.addEventListener('click', () => closeModal());
    cancelBtn.addEventListener('click', () => closeModal());
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    taskForm.addEventListener('submit', handleFormSubmit);

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            setActiveFilter(filter);
            filterTasks(filter);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'n' && e.ctrlKey) {
            e.preventDefault();
            openModal();
        }
    });
}

async function fetchTasks() {
    showLoading(true);
    try {
        const response = await fetch(`${API_URL}/tasks`, {
            headers: getAuthHeaders()
        });
        const result = await response.json();
        
        if (result.success) {
            tasks = result.data;
            renderTasks();
            updateStats();
        } else {
            showToast('Failed to load tasks', 'error');
        }
    } catch (error) {
        console.error('Error fetching tasks:', error);
        showToast('Error connecting to server', 'error');
    } finally {
        showLoading(false);
    }
}

function renderTasks() {
    const filteredTasks = currentFilter === 'all' 
        ? tasks 
        : tasks.filter(task => task.status === currentFilter);

    if (filteredTasks.length === 0) {
        taskList.innerHTML = '';
        emptyState.classList.add('visible');
        return;
    }

    emptyState.classList.remove('visible');
    
    taskList.innerHTML = filteredTasks.map(task => `
        <div class="task-card" data-id="${task._id}">
            <div class="task-header">
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                <span class="task-status ${task.status}">
                    ${getStatusIcon(task.status)} ${formatStatus(task.status)}
                </span>
            </div>
            ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
            <div class="task-footer">
                <span class="task-date">${formatDate(task.createdAt)}</span>
                <div class="task-actions">
                    <button class="action-btn edit" onclick="editTask('${task._id}')" title="Edit Task">
                        ✏️
                    </button>
                    <button class="action-btn delete" onclick="deleteTask('${task._id}')" title="Delete Task">
                        🗑️
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

async function createTask(taskData) {
    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(taskData)
        });

        const result = await response.json();

        if (result.success) {
            tasks.unshift(result.data);
            renderTasks();
            updateStats();
            showToast('Task created successfully!', 'success');
            return true;
        } else {
            showToast(result.message || 'Failed to create task', 'error');
            return false;
        }
    } catch (error) {
        console.error('Error creating task:', error);
        showToast('Error creating task', 'error');
        return false;
    }
}

async function updateTask(id, taskData) {
    try {
        const response = await fetch(`${API_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(taskData)
        });

        const result = await response.json();

        if (result.success) {
            const index = tasks.findIndex(t => t._id === id);
            if (index !== -1) {
                tasks[index] = result.data;
            }
            renderTasks();
            updateStats();
            showToast('Task updated successfully!', 'success');
            return true;
        } else {
            showToast(result.message || 'Failed to update task', 'error');
            return false;
        }
    } catch (error) {
        console.error('Error updating task:', error);
        showToast('Error updating task', 'error');
        return false;
    }
}

async function deleteTask(id) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/tasks/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });

        const result = await response.json();

        if (result.success) {
            tasks = tasks.filter(t => t._id !== id);
            renderTasks();
            updateStats();
            showToast('Task deleted successfully!', 'success');
        } else {
            showToast(result.message || 'Failed to delete task', 'error');
        }
    } catch (error) {
        console.error('Error deleting task:', error);
        showToast('Error deleting task', 'error');
    }
}

function editTask(id) {
    const task = tasks.find(t => t._id === id);
    if (!task) return;

    taskIdInput.value = task._id;
    taskTitleInput.value = task.title;
    taskDescriptionInput.value = task.description || '';
    taskStatusInput.value = task.status;
    modalTitle.textContent = 'Edit Task';
    
    openModal();
}

async function handleFormSubmit(e) {
    e.preventDefault();

    const taskData = {
        title: taskTitleInput.value.trim(),
        description: taskDescriptionInput.value.trim(),
        status: taskStatusInput.value
    };

    if (!taskData.title) {
        showToast('Please enter a task title', 'error');
        return;
    }

    const taskId = taskIdInput.value;
    let success;

    if (taskId) {
        success = await updateTask(taskId, taskData);
    } else {
        success = await createTask(taskData);
    }

    if (success) {
        closeModal();
    }
}

function filterTasks(filter) {
    currentFilter = filter;
    renderTasks();
}

function setActiveFilter(filter) {
    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
    });
}

function openModal() {
    modalOverlay.classList.add('visible');
    taskTitleInput.focus();
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalOverlay.classList.remove('visible');
    resetForm();
    document.body.style.overflow = '';
}

function resetForm() {
    taskForm.reset();
    taskIdInput.value = '';
    modalTitle.textContent = 'Add New Task';
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    
    totalTasksEl.textContent = total;
    completedTasksEl.textContent = completed;
}

function showLoading(show) {
    loadingState.classList.toggle('visible', show);
    if (show) {
        taskList.style.display = 'none';
        emptyState.classList.remove('visible');
    } else {
        taskList.style.display = '';
    }
}

function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    toast.className = 'toast';
    toast.classList.add('visible', type);

    setTimeout(() => {
        toast.classList.remove('visible');
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatStatus(status) {
    return status
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function getStatusIcon(status) {
    const icons = {
        'pending': '⏳',
        'in-progress': '🔄',
        'completed': '✅'
    };
    return icons[status] || '📋';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
        return 'Today';
    } else if (diffDays === 1) {
        return 'Yesterday';
    } else if (diffDays < 7) {
        return `${diffDays} days ago`;
    } else {
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
        });
    }
}

window.editTask = editTask;
window.deleteTask = deleteTask;

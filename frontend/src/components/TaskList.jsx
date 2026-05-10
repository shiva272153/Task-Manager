import { useState, useEffect } from 'react';
import { tasksAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import {
  HiOutlinePlus,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineX,
  HiOutlineFilter,
} from 'react-icons/hi';

const TaskList = () => {
  const { isAdmin } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ status: '', priority: '' });
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
  });

  useEffect(() => {
    fetchTasks();
  }, [filters, pagination.page]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = {
        page: pagination.page,
        limit: 10,
        ...(filters.status && { status: filters.status }),
        ...(filters.priority && { priority: filters.priority }),
      };
      const res = await tasksAPI.getAll(params);
      setTasks(res.data.data.tasks);
      setPagination((prev) => ({
        ...prev,
        pages: res.data.pages,
        total: res.data.total,
      }));
    } catch (error) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setFormData({
      title: '',
      description: '',
      status: 'pending',
      priority: 'medium',
    });
    setShowModal(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await tasksAPI.update(editingTask._id, formData);
        toast.success('Task updated successfully');
      } else {
        await tasksAPI.create(formData);
        toast.success('Task created successfully');
      }
      setShowModal(false);
      fetchTasks();
    } catch (error) {
      const msg = error.response?.data?.message || 'Operation failed';
      toast.error(msg);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await tasksAPI.delete(id);
      toast.success('Task deleted successfully');
      fetchTasks();
    } catch (error) {
      const msg = error.response?.data?.message || 'Delete failed';
      toast.error(msg);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'status-completed';
      case 'in-progress': return 'status-progress';
      default: return 'status-pending';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      default: return 'priority-low';
    }
  };

  return (
    <div className="tasks-page" id="tasks-page">
      {/* Header */}
      <div className="tasks-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">{pagination.total} total tasks</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={openCreateModal}
          id="btn-create-task"
        >
          <HiOutlinePlus size={18} />
          New Task
        </button>
      </div>

      {/* Filters */}
      <div className="filters-bar" id="task-filters">
        <div className="filter-group">
          <HiOutlineFilter size={18} />
          <select
            className="filter-select"
            value={filters.status}
            onChange={(e) => {
              setFilters({ ...filters, status: e.target.value });
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            id="filter-status"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <select
            className="filter-select"
            value={filters.priority}
            onChange={(e) => {
              setFilters({ ...filters, priority: e.target.value });
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            id="filter-priority"
          >
            <option value="">All Priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {/* Task List */}
      {loading ? (
        <div className="loading-screen">
          <div className="spinner"></div>
          <p>Loading tasks...</p>
        </div>
      ) : tasks.length === 0 ? (
        <div className="empty-state">
          <p>No tasks found. Create your first task!</p>
          <button className="btn btn-primary" onClick={openCreateModal}>
            <HiOutlinePlus size={18} /> Create Task
          </button>
        </div>
      ) : (
        <>
          <div className="task-cards" id="task-list">
            {tasks.map((task) => (
              <div className="task-card" key={task._id} id={`task-${task._id}`}>
                <div className="task-card-header">
                  <h3 className="task-card-title">{task.title}</h3>
                  <div className="task-card-actions">
                    <button
                      className="btn-icon btn-edit"
                      onClick={() => openEditModal(task)}
                      title="Edit task"
                      id={`btn-edit-${task._id}`}
                    >
                      <HiOutlinePencil size={16} />
                    </button>
                    <button
                      className="btn-icon btn-delete"
                      onClick={() => handleDelete(task._id)}
                      title="Delete task"
                      id={`btn-delete-${task._id}`}
                    >
                      <HiOutlineTrash size={16} />
                    </button>
                  </div>
                </div>

                {task.description && (
                  <p className="task-card-desc">{task.description}</p>
                )}

                <div className="task-card-footer">
                  <span className={`badge ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                  <span className={`badge ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  {isAdmin && task.assignedTo && (
                    <span className="task-assignee">
                      👤 {task.assignedTo.name}
                    </span>
                  )}
                  <span className="task-date">
                    {new Date(task.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="pagination" id="pagination">
              <button
                className="btn btn-sm"
                disabled={pagination.page === 1}
                onClick={() =>
                  setPagination((prev) => ({ ...prev, page: prev.page - 1 }))
                }
              >
                Previous
              </button>
              <span className="page-info">
                Page {pagination.page} of {pagination.pages}
              </span>
              <button
                className="btn btn-sm"
                disabled={pagination.page === pagination.pages}
                onClick={() =>
                  setPagination((prev) => ({ ...prev, page: prev.page + 1 }))
                }
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} id="task-modal">
            <div className="modal-header">
              <h2>{editingTask ? 'Edit Task' : 'Create New Task'}</h2>
              <button
                className="btn-icon"
                onClick={() => setShowModal(false)}
                id="btn-close-modal"
              >
                <HiOutlineX size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} id="task-form">
              <div className="form-group">
                <label htmlFor="task-title" className="form-label">
                  Title *
                </label>
                <input
                  type="text"
                  id="task-title"
                  className="form-input"
                  placeholder="Enter task title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                  minLength={2}
                  maxLength={100}
                />
              </div>

              <div className="form-group">
                <label htmlFor="task-description" className="form-label">
                  Description
                </label>
                <textarea
                  id="task-description"
                  className="form-input form-textarea"
                  placeholder="Enter task description (optional)"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  maxLength={500}
                  rows={3}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="task-status" className="form-label">
                    Status
                  </label>
                  <select
                    id="task-status"
                    className="form-input form-select"
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="task-priority" className="form-label">
                    Priority
                  </label>
                  <select
                    id="task-priority"
                    className="form-input form-select"
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({ ...formData, priority: e.target.value })
                    }
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  id="btn-save-task"
                >
                  {editingTask ? 'Update Task' : 'Create Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;

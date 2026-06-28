import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import api from "@/lib/api";
import { TaskCard } from "@/components/TaskCard";
import { TaskForm } from "@/components/TaskForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    
    let isMounted = true;
    const fetchTasks = async () => {
      try {
        const res = await api.get("/task");
        if (isMounted) setTasks(res.data);
      } catch (error) {
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          if (isMounted) navigate("/login");
        }
        console.error("Failed to fetch tasks", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchTasks();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  

  const handleCreateTask = async (data) => {
    try {
      const res = await api.post("/task", data);
      setTasks([res.data, ...tasks]);
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Failed to create task", error);
      alert("Failed to create task");
    }
  };

  const handleUpdateTask = async (data) => {
    try {
      const res = await api.put(`/task/${editingTask._id}`, data);
      setTasks(tasks.map((t) => (t._id === editingTask._id ? res.data : t)));
      setIsDialogOpen(false);
      setEditingTask(null);
    } catch (error) {
      console.error("Failed to update task", error);
      alert("Failed to update task");
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await api.delete(`/task/${taskId}`);
      setTasks(tasks.filter((t) => t._id !== taskId));
    } catch (error) {
      console.error("Failed to delete task", error);
      alert("Failed to delete task");
    }
  };

  const openEditDialog = (task) => {
    setEditingTask(task);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingTask(null);
  };

  const getSortedTasks = () => {
    const tasksCopy = [...tasks];
    switch (sortBy) {
      case "newest":
        return tasksCopy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      case "oldest":
        return tasksCopy.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      case "priority": {
        const priorityWeight = { High: 3, Medium: 2, Low: 1 };
        return tasksCopy.sort((a, b) => (priorityWeight[b.priority] || 0) - (priorityWeight[a.priority] || 0));
      }
      case "status": {
        const statusWeight = { Pending: 1, Process: 2, Completed: 3 };
        return tasksCopy.sort((a, b) => (statusWeight[a.status] || 0) - (statusWeight[b.status] || 0));
      }
      default:
        return tasksCopy;
    }
  };

  const sortedTasks = getSortedTasks();

  if (loading) {
    return <div className="flex justify-center py-12">Loading tasks...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Your Tasks</h1>
        <div className="flex gap-4 items-center">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-45">
              <SelectValue placeholder="Sort by..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="priority">Priority (High to Low)</SelectItem>
              <SelectItem value="status">Status (Pending to Completed)</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => { setEditingTask(null); setIsDialogOpen(true); }}>
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-12 bg-muted/30 rounded-lg border border-dashed">
          <p className="text-muted-foreground mb-4">You don't have any tasks yet.</p>
          <Button onClick={() => { setEditingTask(null); setIsDialogOpen(true); }} variant="outline">
            Create your first task
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedTasks.map((task) => (
            <TaskCard 
              key={task._id} 
              task={task} 
              onEdit={openEditDialog} 
              onDelete={handleDeleteTask} 
            />
          ))}
        </div>
      )}

      <Dialog 
        open={isDialogOpen} 
        onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) setEditingTask(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingTask ? "Edit Task" : "Create New Task"}</DialogTitle>
          </DialogHeader>
          <TaskForm
            initialData={editingTask}
            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
            onCancel={closeDialog}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

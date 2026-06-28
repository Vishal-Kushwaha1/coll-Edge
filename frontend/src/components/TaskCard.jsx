import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2, Clock, AlertCircle, CheckCircle2 } from "lucide-react";

export function TaskCard({ task, onEdit, onDelete }) {
  const statusColors = {
    Pending: "text-yellow-600 bg-yellow-100",
    Process: "text-blue-600 bg-blue-100",
    Completed: "text-green-600 bg-green-100",
  };

  const priorityColors = {
    Low: "text-gray-600",
    Medium: "text-orange-600",
    High: "text-red-600",
  };

  const StatusIcon = {
    Pending: Clock,
    Process: AlertCircle,
    Completed: CheckCircle2,
  }[task.status];

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{task.title}</CardTitle>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium flex items-center gap-1 ${statusColors[task.status]}`}>
            <StatusIcon className="w-3.5 h-3.5" />
            {task.status}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
          {task.description || "No description provided."}
        </p>
        <div className="flex items-center text-sm">
          <span className="font-medium mr-2">Priority:</span>
          <span className={`font-semibold ${priorityColors[task.priority]}`}>{task.priority}</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2 pt-0">
        <Button variant="outline" size="sm" onClick={() => onEdit(task)} className="h-8">
          <Edit2 className="w-4 h-4 mr-1" /> Edit
        </Button>
        <Button variant="destructive" size="sm" onClick={() => onDelete(task._id)} className="h-8">
          <Trash2 className="w-4 h-4 mr-1" /> Delete
        </Button>
      </CardFooter>
    </Card>
  );
}

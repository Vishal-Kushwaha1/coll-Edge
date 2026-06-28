import { Link, useNavigate } from "react-router-dom";
import { LogOut, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "./mode-toggle";

export function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <CheckSquare className="w-6 h-6" />
          TaskTracker
        </Link>
        <div className="flex items-center gap-4">
          <ModeToggle />
          {token && (
            <Button variant="ghost" onClick={handleLogout} className="text-muted-foreground flex items-center gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}

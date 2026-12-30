import { CheckSquare, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(sessionStorage.getItem("user"));

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-violet-600 p-2 rounded-xl">
            <CheckSquare size={23} className="text-white" />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            TaskFlow
          </h1>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-5">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-semibold">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>

            <span className="hidden sm:block text-sm font-medium text-slate-700">
              {user?.name}
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-red-500 transition cursor-pointer"
          >
            <LogOut size={19} />
            <span className="hidden sm:block">Logout</span>
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
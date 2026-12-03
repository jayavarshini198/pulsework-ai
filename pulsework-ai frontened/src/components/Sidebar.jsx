
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "./Logo";

function Sidebar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("pulseworkSession");
    navigate("/");
  }

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-[#E9E8DF] text-[#81734F]"
        : "text-[#77786F] hover:bg-[#E9E8DF] hover:text-[#34372D]"
    }`;

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-[#DDDCD2] bg-white p-6">

      {/* Brand */}
      <div className="mb-14">
        <NavLink to="/dashboard">
          <Logo />
        </NavLink>
      </div>

      {/* Navigation Heading */}
      <p className="mb-5 px-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#81734F]">
        Workspace
      </p>

      {/* Navigation Links */}
      <div className="flex flex-col gap-2">

        <NavLink to="/dashboard" className={linkStyle}>
          <span className="w-5 text-center text-base">▦</span>
          Dashboard
        </NavLink>

        <NavLink to="/create-task" className={linkStyle}>
          <span className="w-5 text-center text-lg">＋</span>
          Create Task
        </NavLink>

      </div>

      {/* Logout */}
      <div className="mt-auto border-t border-[#E5E4DA] pt-5">

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-[#77786F] transition hover:bg-[#F3F2EC] hover:text-[#34372D]"
        >
          <span className="w-5 text-center text-base">↪</span>
          Logout
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;

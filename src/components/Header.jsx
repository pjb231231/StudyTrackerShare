import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const loginUser = JSON.parse(localStorage.getItem("loginUser"));

  function handleLogout() {
    localStorage.removeItem("loginUser");
    navigate("/login");
  }

  return (
    <header className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">
        Study Tracker
      </Link>

      {loginUser && (
        <div className="flex items-center gap-4">
          <Link to="/goals">Goals</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </header>
  );
}

export default Header;
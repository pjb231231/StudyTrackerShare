import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useEffect} from "react";

function GoalDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [goal, setGoal] = useState(null);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const goals = JSON.parse(localStorage.getItem("goals")) || [];
    const found = goals.find((g) => g.id === Number(id));
    if (!found) navigate("/goals");
    else {
      setGoal(found);
      setCurrent(found.currentAmount);
    }
  }, [id, navigate]);

  function handleUpdate() {
    const goals = JSON.parse(localStorage.getItem("goals")) || [];
    const updated = goals.map((g) =>
      g.id === goal.id ? { ...g, currentAmount: Number(current) } : g
    );
    localStorage.setItem("goals", JSON.stringify(updated));
    navigate("/goals");
  }

  if (!goal) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <div className="bg-white p-8 rounded shadow w-96 text-center">
        <h2 className="text-2xl font-bold mb-4">{goal.title}</h2>

        <input
          className="border p-2 w-full mb-4"
          type="number"
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
        />

        <button
          className="w-full bg-blue-600 text-white py-2 rounded"
          onClick={handleUpdate}
        >
          수정
        </button>
      </div>
    </div>
  );
}

export default GoalDetailPage;
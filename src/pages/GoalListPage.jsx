import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProgressChart from "../components/ProgressChart";

function GoalListPage() {
  const [goals, setGoals] = useState([]);
  const [title, setTitle] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [currentAmount, setCurrentAmount] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("goals")) || [];
    setGoals(saved);
  }, []);

  function handleAddGoal() {
    if (!title || !totalAmount) return;

    const newGoal = {
      id: Date.now(),
      title,
      totalAmount: Number(totalAmount),
      currentAmount: Number(currentAmount) || 0,
    };

    const updated = [...goals, newGoal];
    setGoals(updated);
    localStorage.setItem("goals", JSON.stringify(updated));

    setTitle("");
    setTotalAmount("");
    setCurrentAmount("");
  }

  function handleDeleteGoal(id) {
    const filtered = goals.filter((g) => g.id !== id);
    setGoals(filtered);
    localStorage.setItem("goals", JSON.stringify(filtered));
  }

  return (
    <div className="min-h-screen bg-blue-50 p-8">
      <h2 className="text-2xl font-bold mb-4">Goals</h2>

      <input
        className="border p-2 mr-2"
        placeholder="목표"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="border p-2 mr-2"
        type="number"
        placeholder="전체"
        value={totalAmount}
        onChange={(e) => setTotalAmount(e.target.value)}
      />

      <input
        className="border p-2 mr-2"
        type="number"
        placeholder="현재"
        value={currentAmount}
        onChange={(e) => setCurrentAmount(e.target.value)}
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={handleAddGoal}
      >
        추가
      </button>

      <ul className="mt-6">
        {goals.map((g) => (
          <li
            key={g.id}
            className="flex justify-between items-center mb-2 bg-white p-3 rounded shadow"
          >
            <span
              className="underline cursor-pointer"
              onClick={() => navigate(`/goals/${g.id}`)}
            >
              {g.title}
            </span>

            <button
              className="text-red-500 text-sm hover:underline"
              onClick={() => handleDeleteGoal(g.id)}
            >
              삭제
            </button>
          </li>
        ))}
      </ul>

      <ProgressChart goals={goals} />
    </div>
  );
}

export default GoalListPage;
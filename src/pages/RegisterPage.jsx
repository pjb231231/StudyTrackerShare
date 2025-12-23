import { useState } from "react";
import {useNavigate} from "react-router-dom";


function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleRegister() {
    if (!email || !password) {
      alert("이메일과 비밀번호를 입력하세요");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find((u) => u.email === email);
    if (exists) {
      alert("이미 가입된 이메일입니다");
      return;
    }

    const newUser = { email, password };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    navigate("/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white p-10 rounded-xl shadow w-96 text-center">
        <h1 className="text-3xl font-bold mb-6">Register</h1>

        <input
          className="border w-full p-2 mb-4"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border w-full p-2 mb-6"
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-green-600 text-white py-2 rounded"
          onClick={handleRegister}
        >
          회원가입
        </button>
      </div>
    </div>
  );
}

export default RegisterPage;
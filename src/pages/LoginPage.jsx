import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin() {
    if (!email || !password) {
      alert("이메일과 비밀번호를 입력하세요");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      alert("이메일 또는 비밀번호가 틀렸습니다");
      return;
    }

    localStorage.setItem("loginUser", JSON.stringify(user));
    navigate("/goals");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-10 text-center">
        <div className="text-6xl mb-4">📘</div>
        
        <h1 className="text-3xl font-bold text-blue-700 mb-2">
          Study Tracker
        </h1>
        <p className="text-gray-500 mb-8">
          목표를 기록하고 성장을 확인하세요
        </p>

        <input
          className="border border-gray-300 w-full p-3 mb-4 rounded"
          type="email"
          placeholder="이메일"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border border-gray-300 w-full p-3 mb-6 rounded"
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          onClick={handleLogin}
        >
          로그인
        </button>

        <div className="mt-6 text-sm">
          아직 계정이 없나요?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-medium hover:underline"
          >
            회원가입
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
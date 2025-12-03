import { useState } from "react";
import { loginUser } from "../../utility";
import { Link, useNavigate } from "react-router-dom";
function LoginForm() {
  const [token, setToken] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  async function submitForm(event) {
    event.preventDefault();
    const JWT = await loginUser(username, password);
    setToken(JWT);
    localStorage.setItem("jwtToken", JWT);
    navigate("/");
  }
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-amber-200 p-10 rounded-2xl shadow-lg w-96">
        <form onSubmit={submitForm} className="space-y-6">
          <div>
            <label htmlFor="name" className="text-2xl block mb-2">
              Username:
            </label>
            <input
              type="text"
              id="name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-white rounded w-full p-2 text-lg"
            />
          </div>

          <div>
            <label htmlFor="password" className="text-2xl block mb-2">
              Password:
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white rounded w-full p-2 text-lg"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="text-xl bg-white rounded p-3 flex-1 hover:bg-gray-200"
            >
              Login
            </button>

            <Link to="/create_account" className="flex-1">
              <button
                type="button"
                className="text-xl bg-white rounded p-3 w-full hover:bg-gray-200"
              >
                Create New Account?
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;

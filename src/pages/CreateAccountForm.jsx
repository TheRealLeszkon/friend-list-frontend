import { useState } from "react";

function CreateAccountForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [username, setUsername] = useState("");

  const submitForm = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    console.log({ username, password });
  };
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

          <div>
            <label htmlFor="confirmPassword" className="text-2xl block mb-2">
              Confirm Password:
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="bg-white rounded w-full p-2 text-lg"
            />
          </div>
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="text-xl bg-white rounded p-3 flex-1 hover:bg-gray-200"
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateAccountForm;

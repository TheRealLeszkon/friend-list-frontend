import { Link } from "react-router-dom";
function Profile() {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100 gap-2">
      <h1 className="text-2xl">Login to see your profile!</h1>
      <Link to={"/login"}>
        <h1 className="text-2xl bg-gray-300 p-3 rounded">Login</h1>
      </Link>
    </div>
  );
}

export default Profile;

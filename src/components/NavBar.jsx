import { Link } from "react-router-dom";
function NavBar() {
  return (
    <div className="top sticky flex h-14 w-screen gap-2 bg-gray-800 p-3 pl-5">
      <Link to={"/"}>
        <h1 className="rounded bg-gray-700 p-1 text-amber-200">Home</h1>
      </Link>
      <Link to={"/profile"}>
        <h1 className="rounded bg-gray-700 p-1 text-amber-200">Profile</h1>
      </Link>
      <Link to={"/login"}>
        <h1 className="rounded bg-gray-700 p-1 text-amber-200">Login</h1>
      </Link>
    </div>
  );
}

export default NavBar;

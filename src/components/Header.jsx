import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <div className="bg-white sticky z-10 top-0">
      <nav className="px-6 py-4 flex justify-between">
        <Link to="/">
          <p className="text-blue-600 text-xl font-bold cursor-pointer">📒 RAG Notes</p>
        </Link>
        <ul className="text-gray-700 flex items-center gap-4">
          <li className="hover:text-blue-600 cursor-pointer"><Link to ="login">Login</Link></li>
          <li className="hover:text-blue-600 cursor-pointer"><Link to ="signup">Signup</Link></li>
        </ul>
        {/* <ul className="text-gray-700 flex items-center gap-4">
          <li>test@test.com</li>
          <li className="hover:text-blue-600 cursor-pointer"><Link to ="dashboard">Dashboard</Link></li>
          <li className="hover:text-blue-600 cursor-pointer"><Link to ="profile">Profile</Link></li>
          <li className="text-red-500 hover:text-red-700 cursor-pointer"><Link to ="login">Logout</Link></li>
        </ul> */}

      </nav>
    </div>
  );
};

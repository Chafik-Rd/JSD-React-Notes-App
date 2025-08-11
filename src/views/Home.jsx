import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <div className="min-h-[calc(100vh-60px)] bg-gray-100 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4 text-blue-600 text-center">
        Hassle-free note taking, publish and <br/>share your notes with AI
        summarizer.
      </h1>
      <p className="text-gray-600">
        Please <Link to="login" className="text-blue-500 hover:underline">Login</Link> to continue.
      </p>
    </div>
  );
};

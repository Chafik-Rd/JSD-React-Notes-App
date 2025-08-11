import { Link } from "react-router-dom";
import { Card } from "../components/Card";
import { Input } from "../components/Input";

export const Login = () => {
  return (
    <div className="min-h-[calc(100vh-60px)] bg-gray-100 flex flex-col items-center justify-center">
      <Card>
        <h2 className="font-bold text-center text-2xl mb-6">
          Login to Your Account
        </h2>
        <form className="flex flex-col gap-4">
          <label>
            <p>Email Address</p>
            <Input />
          </label>
          <label>
            <p>Password</p>
            <Input />
          </label>
          <buton
            type="submit"
            className="py-2 bg-blue-600 hover:bg-blue-700 text-white text-center font-semibold rounded-md"
          >
            Login
          </buton>
        </form>
        <p className="text-gray-600 text-center">
          Don't have an account?
          <Link className="text-blue-500 hover:underline"> Sign up</Link>
        </p>
      </Card>
    </div>
  );
};

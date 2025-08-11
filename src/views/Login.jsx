import { Link } from "react-router-dom";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { Button } from "../components/Button";

export const Login = () => {
  return (
    <div className="min-h-[calc(100vh-60px)] bg-gray-100 flex flex-col items-center justify-center">
      <Card className="max-w-96">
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
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700">Login</Button>
        </form>
        <p className="text-gray-600 text-center">
          Don't have an account?
          <Link className="text-blue-500 hover:underline"> Sign up</Link>
        </p>
      </Card>
    </div>
  );
};

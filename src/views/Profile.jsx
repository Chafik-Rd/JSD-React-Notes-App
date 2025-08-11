import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";

export const Profile = () => {
  return (
    <div className="min-h-[calc(100vh-60px)] bg-gray-100 py-8 px-4">
      <div className="max-w-248 w-full mx-auto flex flex-col gap-6 ">
        <h1 className="text-3xl font-bold">gg's Public Profile</h1>
        <p className="text-gray-600">Email: test@test.com</p>
        <Card>
          <form className="flex flex-col gap-5">
            <label>
              <p className="text-xl font-bold">Ask a Question About Notes</p>
              <Input placeholder="Ask a question about the notes..." />
            </label>
            <Button className="bg-blue-600 hover:bg-blue-700 w-fit">Ask</Button>
          </form>
        </Card>
        <h2 className="text-2xl font-bold">Public Notes</h2>
        <p className="text-gray-600">No public notes available.</p>
      </div>
    </div>
  );
};

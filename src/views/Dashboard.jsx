import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { X } from 'lucide-react';

export const Dashboard = () => {
  return (
    <div className="min-h-[calc(100vh-60px)] bg-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Welcome, gg 👋</h1>
        <form className="flex flex-col gap-2 mb-6">
          <label>
            <Input />
          </label>
          <Button className="bg-blue-600 hover:bg-blue-700 w-fit">
            Search
          </Button>
        </form>
        <Button className="bg-green-600 hover:bg-green-700">Create Note</Button>
        <p className="text-gray-600 mt-6">
          You have no notes yet. Start writing!
        </p>
      </div>
      <div className="z-20 bg-black/90 fixed top-0 h-screen w-full flex items-center justify-center">
        <Card className="max-w-114">
            <X strokeWidth={3} className="ml-auto mb-3 cursor-pointer"/>
          <h2 className="font-bold text-center text-2xl mb-6">
            Create a New Note
          </h2>
          <form className="flex flex-col gap-4">
            <label>
              <p>Title</p>
              <Input />
            </label>
            <label>
              <p>Content</p>
              <textarea className="border px-3 py-2 rounded-md min-h-37 w-full"></textarea>
            </label>
            <label>
              <p>Tags</p>
              <Input placeholder="Enter tags separated by commas" />
            </label>

            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <p>Pin this note</p>
            </label>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Create Note
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export const Header = () => {
  return (
    <div className="bg-white sticky z-10 top-0">
        <nav className="px-6 py-4 flex justify-between">
            <p className="text-blue-600 text-xl font-bold">📒 RAG Notes</p>
            <ul className="text-gray-700 flex items-center gap-4">
                <li className="hover:text-blue-600">Login</li>
                <li className="hover:text-blue-600">Signup</li>
            </ul>
        </nav>
    </div>
  )
}

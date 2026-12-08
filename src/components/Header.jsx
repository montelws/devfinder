function Header() {
  return (
    <header className="border-b border-gray-800 bg-[#161b22]">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">
          Dev<span className="text-blue-500">Finder</span>
        </h1>

        <span className="text-sm text-gray-400">
          GitHub Developer Search
        </span>
      </div>
    </header>
  )
}

export default Header

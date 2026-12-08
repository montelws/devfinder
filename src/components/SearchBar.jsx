function SearchBar({ username, setUsername, onSearch, loading }) {
  return (
    <form
      onSubmit={onSearch}
      className="w-full max-w-2xl mx-auto mt-10"
    >
      <div className="flex gap-3 bg-[#161b22] border border-gray-700 rounded-xl p-2 shadow-lg">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Digite o nome de usuário do GitHub..."
          className="flex-1 min-w-0 bg-transparent px-4 py-3 text-white outline-none placeholder-gray-500"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </div>
    </form>
  )
}

export default SearchBar

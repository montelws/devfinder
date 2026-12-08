import { useState, useEffect } from "react"

import Header from "./components/Header"
import SearchBar from "./components/SearchBar"
import ProfileCard from "./components/ProfileCard"
import RepositoryList from "./components/RepositoryList"

function App() {
  const [username, setUsername] = useState("")
  const [user, setUser] = useState(null)
  const [repositories, setRepositories] = useState([])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [notFound, setNotFound] = useState(false)

  async function searchUser(name) {
    if (!name.trim()) {
      setError("Digite um nome de usuário.")
      return
    }

    setLoading(true)
    setError("")
    setNotFound(false)
    setUser(null)
    setRepositories([])

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(name.trim())}`
      )

      if (response.status === 404) {
        setNotFound(true)
        return
      }

      if (!response.ok) {
        throw new Error("Não foi possível conectar à API do GitHub.")
      }

      const userData = await response.json()

      const reposResponse = await fetch(
        `https://api.github.com/users/${encodeURIComponent(name.trim())}/repos?sort=updated&per_page=6`
      )

      if (!reposResponse.ok) {
        throw new Error("Não foi possível carregar os repositórios.")
      }

      const reposData = await reposResponse.json()

      setUser(userData)
      setRepositories(reposData)
    } catch (err) {
      setError(
        err.message || "Ocorreu um erro inesperado. Tente novamente."
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    searchUser("montelws")
  }, [])

  function handleSubmit(event) {
    event.preventDefault()
    searchUser(username)
  }

  function clearSearch() {
    setUsername("")
    setUser(null)
    setRepositories([])
    setError("")
    setNotFound(false)
  }

  return (
    <div className="min-h-screen bg-[#0d1117]">
      <Header />

      <main className="px-5 pb-12">
        <section className="text-center mt-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            Encontre seu próximo
            <span className="text-blue-500"> Dev</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Pesquise desenvolvedores e explore seus projetos no GitHub.
          </p>
        </section>

        <SearchBar
          username={username}
          setUsername={setUsername}
          onSearch={handleSubmit}
          loading={loading}
        />

        {loading && (
          <div className="text-center mt-12">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-gray-400 mt-4">
              Buscando desenvolvedor...
            </p>
          </div>
        )}

        {error && !loading && (
          <div className="max-w-2xl mx-auto mt-8 bg-red-950 border border-red-800 rounded-xl p-5 text-center">
            <p className="text-red-300">{error}</p>
            <button
              onClick={clearSearch}
              className="mt-4 text-white bg-red-700 hover:bg-red-600 px-5 py-2 rounded-lg"
            >
              Limpar
            </button>
          </div>
        )}

        {notFound && !loading && (
          <div className="max-w-2xl mx-auto mt-8 bg-[#161b22] border border-gray-800 rounded-xl p-8 text-center">
            <div className="text-5xl mb-4">🔎</div>

            <h2 className="text-2xl font-bold text-white">
              Desenvolvedor não encontrado!
            </h2>

            <p className="text-gray-400 mt-3">
              Não encontramos esse usuário no GitHub.
              Confira o nome e tente novamente.
            </p>

            <button
              onClick={clearSearch}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              Limpar busca
            </button>
          </div>
        )}

        {user && !loading && (
          <>
            <ProfileCard user={user} />

            <RepositoryList repositories={repositories} />

            <div className="text-center mt-8">
              <button
                onClick={clearSearch}
                className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition"
              >
                Limpar pesquisa
              </button>
            </div>
          </>
        )}
      </main>

      <footer className="border-t border-gray-800 py-6 text-center text-gray-500 text-sm">
        DevFinder © 2026 — Desenvolvido com React e GitHub API
      </footer>
    </div>
  )
}

export default App

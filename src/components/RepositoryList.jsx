
function RepositoryList({ repositories }) {
  if (!repositories || repositories.length === 0) {
    return (
      <div className="max-w-2xl mx-auto mt-6 text-center text-gray-400">
        Nenhum repositório público encontrado.
      </div>
    )
  }

  return (
    <section className="max-w-2xl mx-auto mt-8">
      <h2 className="text-xl font-bold text-white mb-4">
        Repositórios públicos
      </h2>

      <div className="grid gap-4">
        {repositories.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="block bg-[#161b22] border border-gray-800 rounded-xl p-5 hover:border-blue-500 transition"
          >
            <h3 className="text-lg font-semibold text-blue-400">
              {repo.name}
            </h3>

            <p className="text-sm text-gray-400 mt-2">
              {repo.description || "Sem descrição disponível."}
            </p>

            <div className="flex flex-wrap gap-4 mt-4 text-xs text-gray-400">
              <span>⭐ {repo.stargazers_count} estrelas</span>
              <span>🔀 {repo.forks_count} forks</span>
              <span>💻 {repo.language || "Não informado"}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

export default RepositoryList

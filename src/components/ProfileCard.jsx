
function ProfileCard({ user }) {
  return (
    <div className="max-w-2xl mx-auto mt-8 bg-[#161b22] border border-gray-800 rounded-2xl p-6 shadow-xl">
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <img
          src={user.avatar_url}
          alt={`Foto de ${user.login}`}
          className="w-28 h-28 rounded-full border-4 border-blue-600"
        />

        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-bold text-white">
            {user.name || user.login}
          </h2>

          <p className="text-blue-400">@{user.login}</p>

          <p className="text-gray-400 mt-3">
            {user.bio || "Este usuário não possui biografia."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-8 text-center">
        <div className="bg-[#0d1117] p-4 rounded-xl">
          <p className="text-xl font-bold text-white">
            {user.public_repos}
          </p>
          <p className="text-xs text-gray-400">Repositórios</p>
        </div>

        <div className="bg-[#0d1117] p-4 rounded-xl">
          <p className="text-xl font-bold text-white">
            {user.followers}
          </p>
          <p className="text-xs text-gray-400">Seguidores</p>
        </div>

        <div className="bg-[#0d1117] p-4 rounded-xl">
          <p className="text-xl font-bold text-white">
            {user.following}
          </p>
          <p className="text-xs text-gray-400">Seguindo</p>
        </div>
      </div>

      <div className="mt-6 space-y-2 text-sm text-gray-400">
        <p>📍 {user.location || "Localização não informada"}</p>
        <p>🏢 {user.company || "Empresa não informada"}</p>

        <a
          href={user.html_url}
          target="_blank"
          rel="noreferrer"
          className="inline-block text-blue-400 hover:underline"
        >
          Ver perfil no GitHub →
        </a>
      </div>
    </div>
  )
}

export default ProfileCard

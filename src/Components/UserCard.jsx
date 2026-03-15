export default function UserCard({ user, deleteUser, updateUser }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-emerald-50 flex justify-between items-center hover:shadow-md hover:border-emerald-200 transition-all">
      
      {/* Sol Taraf - Kullanıcı Bilgileri */}
      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-emerald-700 text-lg">{user.name}</h3>
        <div className="text-sm text-gray-600 flex items-center gap-2">
          <span>📧</span> {user.email}
        </div>
        <div className="text-sm text-gray-600 flex items-center gap-2">
          <span>📱</span> {user.phone}
        </div>
        <div className="text-sm text-gray-600 flex items-center gap-2">
          <span>🏢</span> {user.company}
        </div>
      </div>
      
      {/* Sağ Taraf - Butonlar */}
      <div className="flex gap-2">
        <button 
          onClick={() => updateUser(user.id, user.name)}
          className="bg-sky-500 hover:bg-sky-600 text-white px-3 py-2 rounded-md font-bold transition-colors flex items-center gap-1 shadow-sm text-sm"
        >
          <span>✏️</span> Düzenle
        </button>
        <button 
          onClick={() => deleteUser(user.id)}
          className="bg-rose-500 hover:bg-rose-600 text-white px-3 py-2 rounded-md font-bold transition-colors flex items-center gap-1 shadow-sm text-sm"
        >
          <span>🗑️</span> Sil
        </button>
      </div>

    </div>
  )
}
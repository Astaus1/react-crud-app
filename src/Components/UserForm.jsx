export default function UserForm({ formData, handleInputChange, addUser }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-emerald-100 mb-6">
      <h2 className="text-lg font-bold text-teal-700 mb-4 flex items-center gap-2">
        <span className="text-xl">➕</span> Yeni Kullanıcı Ekle
      </h2>
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ad Soyad *</label>
          <input 
            type="text" name="name" value={formData.name} onChange={handleInputChange}
            placeholder="Örn: Ahmet Yılmaz"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
          <input 
            type="email" name="email" value={formData.email} onChange={handleInputChange}
            placeholder="Örn: ahmet@email.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
          <input 
            type="text" name="phone" value={formData.phone} onChange={handleInputChange}
            placeholder="Örn: 0532 123 4567"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Şirket</label>
          <input 
            type="text" name="company" value={formData.company} onChange={handleInputChange}
            placeholder="Örn: ABC Teknoloji"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
          />
        </div>
        <button 
          onClick={addUser}
          className="mt-2 bg-teal-600 text-white font-bold py-2 px-4 rounded-md hover:bg-teal-700 transition-colors w-max shadow-md"
        >
          Kullanıcı Ekle
        </button>
      </div>
    </div>
  )
}
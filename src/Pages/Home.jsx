import { useState, useEffect } from 'react'
import UserForm from '../Components/UserForm'
import UserCard from '../Components/UserCard'

export default function Home() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '' });

  const fetchUsersFromAPI = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await response.json();
      
      const apiUsers = data.map(user => ({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        company: user.company.name,
        origin: 'api'
      }));
      
      setUsers(apiUsers);
    } catch (error) {
      console.error("Veri çekilirken hata oluştu:", error);
    }
  };

  useEffect(() => {
    fetchUsersFromAPI();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addUser = () => {
    if (formData.name.trim() !== "" && formData.email.trim() !== "") {
      const newUser = {
        id: Date.now(),
        ...formData,
        origin: 'local'
      };
      setUsers([newUser, ...users]);
      setFormData({ name: '', email: '', phone: '', company: '' });
    } else {
      alert("Lütfen en azından Ad Soyad ve Email alanlarını doldurun!");
    }
  };

  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };
// 5. KULLANICI GÜNCELLEME İŞLEMİ (Update)
  const updateUser = (id, currentName) => {
    const newName = prompt("Kullanıcının yeni adını girin:", currentName);
    if (newName && newName.trim() !== "") {
      setUsers(users.map(user => 
        user.id === id ? { ...user, name: newName } : user
      ));
    }
  };
  const apiCount = users.filter(user => user.origin === 'api').length;
  const localCount = users.filter(user => user.origin === 'local').length;
  const totalCount = users.length;

  return (
    <div className="min-h-screen bg-stone-50 py-10 px-4 font-sans text-gray-800">
      <div className="max-w-3xl mx-auto">
        
        {/* Üst Bilgi (Header) - Zümrüt/Turkuaz Geçişi */}
        <div className="bg-linear-to-r from-emerald-500 to-teal-600 rounded-xl shadow-lg p-6 text-center text-white mb-6">
          <h1 className="text-3xl font-extrabold flex justify-center items-center gap-2 mb-2 tracking-tight">
            🚀 React CRUD Yönetimi
          </h1>
          <p className="text-emerald-50 text-sm font-medium opacity-90">API Entegrasyonu ve Dinamik State Yönetimi</p>
        </div>

        {/* İstatistik Kutuları */}
        <div className="grid grid-cols-3 gap-4 mb-4 text-center">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-emerald-100">
            <div className="text-3xl font-extrabold text-teal-700">{totalCount}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wide mt-1 font-semibold">Toplam</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-emerald-100">
            <div className="text-3xl font-extrabold text-cyan-600">{apiCount}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wide mt-1 font-semibold">API Gelen</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-emerald-100">
            <div className="text-3xl font-extrabold text-emerald-500">{localCount}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wide mt-1 font-semibold">Lokal Eklenen</div>
          </div>
        </div>

        {/* API Yenileme Butonu */}
        <div className="flex justify-center mb-8">
          <button 
            onClick={fetchUsersFromAPI}
            className="flex items-center gap-2 bg-white text-teal-600 border border-teal-200 hover:bg-teal-50 text-sm py-2 px-5 rounded-full shadow-sm transition-all font-semibold"
          >
            <span>🔄</span> Verileri Sıfırla
          </button>
        </div>

        {/* Form Bileşeni */}
        <UserForm formData={formData} handleInputChange={handleInputChange} addUser={addUser} />

        {/* Liste Başlığı */}
        <h2 className="text-xl font-bold text-teal-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">👥</span> Kullanıcı Listesi
        </h2>

        {/* Kullanıcı Listesi Bileşenleri */}
        <div className="flex flex-col gap-3">
          {users.map((user) => (
            <UserCard key={user.id} user={user} deleteUser={deleteUser} updateUser={updateUser} />
          ))}
          
          {users.length === 0 && (
            <div className="text-center p-8 bg-white rounded-lg border border-dashed border-emerald-200 text-emerald-600 font-medium">
              Şu an hiç kullanıcı yok. Yukarıdan ekleyebilirsiniz.
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
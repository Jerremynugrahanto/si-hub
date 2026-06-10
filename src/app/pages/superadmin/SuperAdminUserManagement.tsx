import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, Edit, Trash2, User, GraduationCap, Users as UsersIcon, Shield, UserCog } from 'lucide-react';
import { toast } from 'sonner';

interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'lecturer' | 'admin' | 'superadmin';
  identifier: string;
  createdAt: string;
  status: 'active' | 'inactive';
}

export function SuperAdminUserManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null);
  const [selectedRole, setSelectedRole] = useState<string>('all');

  const [users, setUsers] = useState<SystemUser[]>([]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'student' as 'student' | 'lecturer' | 'admin' | 'superadmin',
    identifier: '',
    password: '',
    status: 'active' as 'active' | 'inactive'
  });

const fetchUsers = async () => {
  try {
    const response = await fetch(
      'http://localhost:5000/api/users'
    );

    const data = await response.json();

    const formattedUsers = data.map((user: any) => ({
      id: user.id.toString(),
      name: user.nama,
      email: user.email,
      role: user.role,
      identifier: user.username,
      createdAt: user.created_at,
      status: user.status
    }));

    setUsers(formattedUsers);

  } catch (error) {
    console.error(error);
  }
};

useEffect(() => {
  fetchUsers();
}, []);

  const roleIcons = {
    student: GraduationCap,
    lecturer: User,
    admin: UserCog,
    superadmin: Shield
  };

  const roleColors = {
    student: 'bg-blue-100 text-blue-700',
    lecturer: 'bg-green-100 text-green-700',
    admin: 'bg-purple-100 text-purple-700',
    superadmin: 'bg-[#751f44]/10 text-[#751f44]'
  };

  const roleLabels = {
    student: 'Student',
    lecturer: 'Lecturer',
    admin: 'Admin',
    superadmin: 'Super Admin'
  };

  const handleSubmit = async (
  e: React.FormEvent
) => {

  e.preventDefault();

  try {

    if (editingUser) {

      const response = await fetch(
        `http://localhost:5000/api/users/${editingUser.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nama: formData.name,
            username: formData.identifier,
            email: formData.email,
            role: formData.role,
            status: formData.status
          })
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success(
          'User berhasil diupdate'
        );

        fetchUsers();
        resetForm();
      }

    } else {

      const response = await fetch(
        'http://localhost:5000/api/users',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nama: formData.name,
            username: formData.identifier,
            email: formData.email,
            password: formData.password,
            role: formData.role,
            status: formData.status
          })
        }
      );

      const data = await response.json();

      if (data.success) {

        toast.success(
          'User berhasil dibuat'
        );

        fetchUsers();
        resetForm();
      }

    }

  } catch (error) {

    console.error(error);

    toast.error(
      'Gagal menyimpan user'
    );

  }

};

  const handleEdit = (user: SystemUser) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      identifier: user.identifier,
      password: '',
      status: user.status
    });
    setShowForm(true);
  };

 const handleDelete = async (
  id: string
) => {

  if (
    !confirm(
      'Yakin ingin menghapus user ini?'
    )
  ) return;

  try {

    const response = await fetch(
      `http://localhost:5000/api/users/${id}`,
      {
        method: 'DELETE'
      }
    );

    const data = await response.json();

    if (data.success) {

      toast.success(
        'User berhasil dihapus'
      );

      fetchUsers();
    }

  } catch (error) {

    console.error(error);

    toast.error(
      'Gagal menghapus user'
    );

  }

};

  const handleToggleStatus = (id: string) => {
    setUsers(users.map(u =>
      u.id === id
        ? { ...u, status: u.status === 'active' ? 'inactive' as const : 'active' as const }
        : u
    ));
    toast.success('User status updated!');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      role: 'student',
      identifier: '',
      password: '',
      status: 'active'
    });
    setEditingUser(null);
    setShowForm(false);
  };

  const filteredUsers = selectedRole === 'all'
    ? users
    : users.filter(u => u.role === selectedRole);

  const stats = [
    { label: 'Mahasiswa', value: users.filter(u => u.role === 'student').length, color: 'bg-blue-100 text-blue-700' },
    { label: 'Dosen', value: users.filter(u => u.role === 'lecturer').length, color: 'bg-green-100 text-green-700' },
    { label: 'Kaprodi', value: users.filter(u => u.role === 'admin').length, color: 'bg-purple-100 text-purple-700' },
    { label: 'Super Admins', value: users.filter(u => u.role === 'superadmin').length, color: 'bg-[#751f44]/10 text-[#751f44]' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Manajemen Pengguna</h1>
          <p className="text-gray-600 mt-1">Kelola semua pengguna dan peran sistem</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Batal' : 'Tambah Pengguna'}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`p-6 rounded-2xl shadow-md ${stat.color}`}
          >
            <div className="text-3xl font-extrabold mb-1">{stat.value}</div>
            <div className="text-sm font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
              {editingUser ? 'Edit User' : 'Add New User'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    placeholder="Ahmad Rizki"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    placeholder="ahmad@university.ac.id"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Role *
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    required
                  >
                    <option value="student">Mahasiswa</option>
                    <option value="lecturer">Dosen</option>
                    <option value="admin">Admin</option>
                    <option value="superadmin">Super Admin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {formData.role === 'student' ? 'NIM' : 'NIP'} *
                  </label>
                  <input
                    type="text"
                    value={formData.identifier}
                    onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    placeholder={formData.role === 'student' ? '2021001' : '198501012010121001'}
                    required
                  />
                </div>

                {!editingUser && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password *
                    </label>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                      placeholder="••••••••"
                      required={!editingUser}
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    required
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
              >
                {editingUser ? 'Update Pengguna' : 'Buat Pengguna'}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setSelectedRole('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
            selectedRole === 'all'
              ? 'bg-[#751f44] text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Users ({users.length})
        </button>
        {Object.entries(roleLabels).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setSelectedRole(key)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              selectedRole === key
                ? 'bg-[#751f44] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {label}s ({users.filter(u => u.role === key).length})
          </button>
        ))}
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">User</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Role</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Identifier</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Created</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map((user) => {
                const Icon = roleIcons[user.role];
                return (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${
                          user.role === 'student' ? 'from-blue-400 to-blue-600' :
                          user.role === 'lecturer' ? 'from-green-400 to-green-600' :
                          user.role === 'admin' ? 'from-purple-400 to-purple-600' :
                          'from-[#751f44] to-[#9a2857]'
                        } flex items-center justify-center`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-lg text-xs font-medium ${roleColors[user.role]}`}>
                        {roleLabels[user.role]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{user.identifier}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleStatus(user.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-medium ${
                          user.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {user.status === 'active' ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(user.createdAt).toLocaleDateString('id-ID')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(user)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {filteredUsers.length === 0 && (
        <div className="bg-white rounded-2xl shadow-md p-12 text-center">
          <UsersIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No users found</h3>
          <p className="text-gray-600">No users match the selected filter</p>
        </div>
      )}
    </div>
  );
}

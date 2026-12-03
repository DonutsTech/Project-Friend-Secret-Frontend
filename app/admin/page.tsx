'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getUserAll, me, updateUser, deleteUser } from '../service/user';
import { sortearAmigoSecreto } from '../service/secretFriend';
import type { User } from '../types/user';

export default function AdminPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({
    name: '',
    likesChocolate: '',
    likesNoChocolate: '',
    notes: '',
  });

  const fetchUsers = async (token: string) => {
    const data = await getUserAll(token);
    setUsers(data);
  };

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      router.push('/login');
      return;
    }

    const load = async () => {
      try {
        const currentUser = await me(token);

        if (currentUser.role !== 'ADMIN') {
          router.push('/info');
          return;
        }

        await fetchUsers(token);
      } catch {
        setError('Erro ao carregar dados administrativos.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  const handleGenerateDraw = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    setError('');
    setMessage('');
    setIsDrawing(true);

    try {
      await sortearAmigoSecreto(token);
      await fetchUsers(token);
      setMessage('Sorteio gerado com sucesso!');
    } catch {
      setError('Erro ao gerar sorteio.');
    } finally {
      setIsDrawing(false);
    }
  };

  const openEditModal = (user: User) => {
    setEditingUser(user);
    setForm({
      name: user.name || '',
      likesChocolate: user.preference?.likesChocolate || '',
      likesNoChocolate: user.preference?.likesNoChocolate || '',
      notes: user.preference?.notes || '',
    });
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
    setForm({
      name: '',
      likesChocolate: '',
      likesNoChocolate: '',
      notes: '',
    });
  };

  const handleSaveEdit = async () => {
    if (!editingUser) return;

    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    setIsSaving(true);
    setError('');
    setMessage('');

    try {
      await updateUser(
        editingUser.id,
        {
          name: form.name,
          email: editingUser.email, // email não edita, mantém o atual
          likesChocolate: form.likesChocolate,
          likesNoChocolate: form.likesNoChocolate,
          notes: form.notes,
        },
        token
      );

      await fetchUsers(token);
      setEditingUser(null);
      setMessage('Usuário atualizado com sucesso!');
    } catch {
      setError('Erro ao atualizar usuário.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (userId: string) => {
    const confirmed = confirm('Tem certeza que deseja deletar este usuário?');
    if (!confirmed) return;

    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    setError('');
    setMessage('');

    try {
      await deleteUser(userId, token);
      await fetchUsers(token);
      setMessage('Usuário deletado com sucesso!');
    } catch {
      setError('Erro ao deletar usuário.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-gray-600">Carregando painel administrativo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6 flex justify-between items-center gap-4">
            <h1 className="text-3xl font-extrabold text-gray-900">Painel Administrativo</h1>
            <div className="flex items-center gap-2">
              <button
                onClick={handleGenerateDraw}
                disabled={isDrawing}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400"
              >
                {isDrawing ? 'Gerando...' : 'Gerar Sorteio'}
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
              >
                Sair
              </button>
            </div>
          </div>

          {(message || error) && (
            <div className="px-4 sm:px-6 pb-2">
              {message ? <p className="text-green-700">{message}</p> : null}
              {error ? <p className="text-red-700">{error}</p> : null}
            </div>
          )}

          <div className="border-t border-gray-200 px-4 py-5 sm:px-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Chocolate Que Gosta</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Chocolate Que Não Gosta</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Observações</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Tirou no sorteio</th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Deletar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="px-3 py-2 text-sm text-gray-900">{user.name}</td>
                    <td className="px-3 py-2 text-sm text-gray-900">{user.email}</td>
                    <td className="px-3 py-2 text-sm text-gray-900">{user.role}</td>
                    <td className="px-3 py-2 text-sm text-gray-900">{user.preference ? user.preference.likesChocolate || '-' : '-'}</td>
                    <td className="px-3 py-2 text-sm text-gray-900">{user.preference ? user.preference.likesNoChocolate || '-' : '-'}</td>
                    <td className="px-3 py-2 text-sm text-gray-900">{user.preference ? user.preference.notes || '-' : '-'}</td>
                    <td className="px-3 py-2 text-sm text-gray-900">
                      <button
                        onClick={() => openEditModal(user)}
                        className="inline-flex items-center px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"
                        disabled={user.role === 'ADMIN'}
                      >
                        {user.role === 'ADMIN' ? 'Não Editável' : 'Editar'}
                      </button>
                    </td>
                    <td className="px-3 py-2 text-sm text-gray-900">{user.gaveTo === null ? 'Aguardando sorteio' : (
                      `nome: ${user.gaveTo.receiver.name}, email: ${user.gaveTo.receiver.email}`
                    ) }</td>
                    <td className="px-3 py-2 whitespace-nowrap">
                      <button 
                        onClick={() => handleDelete(user.id)}
                        className="text-red-600 hover:text-red-900"
                        disabled={user.role === 'ADMIN'}
                      >
                        {user.role === 'ADMIN' ? 'N/A' : 'Deletar'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {users.length === 0 && (
              <p className="text-gray-600 mt-4">Nenhum participante encontrado.</p>
            )}
          </div>

          {editingUser && (
            <div className="px-4 py-5 sm:px-6 border-t border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Editar Usuário</h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nome</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Chocolate Que Gosta</label>
                  <input
                    type="text"
                    value={form.likesChocolate}
                    onChange={(e) => setForm({ ...form, likesChocolate: e.target.value })}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Chocolate Que Não Gosta</label>
                  <input
                    type="text"
                    value={form.likesNoChocolate}
                    onChange={(e) => setForm({ ...form, likesNoChocolate: e.target.value })}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Observações</label>
                  <input
                    type="text"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end gap-2">
                <button
                  onClick={handleCancelEdit}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gray-600 hover:bg-gray-700"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveEdit}
                  disabled={isSaving}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400"
                >
                  {isSaving ? 'Salvando...' : 'Salvar'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
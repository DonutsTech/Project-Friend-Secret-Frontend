'use client';

import { useState } from 'react';
import { register } from '@/app/service/auth';
import { useRouter } from 'next/navigation';
import { RegisterUser } from '@/app/types/register';

export default function RegisterPage() {
  const [formData, setFormData] = useState<Partial<RegisterUser>>({
    name: '',
    email: '',
    likesChocolate: '',
    likesNoChocolate: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await register(formData as RegisterUser);
      router.push('/login');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao registrar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Registre-se
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <p className="text-sm font-medium text-red-800">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Nome completo"
              required
              value={formData.name || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder:text-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              value={formData.email || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder:text-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="text"
              name="likesChocolate"
              placeholder="Tipo de chocolate que você gostaria de receber"
              value={formData.likesChocolate || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder:text-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="text"
              name="likesNoChocolate"
              placeholder="Tipo de chocolate que você não gosta"
              value={formData.likesNoChocolate || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder:text-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <textarea
              name="notes"
              placeholder="Observações adicionais (exemplo: alergias, preferências)"
              value={formData.notes || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder:text-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {loading ? 'Registrando...' : 'Registrar'}
          </button>

          <p className="text-center text-sm text-gray-600">
            Já tem conta?{' '}
            <a href="/login" className="font-medium text-blue-600 hover:text-blue-500">
              Faça login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
'use client';

import { useEffect, useState } from 'react';
import { User } from '../types/user';
import { useRouter } from 'next/navigation';
import { me } from '../service/user';

export default function InfoPage() {
  const [userInfo, setUserInfo] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [on, setOn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Obter informações do localStorage ou da API
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchUserInfo = async () => {
      const response = await me(token);
      setUserInfo(response);
      setLoading(false);

    }
    fetchUserInfo();

    // Aqui você pode fazer uma chamada à API para buscar as informações do usuário
    // const response = await fetchUserInfo();
    // setUserInfo(response);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
            <h1 className="text-3xl font-extrabold text-gray-900">Minhas Informações</h1>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
            >
              Sair
            </button>
          </div>
          <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
            {loading ? (
              <p className="text-gray-600">Carregando informações...</p>
            ) : userInfo ? (
              <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Nome</dt>
                  <dd className="mt-1 text-sm text-gray-900">{userInfo.name}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Email</dt>
                  <dd className="mt-1 text-sm text-gray-900">{userInfo.email}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Chocolate que gosta</dt>
                  <dd className="mt-1 text-sm text-gray-900">{userInfo.preference ? userInfo.preference.likesChocolate || '-' : '-'}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Chocolate que não gosta</dt>
                  <dd className="mt-1 text-sm text-gray-900">{userInfo.preference ? userInfo.preference.likesNoChocolate || '-' : '-'}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">`Observações (exemplo: alergias, informações adicionais)`</dt>
                  <dd className="mt-1 text-sm text-gray-900">{userInfo.preference ? userInfo.preference.notes || '-' : '-'}</dd>
                </div>
              </dl>
            ) : (
              <p className="text-gray-600">Carregando informações...</p>
            )}
          </div>
        </div>

        {
          userInfo && (
            <div className="mt-6 bg-white shadow rounded-lg overflow-hidden">
    <div className="px-4 py-4 sm:px-6 border-b border-gray-200 bg-gray-50">
      <h2 className="text-lg font-semibold text-gray-900">Amigo Chocolate</h2>
      <p className="text-sm text-gray-500">Informações da pessoa que você tirou</p>
    </div>

    <div className="px-4 py-5 sm:px-6">
      {userInfo.gaveTo ? (
        <dl className="grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-6">
          <div>
            <dt className="text-sm font-medium text-gray-500">Nome</dt>
            <dd className="mt-1 text-sm text-gray-900">{userInfo.gaveTo?.receiver?.name || '-'}</dd>
          </div>

          <div>
            <dt className="text-sm font-medium text-gray-500">Chocolate que gosta</dt>
            <dd className="mt-1 text-sm text-gray-900">
              {userInfo.gaveTo?.receiver?.preference?.likesChocolate || '-'}
            </dd>
          </div>

          <div>
            <dt className="text-sm font-medium text-gray-500">Chocolate que não gosta</dt>
            <dd className="mt-1 text-sm text-gray-900">
              {userInfo.gaveTo?.receiver?.preference?.likesNoChocolate || '-'}
            </dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-sm font-medium text-gray-500">
              Observações (ex.: alergias, informações adicionais)
            </dt>
            <dd className="mt-1 text-sm text-gray-900">
              {userInfo.gaveTo?.receiver?.preference?.notes || '-'}
            </dd>
          </div>
        </dl>
      ) : (
        <div className="rounded-md border border-yellow-200 bg-yellow-50 px-4 py-3 text-sm text-yellow-800">
          Aguardando sorteio
        </div>
      )}
    </div>
  </div>
          )
        }
        <div className="mt-8">
          <a
            href="/"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
          >
            Voltar ao Início
          </a>
        </div>
      </div>
    </div>
  );
}
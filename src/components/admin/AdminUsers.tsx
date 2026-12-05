import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, UserRole } from '../../types';
import { Users, ShieldCheck, UserCheck, Shield, Search } from 'lucide-react';

export const AdminUsers: React.FC = () => {
  const { currentUser } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const [usersList, setUsersList] = useState<User[]>([
    {
      id: 'usr-001',
      name: 'Gabriel Alejandro García Morales',
      email: 'alejandro.garcia@comunidad.gob.pa',
      role: 'citizen',
      phone: '+507 6890-4412',
      cedula: '2-748-1923',
      sector: 'Olá Centro (Cabecera)'
    },
    {
      id: 'admin-001',
      name: 'Licda. María Elena Castillero',
      email: 'admin@ola.gob.pa',
      role: 'admin',
      phone: '+507 997-8102',
      cedula: '2-105-884',
      sector: 'Alcaldía Municipal de Olá'
    },
    {
      id: 'usr-002',
      name: 'Carmen Rosas Villalaz',
      email: 'carmen.rosas@gmail.com',
      role: 'citizen',
      phone: '+507 6621-9988',
      cedula: '2-801-445',
      sector: 'El Picacho'
    },
    {
      id: 'usr-003',
      name: 'Prof. Mario Villarreal',
      email: 'mario.villarreal@meduca.gob.pa',
      role: 'citizen',
      phone: '+507 6712-3300',
      cedula: '2-690-112',
      sector: 'Olá Centro'
    },
    {
      id: 'usr-004',
      name: 'Eusebio Morales (Cuadrilla Aseo)',
      email: 'aseo.cuadrilla@ola.gob.pa',
      role: 'admin',
      phone: '+507 6543-2211',
      cedula: '2-411-990',
      sector: 'Taller Municipal'
    }
  ]);

  const toggleRole = (userId: string) => {
    setUsersList(prev =>
      prev.map(u => {
        if (u.id === userId) {
          const nextRole: UserRole = u.role === 'admin' ? 'citizen' : 'admin';
          return { ...u, role: nextRole };
        }
        return u;
      })
    );
  };

  const filtered = usersList.filter(
    u =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.sector && u.sector.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gray-200">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#527B45]">
            Seguridad y Accesos
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#254C32] tracking-tight">
            Padrón de Usuarios y Roles
          </h1>
          <p className="text-xs text-gray-500">
            Gestiona ciudadanos registrados, permisos y cuentas del personal municipal.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Buscar por nombre, correo o sector..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#527B45] focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100">
              <tr>
                <th className="p-4">Usuario</th>
                <th className="p-4">Cédula</th>
                <th className="p-4">Teléfono</th>
                <th className="p-4">Sector en Olá</th>
                <th className="p-4">Rol en el Sistema</th>
                <th className="p-4 text-right">Permisos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(user => (
                <tr key={user.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="p-4">
                    <strong className="text-[#254C32] font-black block">{user.name}</strong>
                    <span className="text-[11px] text-gray-400">{user.email}</span>
                  </td>
                  <td className="p-4 font-mono text-[11px] text-gray-600">
                    {user.cedula || 'N/A'}
                  </td>
                  <td className="p-4 text-gray-600 font-mono text-[11px]">
                    {user.phone || 'N/A'}
                  </td>
                  <td className="p-4 text-gray-600">
                    {user.sector}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase flex items-center gap-1 w-max ${
                        user.role === 'admin'
                          ? 'bg-[#254C32] text-white'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {user.role === 'admin' ? (
                        <>
                          <ShieldCheck className="w-3 h-3 text-[#A8BE83]" />
                          <span>Funcionario / Admin</span>
                        </>
                      ) : (
                        <>
                          <UserCheck className="w-3 h-3" />
                          <span>Ciudadano Vecino</span>
                        </>
                      )}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => toggleRole(user.id)}
                      className="px-3 py-1 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-100 text-[11px] font-bold"
                    >
                      {user.role === 'admin' ? 'Degradar a Ciudadano' : 'Ascender a Admin'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

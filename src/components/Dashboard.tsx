import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { servicesAPI } from '../services/api';
import type { ServiceWithOTP } from '../types';
import ServiceCard from './ServiceCard';
import AddServiceForm from './AddServiceForm';

const Dashboard: React.FC = () => {
  const [services, setServices] = useState<ServiceWithOTP[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const fetchServicesWithOTP = useCallback(async () => {
    try {
      const servicesList = await servicesAPI.getServices();
      console.log('Services list:', servicesList);
      
      const servicesWithOTP = await Promise.all(
        servicesList.map(async (service) => {
          try {
            console.log('Fetching OTP for:', service.name);
            const otpData = await servicesAPI.getOTP(service.name);
            console.log('OTP data received:', otpData);
            return {
              ...service,
              otp: otpData.otp,
              timeRemaining: otpData.expiresIn,
            };
          } catch (error: any) {
            console.error(`Error fetching OTP for ${service.name}:`, error);
            console.error('Error details:', error.response?.data);
            return {
              ...service,
              otp: '------',
              timeRemaining: 0,
            };
          }
        })
      );
      
      console.log('Services with OTP:', servicesWithOTP);
      setServices(servicesWithOTP);
      setError('');
    } catch (err: any) {
      console.error('Error loading services:', err);
      setError(err.response?.data?.message || 'Error al cargar los servicios');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServicesWithOTP();
  }, [fetchServicesWithOTP]);

  // Actualizar todos los códigos OTP cada 30 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      fetchServicesWithOTP();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchServicesWithOTP]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleServiceAdded = () => {
    setShowAddForm(false);
    fetchServicesWithOTP();
  };

  const handleRefreshService = async (serviceName: string) => {
    try {
      const otpData = await servicesAPI.getOTP(serviceName);
      setServices((prev) =>
        prev.map((s) =>
          s.name === serviceName
            ? { ...s, otp: otpData.otp, timeRemaining: otpData.expiresIn }
            : s
        )
      );
    } catch (error) {
      console.error(`Error refreshing OTP for ${serviceName}:`, error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-bg-light to-white">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary mb-4"></div>
          <p className="text-gray-600 text-lg">Cargando servicios...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-light to-white">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">TOTP Authenticator</h1>
                <p className="text-sm text-gray-500">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">
            Mis Servicios ({services.length})
          </h2>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Agregar Servicio</span>
          </button>
        </div>

        {services.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-block p-6 bg-gray-100 rounded-full mb-4">
              <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No tienes servicios configurados
            </h3>
            <p className="text-gray-500 mb-6">
              Agrega tu primer servicio TOTP para comenzar
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Agregar Primer Servicio</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.name}
                service={service}
                onRefresh={handleRefreshService}
              />
            ))}
          </div>
        )}
      </main>

      {showAddForm && (
        <AddServiceForm
          onServiceAdded={handleServiceAdded}
          onCancel={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;

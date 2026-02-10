import React, { useEffect, useState } from 'react';
import type { ServiceWithOTP } from '../types';

interface ServiceCardProps {
  service: ServiceWithOTP;
  onRefresh: (serviceName: string) => Promise<void>;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onRefresh }) => {
  // Agregar 2 segundos para compensar el delay de la petición
  const [timeRemaining, setTimeRemaining] = useState(service.timeRemaining + 2);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTimeRemaining(service.timeRemaining + 2);
  }, [service.timeRemaining, service.otp]);

  useEffect(() => {
    const interval = setInterval(async () => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          // Cuando llegue a 0, actualizar inmediatamente
          if (!isRefreshing) {
            setIsRefreshing(true);
            onRefresh(service.name).finally(() => setIsRefreshing(false));
          }
          // El useEffect se encargará de actualizar cuando llegue la respuesta
          return prev;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onRefresh, service.name, isRefreshing]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(service.otp);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const percentage = (timeRemaining / 30) * 100;
  const getColor = () => {
    if (percentage > 50) return 'bg-primary';
    if (percentage > 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-800 mb-4">{service.name}</h3>
      </div>

      <div className="mb-4 relative">
        <div className="bg-gradient-to-r from-primary to-secondary text-white text-4xl font-mono font-bold text-center py-6 rounded-xl tracking-widest relative">
          {service.otp}
        </div>
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-lg transition-all"
          title="Copiar código"
        >
          {copied ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          )}
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Tiempo restante</span>
          <span className="font-bold text-gray-800">{timeRemaining}s</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 ${getColor()}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;

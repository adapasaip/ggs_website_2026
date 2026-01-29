import React from 'react';

const ConsultingServiceModal = ({ open, onClose, service }) => {
  if (!open || !service) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-8 relative">
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-cyan-600 text-2xl font-bold"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-gradient-to-br from-gray-600 to-cyan-700 w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0">
            {service.icon && <service.icon className="text-white" size={32} />}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-black mb-1">{service.title}</h2>
            <p className="text-cyan-600 font-semibold text-sm">{service.category}</p>
          </div>
        </div>
        <div className="text-black/80 whitespace-pre-line text-base">
          {service.description}
        </div>
      </div>
    </div>
  );
};

export default ConsultingServiceModal;


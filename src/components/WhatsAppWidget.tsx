import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function WhatsAppWidget() {
  const { settings } = useStore();
  const cleanNumber = (settings.whatsappNumber || '2349067565256').replace(/[^0-9]/g, '');
  const text = encodeURIComponent(
    settings.whatsappMessage ||
      'Hello Thermocool Showroom Abuja! I am interested in one of your products and would like to know more about the price and availability.'
  );

  return (
    <a
      href={`https://wa.me/${cleanNumber}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Thermocool Showroom Abuja on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-3 bg-[#16A34A] text-white rounded-full shadow-lg hover:bg-[#15803D] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16A34A]"
    >
      <MessageCircle className="w-5 h-5 fill-current" />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
        WhatsApp Showroom
      </span>
    </a>
  );
}

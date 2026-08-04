import React from 'react';
import { X, QrCode, Sparkles, Smartphone } from 'lucide-react';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden relative p-8 text-center">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 transition-colors">
          <X className="w-5 h-5 text-neutral-700" />
        </button>

        <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center mx-auto mb-4">
          <QrCode className="w-6 h-6" />
        </div>

        <h3 className="font-serif font-bold text-2xl text-neutral-900 mb-2">Scan QR Code Menu</h3>
        <p className="text-xs text-neutral-500 mb-6">
          Scan this QR code with your smartphone camera while seated at THE CAFE & ROOFTOP to instantly access our digital menu and order directly.
        </p>

        {/* QR Code Graphic Box */}
        <div className="w-56 h-56 mx-auto bg-neutral-100 border-2 border-dashed border-amber-500/40 rounded-2xl flex items-center justify-center p-4 mb-6 shadow-inner relative group">
          <div className="absolute inset-4 bg-white rounded-xl flex items-center justify-center shadow-md">
            <div className="grid grid-cols-5 gap-2 p-4">
              {[...Array(25)].map((_, i) => (
                <div key={i} className={`w-6 h-6 rounded-xs ${i % 2 === 0 || i % 5 === 0 ? 'bg-neutral-900' : 'bg-amber-600'}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-900 text-xs font-semibold border border-amber-200">
          <Smartphone className="w-4 h-4 text-amber-600" />
          <span>No App Download Required</span>
        </div>
      </div>
    </div>
  );
};

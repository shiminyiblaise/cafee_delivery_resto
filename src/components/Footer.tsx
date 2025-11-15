import React from 'react';

export const Footer: React.FC = () => {
  const paymentMethods = [
    { name: 'PayPal', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg' },
    { name: 'MTN Mobile Money', text: 'MTN' },
    { name: 'Orange Money', text: 'Orange' },
    { name: 'Visa', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg' },
    { name: 'Mastercard', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg' },
    { name: 'Google Pay', text: 'Google Pay' },
    { name: 'Apple Pay', text: 'Apple Pay' },
    { name: 'UBA Bank', text: 'UBA' },
  ];

  return (
    <footer className="bg-gray-900 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-center">Payment Methods</h3>
          <div className="flex flex-wrap justify-center items-center gap-6">
            {paymentMethods.map((method, idx) => (
              <div key={idx} className="bg-white rounded px-4 py-2 flex items-center justify-center h-12 min-w-[80px]">
                {method.logo ? (
                  <img src={method.logo} alt={method.name} className="h-6 object-contain" />
                ) : (
                  <span className="text-gray-800 font-semibold text-sm">{method.text}</span>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          <p>&copy; 2025 Figure EAT Out CAFÉ. All rights reserved.</p>
          <p className="mt-2">Secure payments • Fast delivery • Quality guaranteed</p>
        </div>
      </div>
    </footer>
  );
};

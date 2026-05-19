import React from 'react';

const TermsConditions = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Terms & Conditions</h1>
        <div className="prose prose-lg text-gray-600">
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">1. Admission & Fees</h2>
          <p className="mb-4">Admission is subject to availability. Fees once paid are non-refundable and non-transferable.</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">2. School Hours</h2>
          <p className="mb-4">Parents are expected to drop off and pick up their children within the designated school hours.</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">3. Health & Safety</h2>
          <p className="mb-4">Children suffering from contagious illnesses should not be sent to school until fully recovered.</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">4. Code of Conduct</h2>
          <p className="mb-4">We expect all parents and staff to interact with mutual respect and maintain a positive environment.</p>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;

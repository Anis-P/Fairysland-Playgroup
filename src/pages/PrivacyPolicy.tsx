import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Privacy Policy</h1>
        <div className="prose prose-lg text-gray-600">
          <p className="mb-4">At Fairysland, we are committed to protecting your privacy and the personal information of your family.</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">1. Information Collection</h2>
          <p className="mb-4">We collect information such as names, contact details, and child's health records during the admission process to provide the best care.</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">2. Use of Information</h2>
          <p className="mb-4">Information is used for administrative purposes, emergency contacts, and to provide updates about your child's progress.</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">3. Data Security</h2>
          <p className="mb-4">We implement strict security measures to protect your data from unauthorized access or disclosure.</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">4. CCTV Policy</h2>
          <p className="mb-4">CCTV cameras are installed for safety and security. Footage is only accessed by authorized management staff.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

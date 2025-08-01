import React, { useState } from 'react';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/themes/material_blue.css'; // Theme
import { differenceInYears, differenceInMonths, differenceInDays, format, differenceInCalendarDays } from 'date-fns';

const AgeCalculator = () => {
  const [birthDate, setBirthDate] = useState(null);
  const [ageResult, setAgeResult] = useState(null);

  const calculateAge = () => {
    if (!birthDate) return;

    const today = new Date();
    const birth = new Date(birthDate);

    let years = differenceInYears(today, birth);
    let months = differenceInMonths(today, birth) % 12;

    let birthPlusYearsMonths = new Date(birth);
    birthPlusYearsMonths.setFullYear(birth.getFullYear() + years);
    birthPlusYearsMonths.setMonth(birth.getMonth() + months);

    let days = differenceInCalendarDays(today, birthPlusYearsMonths);

    setAgeResult({ years, months, days });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-xl p-8 rounded-2xl w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          <i className="fas fa-user-clock text-blue-500 mr-2"></i>Age Calculator
        </h1>
        <Flatpickr value={birthDate} onChange={(date) => setBirthDate(date[0])} options={{ dateFormat: 'Y-m-d' }} className="w-full border border-gray-300 rounded px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Select your birth date"/>
        <button onClick={calculateAge} className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition duration-300">
          <i className="fas fa-calculator mr-2"></i>Calculate Age
        </button>
        {ageResult && (
          <div className="mt-6 text-xl font-semibold text-gray-700">
            <i className="fas fa-birthday-cake text-pink-500 mr-2"></i>
            You are{' '}
            <span className="text-blue-600">
              {ageResult.years} years, {ageResult.months} months, {ageResult.days} days
            </span>{' '}
            old.
          </div>
        )}
      </div>
    </div>
  );
};

export default AgeCalculator;

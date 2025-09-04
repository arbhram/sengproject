import React from 'react';
import { FiCheck, FiClock, FiX, FiTrendingUp } from 'react-icons/fi';

const AttendanceStats = ({ stats }) => {
  const attendanceCards = [
    {
      title: 'Total Appointments',
      value: stats.total,
      icon: FiTrendingUp,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: 'Attended',
      value: stats.present,
      icon: FiCheck,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      title: 'Late Arrivals',
      value: stats.late,
      icon: FiClock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50'
    },
    {
      title: 'Missed',
      value: stats.absent,
      icon: FiX,
      color: 'text-red-600',
      bg: 'bg-red-50'
    }
  ];

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">Attendance Overview</h3>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">{stats.attendanceRate}%</p>
          <p className="text-sm text-gray-500">Attendance Rate</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {attendanceCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="text-center">
              <div className={`${card.bg} p-3 rounded-lg inline-flex mb-2`}>
                <Icon className={`h-6 w-6 ${card.color}`} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{card.value}</p>
              <p className="text-xs text-gray-500">{card.title}</p>
            </div>
          );
        })}
      </div>
      
      {stats.attendanceRate < 70 && (
        <div className="mt-4 p-3 bg-red-50 rounded-lg">
          <p className="text-sm text-red-800">
            ⚠️ Low attendance rate detected. Please ensure you attend your scheduled appointments.
          </p>
        </div>
      )}
    </div>
  );
};

export default AttendanceStats;
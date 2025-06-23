import React from 'react';
import { GitBranch, Star, Users, BookOpen } from 'lucide-react';

const CommunityStats = () => {
  const stats = [
    {
      icon: GitBranch,
      value: '50+',
      label: 'Proyek Open Source',
      description: 'Repositori aktif di GitHub',
      color: 'blue'
    },
    {
      icon: Star,
      value: '500+',
      label: 'GitHub Stars',
      description: 'Dukungan dari komunitas',
      color: 'yellow'
    },
    {
      icon: Users,
      value: '1000+',
      label: 'Anggota Komunitas',
      description: 'Developer dan enthusiast',
      color: 'green'
    },
    {
      icon: BookOpen,
      value: '100+',
      label: 'Tutorial Published',
      description: 'Panduan dan dokumentasi',
      color: 'purple'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      yellow: 'bg-yellow-100 text-yellow-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Komunitas yang Berkembang
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan developer Indonesia yang berkontribusi 
            pada ekosistem Raspberry Pi dan teknologi embedded
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg mb-4 ${getColorClasses(stat.color)}`}>
                <stat.icon size={32} />
              </div>
              <div className="font-bold text-3xl text-gray-900 mb-2">{stat.value}</div>
              <div className="font-semibold text-gray-900 mb-1">{stat.label}</div>
              <div className="text-sm text-gray-600">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityStats;
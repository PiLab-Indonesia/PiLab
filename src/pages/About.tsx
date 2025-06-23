import React from 'react';
import { Users, Target, Lightbulb, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Misi Kami',
      description: 'Mengembangkan solusi teknologi yang kuat, terukur, dan edukatif dengan Raspberry Pi untuk memajukan teknologi Indonesia.',
      color: 'blue'
    },
    {
      icon: Lightbulb,
      title: 'Inovasi',
      description: 'Mendorong inovasi dalam teknologi embedded dan IoT melalui kolaborasi komunitas dan pengembangan open source.',
      color: 'yellow'
    },
    {
      icon: Users,
      title: 'Komunitas',
      description: 'Membangun komunitas yang inklusif dan supportif untuk semua tingkat keahlian dalam teknologi Raspberry Pi.',
      color: 'green'
    },
    {
      icon: Heart,
      title: 'Edukasi',
      description: 'Menyediakan konten edukatif berkualitas tinggi dan workshop untuk meningkatkan literasi teknologi di Indonesia.',
      color: 'red'
    }
  ];

  const team = [
    {
      name: 'Ahmad Rizki',
      role: 'Founder & Lead Developer',
      description: 'Ahli dalam embedded systems dan IoT. Berpengalaman 8+ tahun dalam pengembangan Raspberry Pi.',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Sari Dewi',
      role: 'Community Manager',
      description: 'Mengelola komunitas dan mengorganisir workshop. Passionate dalam teknologi pendidikan.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Budi Santoso',
      role: 'Technical Writer',
      description: 'Menulis dokumentasi dan tutorial teknis. Ahli dalam computer vision dan machine learning.',
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      yellow: 'bg-yellow-100 text-yellow-600',
      green: 'bg-green-100 text-green-600',
      red: 'bg-red-100 text-red-600'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="py-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Tentang{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">
              Komunitas Kami
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Raspberry Pi Innovation Indonesia adalah komunitas teknologi yang terdiri dari pengembang, 
            insinyur, pendidik, dan penggemar teknologi dari seluruh Indonesia yang berfokus pada 
            pengembangan solusi dengan Raspberry Pi.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nilai & Tujuan Kami</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Komitmen kami dalam memajukan teknologi Indonesia melalui inovasi dan kolaborasi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg mb-4 ${getColorClasses(value.color)}`}>
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Tim Penggerak</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Orang-orang yang berdedikasi untuk memajukan komunitas Raspberry Pi Indonesia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">2019</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Tahun Didirikan</div>
              <div className="text-gray-600">Dimulai dari visi sederhana untuk memajukan teknologi Indonesia</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">50+</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Proyek Selesai</div>
              <div className="text-gray-600">Berbagai solusi teknologi yang telah dikembangkan</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-600 mb-2">1000+</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Anggota Komunitas</div>
              <div className="text-gray-600">Developer dan enthusiast dari seluruh Indonesia</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
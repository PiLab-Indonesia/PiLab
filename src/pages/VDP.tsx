import React from 'react';
import { Shield, AlertTriangle, Award, Users, CheckCircle, ExternalLink } from 'lucide-react';

const VDP = () => {
  const guidelines = [
    {
      icon: Shield,
      title: 'Keamanan Data',
      description: 'Jangan mengakses, memodifikasi, atau menghapus data yang bukan milik Anda',
      color: 'blue'
    },
    {
      icon: AlertTriangle,
      title: 'Tidak Mengganggu Layanan',
      description: 'Hindari melakukan testing yang dapat mengganggu operasional sistem',
      color: 'yellow'
    },
    {
      icon: Users,
      title: 'Privasi Pengguna',
      description: 'Hormati privasi pengguna dan jangan mengakses informasi pribadi',
      color: 'green'
    },
    {
      icon: CheckCircle,
      title: 'Laporan yang Bertanggung Jawab',
      description: 'Berikan detail yang cukup untuk reproduksi tanpa mengeksploitasi kerentanan',
      color: 'purple'
    }
  ];

  const scope = [
    'Aplikasi web utama (*.www.pi3.my.id',
    'API endpoints yang dipublikasikan',
    'Subdomain resmi organisasi',
    'Aplikasi mobile resmi (jika ada)'
  ];

  const outOfScope = [
    'Serangan social engineering',
    'Serangan physical access',
    'Denial of Service (DoS/DDoS)',
    'Spam atau phishing',
    'Kerentanan pada third-party services',
    'Self-XSS yang memerlukan interaksi pengguna'
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
      yellow: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400',
      green: 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400',
      purple: 'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 py-20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full mb-6">
            <Shield size={32} className="text-red-600 dark:text-red-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Vulnerability{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
              Disclosure Program
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Raspberry Pi Innovation Indonesia berkomitmen untuk menjaga keamanan sistem dan data pengguna. 
            Kami mengundang security researchers untuk melaporkan kerentanan keamanan secara bertanggung jawab.
          </p>
        </div>
      </section>

      {/* Guidelines Section */}
      <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Panduan Responsible Disclosure
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Ikuti panduan berikut untuk memastikan proses pelaporan yang aman dan bertanggung jawab
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {guidelines.map((guideline, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg mb-4 ${getColorClasses(guideline.color)}`}>
                  <guideline.icon size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{guideline.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{guideline.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scope Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* In Scope */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 transition-colors duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center mr-4">
                  <CheckCircle size={24} className="text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">In Scope</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Aset dan layanan berikut termasuk dalam program VDP kami:
              </p>
              <ul className="space-y-3">
                {scope.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle size={16} className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Out of Scope */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 transition-colors duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center mr-4">
                  <AlertTriangle size={24} className="text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Out of Scope</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Jenis testing dan kerentanan berikut tidak termasuk dalam program:
              </p>
              <ul className="space-y-3">
                {outOfScope.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <AlertTriangle size={16} className="text-red-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Severity Levels */}
      <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Tingkat Keparahan
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Kami mengklasifikasikan kerentanan berdasarkan tingkat dampak dan kemudahan eksploitasi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">C</span>
                </div>
                <h3 className="text-lg font-semibold text-red-800 dark:text-red-400 mb-2">Critical</h3>
                <p className="text-sm text-red-700 dark:text-red-300">
                  Remote code execution, SQL injection dengan akses admin
                </p>
              </div>
            </div>

            <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800 rounded-lg p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <h3 className="text-lg font-semibold text-orange-800 dark:text-orange-400 mb-2">High</h3>
                <p className="text-sm text-orange-700 dark:text-orange-300">
                  Privilege escalation, authentication bypass
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-400 mb-2">Medium</h3>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  XSS, CSRF, information disclosure
                </p>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">L</span>
                </div>
                <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-400 mb-2">Low</h3>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  Information leakage, minor configuration issues
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Report Form Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Laporkan Kerentanan
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              Gunakan form di bawah ini untuk melaporkan kerentanan keamanan. 
              Laporan Anda akan ditangani oleh tim keamanan kami melalui platform HackerOne.
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
              <Shield size={16} />
              <span>Powered by HackerOne</span>
              <a
                href="https://hackerone.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 inline-flex items-center"
              >
                <ExternalLink size={14} className="ml-1" />
              </a>
            </div>
          </div>

          {/* HackerOne Embedded Form */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 transition-colors duration-300">
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Submit Vulnerability Report
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Klik tombol di bawah ini untuk melaporkan kerentanan keamanan melalui platform HackerOne kami.
              </p>
            </div>
            
            <div className="text-center">
              <a
                href="https://hackerone.com/41fe3d65-9254-4f3f-92a5-dec8ea258554/embedded_submissions/new?locale=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
              >
                <Shield size={20} className="mr-2" />
                Report Vulnerability on HackerOne
                <ExternalLink size={16} className="ml-2" />
              </a>
              <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                Anda akan diarahkan ke platform HackerOne untuk melaporkan kerentanan
              </p>
            </div>
            
            {/* Alternative Contact Methods */}
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Metode Pelaporan Alternatif
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Email Terenkripsi</h5>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Untuk laporan yang sangat sensitif
                  </p>
                  <a
                    href="mailto:security@pi3.my.id"
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm"
                  >
                    security@pi3.my.id
                  </a>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-900 dark:text-white mb-2">PGP Key</h5>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Untuk komunikasi yang aman
                  </p>
                  <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm">
                    Download PGP Key
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Response Timeline */}
      <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Timeline Respons
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Komitmen kami dalam merespons laporan kerentanan keamanan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">24h</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Initial Response</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Konfirmasi penerimaan laporan dan assessment awal
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">7d</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Investigation</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Analisis mendalam dan verifikasi kerentanan
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600 dark:text-green-400">30d</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Resolution</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Implementasi fix dan koordinasi disclosure
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 dark:bg-yellow-900/20 rounded-full mb-6">
            <Award size={32} className="text-yellow-600 dark:text-yellow-400" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Penghargaan & Pengakuan
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Kami menghargai kontribusi security researchers dengan:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md transition-colors duration-300">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Hall of Fame</h3>
              <p className="text-gray-600 dark:text-gray-300">Pengakuan publik di website kami</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md transition-colors duration-300">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Certificate</h3>
              <p className="text-gray-600 dark:text-gray-300">Sertifikat digital untuk portfolio</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md transition-colors duration-300">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Swag</h3>
              <p className="text-gray-600 dark:text-gray-300">Merchandise eksklusif komunitas</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VDP;
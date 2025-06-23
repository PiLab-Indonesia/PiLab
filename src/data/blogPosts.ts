export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Memulai Proyek IoT dengan Raspberry Pi 4",
    excerpt: "Panduan lengkap untuk membangun sistem IoT pertama Anda menggunakan Raspberry Pi 4. Pelajari cara menghubungkan sensor dan mengirim data ke cloud.",
    content: `Internet of Things (IoT) telah menjadi salah satu teknologi yang paling menarik dalam beberapa tahun terakhir. Dengan Raspberry Pi 4, kita dapat dengan mudah membangun sistem IoT yang powerful dan cost-effective.

Dalam tutorial ini, kita akan membahas:

1. **Persiapan Hardware**
   - Raspberry Pi 4 Model B
   - MicroSD Card (minimal 16GB)
   - Sensor DHT22 untuk suhu dan kelembaban
   - Breadboard dan kabel jumper
   - LED dan resistor

2. **Setup Software**
   - Install Raspberry Pi OS
   - Update sistem dan install dependencies
   - Setup Python environment

3. **Koneksi Hardware**
   - Wiring diagram untuk sensor DHT22
   - Koneksi LED sebagai indikator
   - Testing koneksi

4. **Programming**
   - Membaca data dari sensor
   - Mengirim data ke cloud platform
   - Implementasi error handling

5. **Cloud Integration**
   - Setup ThingSpeak atau platform IoT lainnya
   - Konfigurasi API keys
   - Visualisasi data

Proyek ini akan memberikan Anda fondasi yang kuat untuk mengembangkan sistem IoT yang lebih kompleks. Mari kita mulai dengan persiapan hardware yang diperlukan.`,
    author: "Ahmad Rizki",
    date: "2024-01-15",
    category: "Tutorial",
    tags: ["IoT", "Raspberry Pi", "Python", "Sensor", "Cloud"],
    image: "https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800",
    readTime: "8 menit"
  },
  {
    id: 2,
    title: "Computer Vision dengan OpenCV di Raspberry Pi",
    excerpt: "Implementasi computer vision menggunakan OpenCV pada Raspberry Pi untuk deteksi objek real-time. Cocok untuk proyek keamanan dan monitoring.",
    content: `Computer Vision adalah salah satu aplikasi AI yang paling menarik dan praktis. Dengan Raspberry Pi dan OpenCV, kita dapat membuat sistem deteksi objek yang powerful.

Tutorial ini mencakup:

1. **Instalasi OpenCV**
   - Compile OpenCV dari source
   - Optimasi untuk Raspberry Pi
   - Testing instalasi

2. **Dasar Computer Vision**
   - Image processing fundamentals
   - Color space conversion
   - Edge detection dan filtering

3. **Object Detection**
   - Haar Cascade Classifiers
   - YOLO implementation
   - Custom object training

4. **Real-time Processing**
   - Camera integration
   - Performance optimization
   - Memory management

5. **Aplikasi Praktis**
   - Face detection system
   - Motion detection
   - Security monitoring

Proyek ini akan mengajarkan Anda cara mengimplementasikan computer vision yang efisien pada hardware terbatas seperti Raspberry Pi.`,
    author: "Budi Santoso",
    date: "2024-01-10",
    category: "Tutorial",
    tags: ["Computer Vision", "OpenCV", "AI", "Camera", "Detection"],
    image: "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800",
    readTime: "12 menit"
  },
  {
    id: 3,
    title: "Workshop Raspberry Pi untuk Pemula - Jakarta",
    excerpt: "Bergabunglah dengan workshop gratis kami di Jakarta. Pelajari dasar-dasar Raspberry Pi, GPIO programming, dan buat proyek pertama Anda.",
    content: `Kami dengan senang hati mengumumkan workshop Raspberry Pi untuk pemula yang akan diadakan di Jakarta!

**Detail Workshop:**

📅 **Tanggal:** 25 Februari 2024
🕘 **Waktu:** 09:00 - 17:00 WIB
📍 **Lokasi:** Universitas Indonesia, Depok
👥 **Kapasitas:** 50 peserta
💰 **Biaya:** GRATIS

**Materi yang akan dipelajari:**

1. **Pengenalan Raspberry Pi**
   - Sejarah dan perkembangan
   - Berbagai model dan spesifikasi
   - Perbandingan dengan microcontroller lain

2. **Setup dan Konfigurasi**
   - Install Raspberry Pi OS
   - Konfigurasi dasar sistem
   - Remote access setup

3. **GPIO Programming**
   - Pengenalan GPIO pins
   - Digital I/O operations
   - PWM dan analog input

4. **Proyek Hands-on**
   - LED blinking
   - Button input handling
   - Sensor reading
   - Simple automation project

**Yang perlu dibawa:**
- Laptop/notebook
- Raspberry Pi kit (akan disediakan untuk yang belum punya)
- Semangat belajar!

**Pendaftaran:**
Daftar melalui link yang akan dibagikan di channel Discord kami. Tempat terbatas, first come first served!`,
    author: "Sari Dewi",
    date: "2024-01-08",
    category: "Event",
    tags: ["Workshop", "Pemula", "Jakarta", "GPIO", "Hands-on"],
    image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
    readTime: "3 menit"
  },
  {
    id: 4,
    title: "Raspberry Pi 5 Resmi Dirilis - Review Lengkap",
    excerpt: "Review mendalam tentang Raspberry Pi 5 yang baru saja dirilis. Performa, fitur baru, dan perbandingan dengan generasi sebelumnya.",
    content: `Raspberry Pi Foundation telah resmi merilis Raspberry Pi 5, dan kami telah melakukan testing mendalam untuk memberikan review yang komprehensif.

**Spesifikasi Raspberry Pi 5:**

🔧 **Processor:** Broadcom BCM2712 quad-core Arm Cortex-A76 @ 2.4GHz
🧠 **RAM:** 4GB atau 8GB LPDDR4X-4267
📶 **Connectivity:** 
- Dual-band 802.11ac Wi-Fi
- Bluetooth 5.0 / Bluetooth Low Energy (BLE)
- Gigabit Ethernet

🔌 **I/O:**
- 2 × USB 3.0 ports
- 2 × USB 2.0 ports
- 2 × 4-lane MIPI camera/display transceivers
- PCIe 2.0 x1 interface
- Standard 40-pin GPIO header

**Peningkatan Performa:**

1. **CPU Performance:** 2-3x lebih cepat dari Pi 4
2. **GPU Performance:** Significant improvement untuk graphics
3. **I/O Throughput:** Faster storage dan network access
4. **Power Efficiency:** Better performance per watt

**Fitur Baru:**

- **PCIe Connector:** Untuk ekspansi storage dan peripherals
- **Improved Camera Interface:** Dual camera support
- **Better Thermal Management:** Improved heat dissipation
- **Power Button:** Built-in power management

**Perbandingan dengan Pi 4:**

| Feature | Pi 4 | Pi 5 |
|---------|------|------|
| CPU | 1.5GHz Cortex-A72 | 2.4GHz Cortex-A76 |
| RAM | Up to 8GB | Up to 8GB |
| USB 3.0 | 2 ports | 2 ports |
| PCIe | No | Yes |
| Price | $35-75 | $60-80 |

**Kesimpulan:**
Raspberry Pi 5 adalah upgrade yang signifikan dengan performa yang jauh lebih baik. Cocok untuk aplikasi yang membutuhkan processing power lebih tinggi.`,
    author: "Ahmad Rizki",
    date: "2024-01-05",
    category: "News",
    tags: ["Raspberry Pi 5", "Review", "Hardware", "Performance", "Comparison"],
    image: "https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=800",
    readTime: "6 menit"
  },
  {
    id: 5,
    title: "Membangun Home Automation dengan Raspberry Pi",
    excerpt: "Panduan step-by-step membangun sistem home automation menggunakan Raspberry Pi. Kontrol lampu, AC, dan perangkat rumah lainnya dari smartphone.",
    content: `Home automation telah menjadi tren yang semakin populer. Dengan Raspberry Pi, kita dapat membangun sistem home automation yang powerful dan cost-effective.

**Komponen yang Dibutuhkan:**

1. **Hardware:**
   - Raspberry Pi 4
   - Relay modules (4-channel)
   - DHT22 sensor (suhu & kelembaban)
   - PIR motion sensor
   - Camera module
   - Breadboard dan kabel jumper

2. **Software:**
   - Home Assistant
   - Node-RED
   - MQTT Broker
   - Custom Python scripts

**Arsitektur Sistem:**

\`\`\`
[Sensors] -> [Raspberry Pi] -> [MQTT] -> [Home Assistant] -> [Mobile App]
    |              |              |           |
[Actuators]   [Processing]   [Message]   [Dashboard]
\`\`\`

**Implementasi Step-by-Step:**

1. **Setup Raspberry Pi**
   - Install Raspberry Pi OS
   - Enable SSH dan VNC
   - Update sistem

2. **Install Home Assistant**
   - Docker installation
   - Configuration setup
   - Add-ons installation

3. **Sensor Integration**
   - DHT22 untuk monitoring suhu
   - PIR untuk deteksi gerakan
   - Camera untuk security

4. **Actuator Control**
   - Relay untuk kontrol lampu
   - IR blaster untuk AC
   - Smart switch integration

5. **Automation Rules**
   - Motion-triggered lighting
   - Temperature-based AC control
   - Security alerts

6. **Mobile Interface**
   - Home Assistant mobile app
   - Custom dashboard
   - Voice control integration

**Fitur yang Dapat Diimplementasikan:**

- 🏠 **Lighting Control:** Otomatis berdasarkan waktu dan occupancy
- 🌡️ **Climate Control:** Maintain suhu optimal
- 🔒 **Security System:** Motion detection dan alerts
- 📱 **Remote Access:** Kontrol dari mana saja
- 🔊 **Voice Control:** Integration dengan Google Assistant

**Tips Keamanan:**
- Gunakan VPN untuk remote access
- Regular security updates
- Strong authentication
- Network segmentation

Proyek ini akan memberikan Anda pengalaman hands-on dalam membangun IoT ecosystem yang terintegrasi.`,
    author: "Ahmad Rizki",
    date: "2024-01-03",
    category: "Project",
    tags: ["Home Automation", "IoT", "Home Assistant", "Smart Home", "MQTT"],
    image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
    readTime: "15 menit"
  },
  {
    id: 6,
    title: "Optimasi Performa Raspberry Pi untuk Aplikasi Real-time",
    excerpt: "Tips dan trik untuk mengoptimalkan performa Raspberry Pi agar dapat menjalankan aplikasi real-time dengan latency rendah.",
    content: `Raspberry Pi, meskipun powerful, memiliki keterbatasan dalam menjalankan aplikasi real-time. Artikel ini akan membahas berbagai teknik optimasi.

**Tantangan Real-time di Raspberry Pi:**

1. **Operating System Overhead**
2. **Memory Management**
3. **I/O Bottlenecks**
4. **Thermal Throttling**
5. **Power Management**

**Teknik Optimasi:**

1. **Kernel Optimization**
   \`\`\`bash
   # Install real-time kernel
   sudo apt install raspberrypi-kernel-rt
   
   # Configure kernel parameters
   echo 'kernel=kernel7l.img' >> /boot/config.txt
   \`\`\`

2. **CPU Governor Settings**
   \`\`\`bash
   # Set performance governor
   echo performance | sudo tee /sys/devices/system/cpu/cpu*/cpufreq/scaling_governor
   \`\`\`

3. **Memory Optimization**
   - Disable swap
   - Optimize GPU memory split
   - Use memory mapping untuk I/O

4. **I/O Optimization**
   - Use SSD instead of SD card
   - Optimize filesystem (ext4 vs f2fs)
   - Disable unnecessary services

5. **Application-level Optimization**
   - Use compiled languages (C/C++)
   - Implement proper threading
   - Optimize algorithms

**Benchmarking Tools:**

- **Latency Testing:** cyclictest
- **CPU Performance:** sysbench
- **I/O Performance:** iozone
- **Memory Bandwidth:** mbw

**Real-world Applications:**

1. **Audio Processing:** Low-latency audio dengan JACK
2. **Computer Vision:** Real-time image processing
3. **Industrial Control:** PLC-like applications
4. **Robotics:** Motor control dan sensor fusion

**Monitoring dan Debugging:**

\`\`\`python
import time
import psutil

def monitor_performance():
    while True:
        cpu_percent = psutil.cpu_percent()
        memory = psutil.virtual_memory()
        temp = get_cpu_temperature()
        
        print(f"CPU: {cpu_percent}%, RAM: {memory.percent}%, Temp: {temp}°C")
        time.sleep(1)
\`\`\`

Dengan implementasi teknik-teknik ini, Anda dapat meningkatkan performa Raspberry Pi secara signifikan untuk aplikasi real-time.`,
    author: "Budi Santoso",
    date: "2024-01-01",
    category: "Tutorial",
    tags: ["Performance", "Real-time", "Optimization", "Kernel", "Benchmarking"],
    image: "https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=800",
    readTime: "10 menit"
  }
];
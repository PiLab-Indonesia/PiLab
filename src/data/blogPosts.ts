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

## Apa yang Akan Kita Pelajari

Dalam tutorial ini, kita akan membahas langkah demi langkah untuk membangun sistem IoT sederhana namun fungsional.

### 1. Persiapan Hardware

**Komponen yang dibutuhkan:**
- Raspberry Pi 4 Model B (4GB RAM recommended)
- MicroSD Card (minimal 32GB, Class 10)
- Sensor DHT22 untuk suhu dan kelembaban
- Breadboard dan kabel jumper
- LED dan resistor 220Ω
- Power supply 5V 3A

### 2. Setup Software

**Langkah instalasi:**
1. Download dan install Raspberry Pi Imager
2. Flash Raspberry Pi OS ke SD card
3. Enable SSH dan I2C melalui raspi-config
4. Update sistem dan install dependencies

\`\`\`bash
sudo apt update && sudo apt upgrade -y
sudo apt install python3-pip python3-venv git -y
pip3 install adafruit-circuitpython-dht requests
\`\`\`

### 3. Wiring dan Koneksi

**Diagram koneksi DHT22:**
- VCC → 3.3V (Pin 1)
- Data → GPIO 4 (Pin 7)
- GND → Ground (Pin 6)

**LED Indikator:**
- Anode → GPIO 18 (Pin 12) melalui resistor 220Ω
- Cathode → Ground

### 4. Programming

Berikut adalah kode Python untuk membaca sensor dan mengirim data:

\`\`\`python
import time
import board
import adafruit_dht
import requests
import RPi.GPIO as GPIO

# Setup GPIO
GPIO.setmode(GPIO.BCM)
GPIO.setup(18, GPIO.OUT)  # LED pin

# Initialize DHT22 sensor
dht = adafruit_dht.DHT22(board.D4)

def read_sensor():
    try:
        temperature = dht.temperature
        humidity = dht.humidity
        return temperature, humidity
    except RuntimeError as e:
        print(f"Reading error: {e.args[0]}")
        return None, None

def send_to_cloud(temp, humidity):
    # ThingSpeak API endpoint
    api_key = "YOUR_API_KEY"
    url = f"https://api.thingspeak.com/update?api_key={api_key}&field1={temp}&field2={humidity}"
    
    try:
        response = requests.get(url)
        if response.status_code == 200:
            GPIO.output(18, GPIO.HIGH)  # Turn on LED
            time.sleep(0.5)
            GPIO.output(18, GPIO.LOW)   # Turn off LED
            return True
    except Exception as e:
        print(f"Error sending data: {e}")
    return False

# Main loop
while True:
    temp, humidity = read_sensor()
    if temp is not None and humidity is not None:
        print(f"Temperature: {temp:.1f}°C, Humidity: {humidity:.1f}%")
        send_to_cloud(temp, humidity)
    time.sleep(60)  # Send data every minute
\`\`\`

### 5. Cloud Integration

**Setup ThingSpeak:**
1. Buat akun di ThingSpeak.com
2. Buat channel baru dengan 2 fields (Temperature & Humidity)
3. Copy Write API Key ke kode Python
4. Konfigurasi visualisasi data

### Tips dan Troubleshooting

**Masalah Umum:**
- **Sensor tidak terbaca:** Periksa koneksi kabel dan pastikan DHT22 mendapat power yang cukup
- **Koneksi internet gagal:** Pastikan Raspberry Pi terhubung ke WiFi dan dapat mengakses internet
- **Data tidak muncul di cloud:** Verifikasi API key dan format URL

**Optimasi:**
- Gunakan try-catch untuk error handling
- Implementasi retry mechanism untuk koneksi yang gagal
- Tambahkan logging untuk debugging

## Kesimpulan

Proyek IoT sederhana ini memberikan fondasi yang kuat untuk pengembangan sistem yang lebih kompleks. Anda dapat mengembangkannya lebih lanjut dengan menambahkan sensor lain, implementasi database lokal, atau integrasi dengan platform IoT lainnya seperti AWS IoT atau Google Cloud IoT.

**Next Steps:**
- Tambahkan sensor lain (motion, light, pressure)
- Implementasi dashboard web lokal
- Setup alerts dan notifications
- Integrasi dengan home automation systems`,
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
    content: `Computer Vision adalah salah satu aplikasi AI yang paling menarik dan praktis. Dengan Raspberry Pi dan OpenCV, kita dapat membuat sistem deteksi objek yang powerful dengan budget terbatas.

## Mengapa Computer Vision di Raspberry Pi?

Raspberry Pi menawarkan platform yang ideal untuk eksperimen computer vision karena:
- **Cost-effective:** Harga terjangkau untuk pembelajaran dan prototyping
- **Portability:** Ukuran kecil dan konsumsi daya rendah
- **Community Support:** Dokumentasi dan tutorial yang lengkap
- **GPIO Integration:** Mudah diintegrasikan dengan sensor dan actuator

## Persiapan dan Instalasi

### Hardware Requirements

**Komponen yang dibutuhkan:**
- Raspberry Pi 4 (4GB RAM minimum untuk performa optimal)
- Camera Module V2 atau USB webcam
- MicroSD Card 64GB (Class 10)
- Cooling fan (recommended untuk processing intensif)

### Software Installation

**1. Update sistem dan install dependencies:**

\`\`\`bash
sudo apt update && sudo apt upgrade -y
sudo apt install build-essential cmake pkg-config libjpeg-dev libtiff5-dev libjasper-dev libpng-dev libavcodec-dev libavformat-dev libswscale-dev libv4l-dev libxvidcore-dev libx264-dev libfontconfig1-dev libcairo2-dev libgdk-pixbuf2.0-dev libpango1.0-dev libgtk2.0-dev libgtk-3-dev libatlas-base-dev gfortran libhdf5-dev libhdf5-serial-dev libhdf5-103 python3-pyqt5 python3-dev -y
\`\`\`

**2. Install OpenCV:**

\`\`\`bash
pip3 install opencv-python opencv-contrib-python
pip3 install numpy matplotlib pillow
\`\`\`

## Implementasi Dasar

### 1. Camera Setup dan Testing

\`\`\`python
import cv2
import numpy as np

def test_camera():
    # Initialize camera
    cap = cv2.VideoCapture(0)
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
    cap.set(cv2.CAP_PROP_FPS, 30)
    
    while True:
        ret, frame = cap.read()
        if not ret:
            break
            
        # Display frame
        cv2.imshow('Camera Test', frame)
        
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break
    
    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    test_camera()
\`\`\`

### 2. Face Detection dengan Haar Cascades

\`\`\`python
import cv2

class FaceDetector:
    def __init__(self):
        # Load pre-trained face cascade
        self.face_cascade = cv2.CascadeClassifier(
            cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
        )
        self.eye_cascade = cv2.CascadeClassifier(
            cv2.data.haarcascades + 'haarcascade_eye.xml'
        )
    
    def detect_faces(self, frame):
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        faces = self.face_cascade.detectMultiScale(
            gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30)
        )
        
        for (x, y, w, h) in faces:
            # Draw rectangle around face
            cv2.rectangle(frame, (x, y), (x+w, y+h), (255, 0, 0), 2)
            
            # Detect eyes in face region
            roi_gray = gray[y:y+h, x:x+w]
            roi_color = frame[y:y+h, x:x+w]
            eyes = self.eye_cascade.detectMultiScale(roi_gray)
            
            for (ex, ey, ew, eh) in eyes:
                cv2.rectangle(roi_color, (ex, ey), (ex+ew, ey+eh), (0, 255, 0), 2)
        
        return frame, len(faces)

def main():
    detector = FaceDetector()
    cap = cv2.VideoCapture(0)
    
    while True:
        ret, frame = cap.read()
        if not ret:
            break
        
        processed_frame, face_count = detector.detect_faces(frame)
        
        # Add face count text
        cv2.putText(processed_frame, f'Faces: {face_count}', 
                   (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
        
        cv2.imshow('Face Detection', processed_frame)
        
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break
    
    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    main()
\`\`\`

### 3. Motion Detection untuk Security System

\`\`\`python
import cv2
import datetime
import os

class MotionDetector:
    def __init__(self, threshold=25, min_area=500):
        self.threshold = threshold
        self.min_area = min_area
        self.background_subtractor = cv2.createBackgroundSubtractorMOG2(
            detectShadows=True
        )
        
        # Create directory for saving alerts
        self.alert_dir = "motion_alerts"
        os.makedirs(self.alert_dir, exist_ok=True)
    
    def detect_motion(self, frame):
        # Apply background subtraction
        fg_mask = self.background_subtractor.apply(frame)
        
        # Remove noise
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
        fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_OPEN, kernel)
        
        # Find contours
        contours, _ = cv2.findContours(
            fg_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE
        )
        
        motion_detected = False
        for contour in contours:
            if cv2.contourArea(contour) > self.min_area:
                motion_detected = True
                
                # Draw bounding box
                x, y, w, h = cv2.boundingRect(contour)
                cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 0, 255), 2)
                cv2.putText(frame, 'MOTION DETECTED', (x, y-10),
                           cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 255), 2)
        
        return frame, motion_detected, fg_mask
    
    def save_alert(self, frame):
        timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"{self.alert_dir}/motion_{timestamp}.jpg"
        cv2.imwrite(filename, frame)
        print(f"Motion alert saved: {filename}")

def main():
    detector = MotionDetector()
    cap = cv2.VideoCapture(0)
    
    print("Motion detection started. Press 'q' to quit.")
    
    while True:
        ret, frame = cap.read()
        if not ret:
            break
        
        processed_frame, motion_detected, mask = detector.detect_motion(frame)
        
        if motion_detected:
            detector.save_alert(processed_frame)
        
        # Display results
        cv2.imshow('Motion Detection', processed_frame)
        cv2.imshow('Motion Mask', mask)
        
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break
    
    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    main()
\`\`\`

## Optimasi Performa

### Tips untuk Raspberry Pi

**1. Reduce Frame Size:**
\`\`\`python
cap.set(cv2.CAP_PROP_FRAME_WIDTH, 320)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 240)
\`\`\`

**2. Skip Frames untuk Processing:**
\`\`\`python
frame_count = 0
process_every_n_frames = 3

while True:
    ret, frame = cap.read()
    frame_count += 1
    
    if frame_count % process_every_n_frames == 0:
        # Process frame
        processed_frame = detect_objects(frame)
    
    cv2.imshow('Video', frame)
\`\`\`

**3. Use Threading:**
\`\`\`python
import threading
from queue import Queue

def capture_frames(cap, frame_queue):
    while True:
        ret, frame = cap.read()
        if not frame_queue.full():
            frame_queue.put(frame)

def process_frames(frame_queue, result_queue):
    while True:
        if not frame_queue.empty():
            frame = frame_queue.get()
            processed = detect_objects(frame)
            result_queue.put(processed)
\`\`\`

## Aplikasi Praktis

### 1. Smart Security System
- Motion detection dengan email alerts
- Face recognition untuk access control
- Integration dengan GPIO untuk alarm

### 2. Object Counting
- People counter untuk retail analytics
- Vehicle counting untuk traffic monitoring
- Inventory management dengan barcode detection

### 3. Quality Control
- Defect detection dalam manufacturing
- Color sorting dan classification
- Automated inspection systems

## Troubleshooting

**Common Issues:**

1. **Low FPS:** Reduce frame size, skip frames, atau gunakan threading
2. **High CPU usage:** Optimize algorithms, reduce processing frequency
3. **Memory errors:** Monitor RAM usage, implement garbage collection
4. **Camera not detected:** Check camera connection, enable camera interface

## Kesimpulan

Computer vision di Raspberry Pi membuka banyak kemungkinan untuk aplikasi praktis. Meskipun ada keterbatasan performa, dengan optimasi yang tepat kita dapat membuat sistem yang efektif untuk berbagai use case.

**Resources untuk Belajar Lebih Lanjut:**
- OpenCV Documentation
- Raspberry Pi Foundation tutorials
- Computer Vision courses online
- GitHub repositories dengan contoh projects`,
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
    content: `Kami dengan senang hati mengumumkan workshop Raspberry Pi untuk pemula yang akan diadakan di Jakarta! Workshop ini dirancang khusus untuk mereka yang baru mengenal dunia Raspberry Pi dan ingin memulai journey mereka dalam embedded systems.

## Detail Workshop

### 📅 Informasi Acara

**Tanggal:** Sabtu, 25 Februari 2024  
**Waktu:** 09:00 - 17:00 WIB  
**Lokasi:** Auditorium Fakultas Teknik, Universitas Indonesia, Depok  
**Kapasitas:** 50 peserta (terbatas)  
**Biaya:** **GRATIS** 🎉

### 🎯 Target Peserta

Workshop ini cocok untuk:
- **Pemula** yang belum pernah menggunakan Raspberry Pi
- **Mahasiswa** teknik dan informatika
- **Hobbyist** yang tertarik dengan elektronika
- **Educator** yang ingin mengintegrasikan teknologi dalam pembelajaran
- **Professional** yang ingin eksplorasi IoT dan embedded systems

## Agenda Workshop

### Session 1: Pengenalan (09:00 - 10:30)

**Materi yang akan dibahas:**
- Sejarah dan evolusi Raspberry Pi
- Perbandingan berbagai model (Pi 3, Pi 4, Pi Zero)
- Aplikasi real-world dan use cases
- Ecosystem dan community support

**Hands-on Activity:**
- Unboxing dan identifikasi komponen
- Setup pertama kali
- Navigasi desktop environment

### Session 2: System Setup (10:45 - 12:00)

**Materi:**
- Install Raspberry Pi OS menggunakan Imager
- Konfigurasi dasar sistem
- Network setup (WiFi dan Ethernet)
- Remote access dengan SSH dan VNC
- Package management dengan apt

**Praktik:**
- Flash OS ke SD card
- First boot dan initial configuration
- Install essential software packages
- Setup remote access

### Session 3: GPIO Programming (13:00 - 14:30)

**Konsep yang dipelajari:**
- Pengenalan GPIO (General Purpose Input/Output)
- Digital I/O operations
- PWM (Pulse Width Modulation)
- Interfacing dengan LED, button, dan sensor dasar

**Project Hands-on:**
\`\`\`python
import RPi.GPIO as GPIO
import time

# LED Blinking Project
LED_PIN = 18
GPIO.setmode(GPIO.BCM)
GPIO.setup(LED_PIN, GPIO.OUT)

try:
    while True:
        GPIO.output(LED_PIN, GPIO.HIGH)
        time.sleep(1)
        GPIO.output(LED_PIN, GPIO.LOW)
        time.sleep(1)
except KeyboardInterrupt:
    GPIO.cleanup()
\`\`\`

### Session 4: Sensor Integration (14:45 - 16:00)

**Sensor yang akan digunakan:**
- DHT22 (Temperature & Humidity)
- Ultrasonic sensor (HC-SR04)
- Light sensor (LDR)
- Push buttons dan potentiometer

**Project: Simple Weather Station**
\`\`\`python
import Adafruit_DHT
import time

sensor = Adafruit_DHT.DHT22
pin = 4

while True:
    humidity, temperature = Adafruit_DHT.read_retry(sensor, pin)
    if humidity is not None and temperature is not None:
        print(f'Temp: {temperature:.1f}°C  Humidity: {humidity:.1f}%')
    else:
        print('Failed to get reading')
    time.sleep(2)
\`\`\`

### Session 5: Final Project (16:15 - 17:00)

**Project: Smart Home Prototype**
Peserta akan membuat prototype sederhana yang menggabungkan:
- Sensor monitoring (suhu, cahaya)
- LED indicators
- Button controls
- Basic automation logic

## Yang Akan Anda Dapatkan

### 🎁 Kit Workshop (Gratis!)

Setiap peserta akan mendapatkan:
- Raspberry Pi 4 Starter Kit (pinjaman selama workshop)
- Breadboard dan jumper wires
- Sensor kit (DHT22, LED, resistors, buttons)
- MicroSD card dengan OS pre-installed
- Printed manual dan cheat sheet

### 📚 Learning Materials

- **Digital handbook** dengan semua materi workshop
- **Code samples** dan project templates
- **Video recordings** untuk review di rumah
- **Certificate of completion**
- **Access ke private Discord channel** untuk follow-up questions

### 🤝 Networking Opportunities

- Bertemu dengan fellow enthusiasts
- Connect dengan mentor dan expert
- Join komunitas Raspberry Pi Indonesia
- Akses ke future workshops dan events

## Persyaratan dan Persiapan

### Yang Perlu Dibawa

**Wajib:**
- Laptop/notebook dengan port USB
- Charger laptop
- Notebook dan alat tulis
- Semangat belajar! 🚀

**Optional:**
- Power bank (jika ada)
- Kamera untuk dokumentasi
- Business cards untuk networking

### Pre-Workshop Preparation

**Recommended (tapi tidak wajib):**
1. Install Raspberry Pi Imager di laptop
2. Baca basic Linux commands
3. Familiar dengan Python basics
4. Join Discord server komunitas

## Instruktur dan Mentor

### 👨‍🏫 Lead Instructor: Ahmad Rizki
- 8+ tahun experience dengan Raspberry Pi
- IoT consultant dan embedded systems expert
- Author dari 20+ tutorial Raspberry Pi
- Active contributor di open source projects

### 👩‍🏫 Co-Instructor: Sari Dewi
- Community manager Raspberry Pi Indonesia
- Background dalam education technology
- Expert dalam workshop facilitation
- Passionate tentang inclusive tech education

### 🤝 Volunteer Mentors
Tim volunteer dari komunitas yang akan membantu peserta secara individual selama hands-on sessions.

## Pendaftaran

### 📝 Cara Mendaftar

1. **Join Discord server** kami: [link akan dibagikan]
2. **Fill registration form** yang akan di-pin di channel #announcements
3. **Konfirmasi kehadiran** maksimal 3 hari sebelum event
4. **Dapatkan confirmation email** dengan detail lokasi dan parking

### ⚠️ Important Notes

- **First come, first served** - hanya 50 slot tersedia
- **Konfirmasi kehadiran wajib** untuk memastikan kit tersedia
- **Cancellation policy:** notify minimal 24 jam sebelumnya
- **Backup list** akan diaktifkan jika ada yang cancel

## FAQ

### Q: Apakah saya perlu pengalaman programming sebelumnya?
**A:** Tidak wajib! Workshop ini dirancang untuk complete beginners. Basic familiarity dengan komputer sudah cukup.

### Q: Apakah kit bisa dibawa pulang?
**A:** Kit adalah pinjaman untuk workshop. Tapi kami akan provide discount code untuk pembelian kit pribadi.

### Q: Bagaimana jika saya tidak bisa hadir setelah daftar?
**A:** Please notify kami minimal 24 jam sebelumnya agar slot bisa diberikan ke waiting list.

### Q: Apakah ada workshop lanjutan?
**A:** Ya! Kami regularly mengadakan intermediate dan advanced workshops. Priority registration untuk alumni.

## Contact Information

**Questions?** Reach out melalui:
- **Discord:** @workshop-organizer
- **Email:** workshop@raspberrypi-indonesia.org
- **WhatsApp:** +62-xxx-xxxx-xxxx (workshop hotline)

## Sponsor dan Partner

Workshop ini dimungkinkan berkat dukungan dari:
- **Universitas Indonesia** - venue dan facilities
- **Local electronics stores** - hardware sponsorship
- **Tech communities** - volunteer support
- **Industry partners** - expertise dan mentorship

---

**Jangan lewatkan kesempatan emas ini untuk memulai journey Anda dengan Raspberry Pi!** 

Slot terbatas dan pengalaman kami menunjukkan workshop selalu full booked. Daftar sekarang dan bergabung dengan komunitas maker Indonesia! 🇮🇩

**#RaspberryPi #Workshop #Jakarta #TechEducation #MakerCommunity**`,
    author: "Sari Dewi",
    date: "2024-01-08",
    category: "Event",
    tags: ["Workshop", "Pemula", "Jakarta", "GPIO", "Hands-on"],
    image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
    readTime: "5 menit"
  },
  {
    id: 4,
    title: "Raspberry Pi 5 Resmi Dirilis - Review Lengkap",
    excerpt: "Review mendalam tentang Raspberry Pi 5 yang baru saja dirilis. Performa, fitur baru, dan perbandingan dengan generasi sebelumnya.",
    content: `Raspberry Pi Foundation telah resmi merilis Raspberry Pi 5, dan setelah melakukan testing mendalam selama beberapa minggu, kami siap memberikan review yang komprehensif tentang single-board computer terbaru ini.

## Spesifikasi Teknis Raspberry Pi 5

### 🔧 Processor dan Memory

**CPU:** Broadcom BCM2712 quad-core Arm Cortex-A76 @ 2.4GHz
- Architecture: 64-bit ARMv8-A
- Manufacturing process: 16nm
- L2 Cache: 512KB per core
- L3 Cache: 2MB shared

**Memory:** 
- 4GB atau 8GB LPDDR4X-4267 SDRAM
- Memory bandwidth: 17.1 GB/s (significant improvement dari Pi 4)

### 📶 Connectivity dan I/O

**Wireless:**
- Dual-band 802.11ac Wi-Fi (2.4GHz dan 5GHz)
- Bluetooth 5.0 / Bluetooth Low Energy (BLE)
- Improved antenna design untuk better signal strength

**Wired Networking:**
- Gigabit Ethernet dengan PoE+ support (dengan HAT tambahan)
- USB-C power input dengan smart power management

**USB Ports:**
- 2 × USB 3.0 ports (5 Gbps)
- 2 × USB 2.0 ports
- Improved power delivery untuk high-power devices

**Display dan Camera:**
- 2 × 4-lane MIPI camera/display transceivers
- Support untuk dual 4K displays @ 60fps
- HDMI 2.1 dengan HDR support

**New Features:**
- **PCIe 2.0 x1 interface** untuk storage expansion
- **Real-time clock (RTC)** dengan battery backup
- **Power button** dengan graceful shutdown
- **Improved GPIO** dengan better ESD protection

## Benchmark dan Performance Testing

### CPU Performance

Kami melakukan comprehensive testing menggunakan berbagai benchmark tools:

**Geekbench 5 Results:**
- Single-core: ~1,100 points (vs Pi 4: ~350)
- Multi-core: ~2,800 points (vs Pi 4: ~950)
- **Performance improvement: 3x faster** dalam single-core tasks

**Sysbench CPU Test:**
\`\`\`bash
# Pi 5 Results
sysbench cpu --cpu-max-prime=20000 --threads=4 run
Total time: 8.2s

# Pi 4 Results (comparison)
Total time: 24.7s
# Pi 5 is 3x faster in CPU-intensive tasks
\`\`\`

### Memory Performance

**Memory Bandwidth Test:**
\`\`\`bash
# Using mbw (memory bandwidth benchmark)
mbw 100

Pi 5 Results:
- MEMCPY: 6,800 MB/s
- DUMB: 7,200 MB/s
- MCBLOCK: 7,100 MB/s

Pi 4 Results (comparison):
- MEMCPY: 3,200 MB/s
- DUMB: 3,400 MB/s  
- MCBLOCK: 3,300 MB/s
\`\`\`

**Result:** Pi 5 memiliki memory bandwidth 2x lebih tinggi dari Pi 4.

### GPU Performance

**GPU Compute Test:**
- VideoCore VII GPU dengan significant improvements
- OpenGL ES 3.1 support
- Vulkan API support (experimental)
- Hardware video decode: H.264, H.265 (HEVC) up to 4K60
- Hardware video encode: H.264 up to 1080p30

**Real-world test - 4K video playback:**
- Pi 5: Smooth 4K60 playback dengan <5% CPU usage
- Pi 4: Stuttering pada 4K, high CPU usage

### Storage Performance

**PCIe NVMe SSD vs MicroSD:**

\`\`\`bash
# Sequential Read/Write Test (using dd)

MicroSD (SanDisk Extreme 128GB):
- Read: 95 MB/s
- Write: 85 MB/s

NVMe SSD via PCIe (Samsung 980):
- Read: 450 MB/s
- Write: 380 MB/s
\`\`\`

**Boot time comparison:**
- Pi 5 + MicroSD: 28 seconds
- Pi 5 + NVMe SSD: 12 seconds
- Pi 4 + MicroSD: 45 seconds

## Perbandingan Detail: Pi 5 vs Pi 4

| Feature | Raspberry Pi 4 | Raspberry Pi 5 | Improvement |
|---------|----------------|----------------|-------------|
| **CPU** | Cortex-A72 1.5GHz | Cortex-A76 2.4GHz | 3x faster |
| **RAM** | Up to 8GB LPDDR4 | Up to 8GB LPDDR4X | 2x bandwidth |
| **GPU** | VideoCore VI | VideoCore VII | Better graphics |
| **USB** | USB 3.0 x2, USB 2.0 x2 | Same ports, better power | Improved |
| **Display** | Dual 4K30 | Dual 4K60 | 2x refresh rate |
| **PCIe** | No | PCIe 2.0 x1 | New feature |
| **RTC** | No | Yes with battery | New feature |
| **Power** | USB-C 3A | USB-C 5A | Better power mgmt |
| **Price** | $35-75 | $60-80 | Slight increase |

## Real-World Applications Testing

### 1. Home Assistant Performance

**Setup:** Home Assistant OS dengan 50+ devices

**Pi 4 Performance:**
- Boot time: 3 minutes
- Dashboard load: 4-6 seconds
- Automation response: 1-2 seconds
- CPU usage: 60-80% during peak

**Pi 5 Performance:**
- Boot time: 1.5 minutes
- Dashboard load: 1-2 seconds  
- Automation response: <1 second
- CPU usage: 20-40% during peak

### 2. Computer Vision Workload

**Test:** Real-time object detection dengan OpenCV + YOLO

\`\`\`python
# Performance comparison
import cv2
import time

# Pi 4: 5-8 FPS at 640x480
# Pi 5: 15-20 FPS at 640x480
# Pi 5: 8-12 FPS at 1080p (Pi 4 can't handle this smoothly)
\`\`\`

### 3. Docker Container Performance

**Test:** Running multiple Docker containers

**Pi 4:** 
- 3-4 containers before performance degradation
- High memory pressure
- Slow container startup

**Pi 5:**
- 8-10 containers running smoothly
- Better memory management
- 2x faster container startup

## Power Consumption Analysis

**Idle Power Consumption:**
- Pi 4: 3.4W
- Pi 5: 3.7W (slight increase due to more powerful components)

**Under Load:**
- Pi 4: 7.2W (with CPU stress test)
- Pi 5: 8.5W (with CPU stress test)

**Efficiency:**
Meskipun Pi 5 mengonsumsi power sedikit lebih tinggi, performance per watt jauh lebih baik:
- Pi 4: 132 Geekbench points per watt
- Pi 5: 329 Geekbench points per watt
- **2.5x more efficient**

## Thermal Performance

**Temperature Testing (Ambient 25°C):**

**Without Heatsink:**
- Pi 4: 65°C idle, 85°C under load (throttling occurs)
- Pi 5: 55°C idle, 75°C under load (no throttling)

**With Official Heatsink:**
- Pi 4: 45°C idle, 65°C under load
- Pi 5: 40°C idle, 58°C under load

**Conclusion:** Pi 5 memiliki thermal management yang lebih baik meskipun performa lebih tinggi.

## Compatibility dan Ecosystem

### Hardware Compatibility

**Good News:**
- Semua HATs untuk Pi 4 compatible dengan Pi 5
- GPIO pinout tetap sama (40-pin)
- Camera dan display connectors unchanged
- Case compatibility (dengan minor modifications)

**New Considerations:**
- Power requirement lebih tinggi (5A recommended vs 3A)
- PCIe connector membutuhkan space tambahan
- Some cases mungkin perlu modification untuk airflow

### Software Compatibility

**Operating Systems:**
- Raspberry Pi OS (64-bit recommended)
- Ubuntu 23.10+ dengan Pi 5 support
- Other distros sedang update untuk full support

**Docker dan Containers:**
- Excellent performance improvement
- Better memory management
- Faster image pulls dan builds

## Use Cases dan Recommendations

### 🎯 Perfect for Pi 5:

**High-Performance Applications:**
- AI/ML inference dengan TensorFlow Lite
- Computer vision projects
- Home automation hubs
- Media servers dengan 4K transcoding
- Development workstations
- IoT gateways dengan heavy processing

**Example Project - AI Security Camera:**
\`\`\`python
# Pi 5 can handle real-time AI inference
import cv2
from tensorflow import lite

# Load AI model
interpreter = lite.Interpreter('model.tflite')
interpreter.allocate_tensors()

# Process 1080p video stream in real-time
cap = cv2.VideoCapture(0)
cap.set(cv2.CAP_PROP_FRAME_WIDTH, 1920)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 1080)

while True:
    ret, frame = cap.read()
    # AI inference runs smoothly at 15+ FPS
    results = run_inference(frame)
    display_results(frame, results)
\`\`\`

### 🤔 Stick with Pi 4 for:

- Simple IoT sensors
- Basic automation
- Learning projects
- Budget-constrained applications
- Battery-powered projects (lower power consumption)

## Pricing dan Availability

**Official Pricing:**
- Pi 5 4GB: $60 USD
- Pi 5 8GB: $80 USD

**Availability di Indonesia:**
- Official distributors: Available dengan slight markup
- Local electronics stores: Gradually stocking
- Online marketplaces: Premium pricing initially

**Value Proposition:**
Meskipun harga naik ~$25 dari Pi 4, performance improvement yang signifikan membuatnya worth the investment untuk most use cases.

## Kesimpulan dan Rekomendasi

### ⭐ Rating: 9/10

**Pros:**
- ✅ Massive performance improvement (3x CPU, 2x memory bandwidth)
- ✅ Better thermal management
- ✅ PCIe expansion capability
- ✅ Dual 4K60 display support
- ✅ Improved power management
- ✅ Excellent backward compatibility

**Cons:**
- ❌ Higher power consumption
- ❌ Price increase (though justified)
- ❌ Limited initial availability
- ❌ Some software still optimizing for new hardware

### 🎯 Who Should Upgrade?

**Immediate Upgrade:**
- Developers working on performance-intensive projects
- Home automation enthusiasts dengan complex setups
- AI/ML practitioners
- Content creators needing 4K capabilities

**Can Wait:**
- Casual hobbyists dengan simple projects
- Educational users (Pi 4 masih excellent untuk learning)
- Budget-conscious makers

### 🔮 Future Outlook

Raspberry Pi 5 sets a new standard untuk single-board computers. Dengan performance yang mendekati entry-level desktop computers, ini membuka possibilities untuk applications yang sebelumnya tidak feasible di Pi.

**Expected Impact:**
- More complex IoT deployments
- Edge AI applications
- Professional development use cases
- Educational institutions upgrading curricula

**Community Response:**
Early feedback dari komunitas sangat positif, dengan many developers already porting projects dan optimizing untuk Pi 5's capabilities.

---

**Bottom Line:** Raspberry Pi 5 adalah upgrade yang sangat signifikan yang worth the investment untuk most serious applications. Performance improvements yang dramatic membuatnya suitable untuk use cases yang sebelumnya membutuhkan more expensive hardware.

Apakah Anda planning untuk upgrade ke Pi 5? Share pengalaman dan use case Anda di comments! 🚀`,
    author: "Ahmad Rizki",
    date: "2024-01-05",
    category: "News",
    tags: ["Raspberry Pi 5", "Review", "Hardware", "Performance", "Comparison"],
    image: "https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=800",
    readTime: "10 menit"
  },
  {
    id: 5,
    title: "Membangun Home Automation dengan Raspberry Pi",
    excerpt: "Panduan step-by-step membangun sistem home automation menggunakan Raspberry Pi. Kontrol lampu, AC, dan perangkat rumah lainnya dari smartphone.",
    content: `Home automation telah menjadi tren yang semakin populer, terutama dengan meningkatnya kesadaran akan efisiensi energi dan kenyamanan hidup. Dengan Raspberry Pi, kita dapat membangun sistem home automation yang powerful, customizable, dan cost-effective tanpa bergantung pada vendor-specific solutions.

## Mengapa Memilih Raspberry Pi untuk Home Automation?

### Keuntungan Raspberry Pi

**Cost-Effective:**
- Total cost sistem <$200 untuk basic setup
- Tidak ada monthly subscription fees
- Open source software ecosystem

**Flexibility:**
- Full control atas sistem
- Customizable sesuai kebutuhan
- Integration dengan berbagai protocols
- Expandable dengan mudah

**Privacy:**
- Data tetap di local network
- Tidak ada cloud dependency
- Full control atas privacy settings

**Learning Opportunity:**
- Hands-on experience dengan IoT
- Programming skills development
- Understanding networking dan protocols

## Arsitektur Sistem

### High-Level Architecture

\`\`\`
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Mobile App    │◄──►│  Home Assistant  │◄──►│   Raspberry Pi  │
│   Dashboard     │    │    (Frontend)    │    │   (Controller)  │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                ▲                        ▲
                                │                        │
                       ┌────────▼────────┐    ┌─────────▼─────────┐
                       │  MQTT Broker    │    │   GPIO/Sensors    │
                       │  (Mosquitto)    │    │   Relay Modules   │
                       └─────────────────┘    └───────────────────┘
                                ▲                        ▲
                                │                        │
                       ┌────────▼────────┐    ┌─────────▼─────────┐
                       │  Smart Devices  │    │  Physical Devices │
                       │  (WiFi/Zigbee)  │    │  (Lights, Fans)   │
                       └─────────────────┘    └───────────────────┘
\`\`\`

### Communication Protocols

**MQTT (Message Queuing Telemetry Transport):**
- Lightweight messaging protocol
- Perfect untuk IoT devices
- Reliable message delivery
- Low bandwidth usage

**HTTP/REST API:**
- Web-based control interface
- Easy integration dengan mobile apps
- Standard web technologies

**GPIO (General Purpose Input/Output):**
- Direct hardware control
- Real-time response
- Reliable untuk critical functions

## Hardware Requirements

### Core Components

**Raspberry Pi Setup:**
- Raspberry Pi 4 (4GB RAM recommended)
- 32GB MicroSD Card (Class 10)
- Official Pi 4 Power Supply (5V 3A)
- Ethernet cable atau WiFi dongle
- Case dengan cooling fan

**Control Modules:**
- 8-Channel Relay Module (5V)
- DHT22 Temperature/Humidity Sensor
- PIR Motion Sensor
- MQ-2 Gas/Smoke Sensor
- 0.96" OLED Display (optional)

**Smart Devices:**
- Smart switches (Sonoff, Shelly)
- Smart bulbs (Philips Hue, LIFX)
- Smart plugs
- IP cameras
- Smart thermostats

### Wiring Diagram

\`\`\`
Raspberry Pi 4 GPIO Pinout:
                    3V3  (1) (2)  5V
               GPIO2/SDA  (3) (4)  5V
               GPIO3/SCL  (5) (6)  GND
                   GPIO4  (7) (8)  GPIO14/TXD
                     GND  (9) (10) GPIO15/RXD
                  GPIO17 (11) (12) GPIO18
                  GPIO27 (13) (14) GND
                  GPIO22 (15) (16) GPIO23
                     3V3 (17) (18) GPIO24
              GPIO10/MOSI (19) (20) GND
               GPIO9/MISO (21) (22) GPIO25
              GPIO11/SCLK (23) (24) GPIO8/CE0
                     GND (25) (26) GPIO7/CE1
                   GPIO0 (27) (28) GPIO1
                   GPIO5 (29) (30) GND
                   GPIO6 (31) (32) GPIO12
                  GPIO13 (33) (34) GND
                  GPIO19 (35) (36) GPIO16
                  GPIO26 (37) (38) GPIO20
                     GND (39) (40) GPIO21

Relay Module Connections:
- VCC → 5V (Pin 2)
- GND → GND (Pin 6)
- IN1 → GPIO17 (Pin 11) - Living Room Light
- IN2 → GPIO18 (Pin 12) - Bedroom Light
- IN3 → GPIO27 (Pin 13) - Kitchen Light
- IN4 → GPIO22 (Pin 15) - Bathroom Fan
- IN5 → GPIO23 (Pin 16) - AC Control
- IN6 → GPIO24 (Pin 18) - Water Heater
- IN7 → GPIO25 (Pin 22) - Garden Light
- IN8 → GPIO8 (Pin 24)  - Spare

DHT22 Sensor:
- VCC → 3.3V (Pin 1)
- Data → GPIO4 (Pin 7)
- GND → GND (Pin 9)

PIR Motion Sensor:
- VCC → 5V (Pin 4)
- OUT → GPIO14 (Pin 8)
- GND → GND (Pin 14)
\`\`\`

## Software Installation dan Setup

### 1. Raspberry Pi OS Setup

\`\`\`bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install essential packages
sudo apt install -y python3-pip python3-venv git curl wget

# Enable GPIO dan I2C
sudo raspi-config
# Navigate to: Interfacing Options → Enable I2C, SPI, GPIO
\`\`\`

### 2. Home Assistant Installation

**Method 1: Docker Installation (Recommended)**

\`\`\`bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker pi

# Install Docker Compose
sudo pip3 install docker-compose

# Create Home Assistant directory
mkdir ~/homeassistant
cd ~/homeassistant

# Create docker-compose.yml
cat > docker-compose.yml << EOF
version: '3'
services:
  homeassistant:
    container_name: homeassistant
    image: "ghcr.io/home-assistant/home-assistant:stable"
    volumes:
      - ./config:/config
      - /etc/localtime:/etc/localtime:ro
    restart: unless-stopped
    privileged: true
    network_mode: host
    
  mosquitto:
    container_name: mosquitto
    image: eclipse-mosquitto:latest
    restart: unless-stopped
    ports:
      - "1883:1883"
      - "9001:9001"
    volumes:
      - ./mosquitto/config:/mosquitto/config
      - ./mosquitto/data:/mosquitto/data
      - ./mosquitto/log:/mosquitto/log
EOF

# Start services
docker-compose up -d
\`\`\`

**Method 2: Home Assistant OS (Alternative)**

\`\`\`bash
# Download dan flash Home Assistant OS image
wget https://github.com/home-assistant/operating-system/releases/download/9.5/haos_rpi4-64-9.5.img.xz

# Flash ke SD card menggunakan Raspberry Pi Imager
# Boot Pi dengan SD card baru
# Access via http://homeassistant.local:8123
\`\`\`

### 3. MQTT Broker Setup

\`\`\`bash
# Create Mosquitto config
mkdir -p ~/homeassistant/mosquitto/config
cat > ~/homeassistant/mosquitto/config/mosquitto.conf << EOF
persistence true
persistence_location /mosquitto/data/
log_dest file /mosquitto/log/mosquitto.log
listener 1883
allow_anonymous true

# WebSocket support
listener 9001
protocol websockets
EOF

# Restart mosquitto container
docker-compose restart mosquitto
\`\`\`

## Programming dan Configuration

### 1. GPIO Control Script

\`\`\`python
# gpio_controller.py
import RPi.GPIO as GPIO
import time
import json
import paho.mqtt.client as mqtt
from datetime import datetime

class GPIOController:
    def __init__(self):
        # GPIO Setup
        GPIO.setmode(GPIO.BCM)
        GPIO.setwarnings(False)
        
        # Define relay pins
        self.relay_pins = {
            'living_room_light': 17,
            'bedroom_light': 18,
            'kitchen_light': 27,
            'bathroom_fan': 22,
            'ac_control': 23,
            'water_heater': 24,
            'garden_light': 25,
            'spare': 8
        }
        
        # Setup relay pins as outputs
        for pin in self.relay_pins.values():
            GPIO.setup(pin, GPIO.OUT)
            GPIO.output(pin, GPIO.HIGH)  # Relay OFF (active low)
        
        # Setup sensor pins
        self.motion_pin = 14
        GPIO.setup(self.motion_pin, GPIO.IN)
        
        # MQTT Setup
        self.mqtt_client = mqtt.Client()
        self.mqtt_client.on_connect = self.on_mqtt_connect
        self.mqtt_client.on_message = self.on_mqtt_message
        self.mqtt_client.connect("localhost", 1883, 60)
        
        print("GPIO Controller initialized")
    
    def on_mqtt_connect(self, client, userdata, flags, rc):
        print(f"MQTT Connected with result code {rc}")
        # Subscribe to control topics
        for device in self.relay_pins.keys():
            client.subscribe(f"homeassistant/{device}/set")
    
    def on_mqtt_message(self, client, userdata, msg):
        try:
            topic_parts = msg.topic.split('/')
            device = topic_parts[1]
            command = msg.payload.decode()
            
            if device in self.relay_pins:
                self.control_relay(device, command)
                
        except Exception as e:
            print(f"Error processing MQTT message: {e}")
    
    def control_relay(self, device, state):
        pin = self.relay_pins[device]
        if state.lower() == 'on':
            GPIO.output(pin, GPIO.LOW)  # Relay ON
            print(f"{device} turned ON")
        elif state.lower() == 'off':
            GPIO.output(pin, GPIO.HIGH)  # Relay OFF
            print(f"{device} turned OFF")
        
        # Publish state back to MQTT
        self.mqtt_client.publish(f"homeassistant/{device}/state", state)
    
    def read_motion_sensor(self):
        return GPIO.input(self.motion_pin)
    
    def run(self):
        try:
            self.mqtt_client.loop_start()
            
            while True:
                # Check motion sensor
                motion = self.read_motion_sensor()
                if motion:
                    self.mqtt_client.publish("homeassistant/motion/state", "detected")
                    print("Motion detected!")
                
                time.sleep(0.1)
                
        except KeyboardInterrupt:
            print("Shutting down...")
            GPIO.cleanup()
            self.mqtt_client.loop_stop()

if __name__ == "__main__":
    controller = GPIOController()
    controller.run()
\`\`\`

### 2. Sensor Reading Script

\`\`\`python
# sensor_reader.py
import Adafruit_DHT
import time
import json
import paho.mqtt.client as mqtt
from datetime import datetime

class SensorReader:
    def __init__(self):
        # DHT22 setup
        self.dht_sensor = Adafruit_DHT.DHT22
        self.dht_pin = 4
        
        # MQTT setup
        self.mqtt_client = mqtt.Client()
        self.mqtt_client.connect("localhost", 1883, 60)
        
        print("Sensor Reader initialized")
    
    def read_dht22(self):
        humidity, temperature = Adafruit_DHT.read_retry(self.dht_sensor, self.dht_pin)
        if humidity is not None and temperature is not None:
            return {
                'temperature': round(temperature, 1),
                'humidity': round(humidity, 1),
                'timestamp': datetime.now().isoformat()
            }
        return None
    
    def publish_sensor_data(self):
        # Read DHT22
        dht_data = self.read_dht22()
        if dht_data:
            self.mqtt_client.publish("homeassistant/climate/temperature", dht_data['temperature'])
            self.mqtt_client.publish("homeassistant/climate/humidity", dht_data['humidity'])
            print(f"Published: Temp={dht_data['temperature']}°C, Humidity={dht_data['humidity']}%")
    
    def run(self):
        try:
            while True:
                self.publish_sensor_data()
                time.sleep(30)  # Read every 30 seconds
                
        except KeyboardInterrupt:
            print("Sensor reader stopped")

if __name__ == "__main__":
    reader = SensorReader()
    reader.run()
\`\`\`

### 3. Home Assistant Configuration

\`\`\`yaml
# configuration.yaml
homeassistant:
  name: Smart Home
  latitude: -6.2088
  longitude: 106.8456
  elevation: 8
  unit_system: metric
  time_zone: Asia/Jakarta

# Enable frontend
frontend:
  themes: !include_dir_merge_named themes

# Enable configuration UI
config:

# Enable mobile app
mobile_app:

# MQTT Configuration
mqtt:
  broker: localhost
  port: 1883
  discovery: true
  discovery_prefix: homeassistant

# Lights
light:
  - platform: mqtt
    name: "Living Room Light"
    command_topic: "homeassistant/living_room_light/set"
    state_topic: "homeassistant/living_room_light/state"
    payload_on: "on"
    payload_off: "off"
    
  - platform: mqtt
    name: "Bedroom Light"
    command_topic: "homeassistant/bedroom_light/set"
    state_topic: "homeassistant/bedroom_light/state"
    payload_on: "on"
    payload_off: "off"
    
  - platform: mqtt
    name: "Kitchen Light"
    command_topic: "homeassistant/kitchen_light/set"
    state_topic: "homeassistant/kitchen_light/state"
    payload_on: "on"
    payload_off: "off"

# Switches
switch:
  - platform: mqtt
    name: "Bathroom Fan"
    command_topic: "homeassistant/bathroom_fan/set"
    state_topic: "homeassistant/bathroom_fan/state"
    payload_on: "on"
    payload_off: "off"
    
  - platform: mqtt
    name: "Water Heater"
    command_topic: "homeassistant/water_heater/set"
    state_topic: "homeassistant/water_heater/state"
    payload_on: "on"
    payload_off: "off"

# Sensors
sensor:
  - platform: mqtt
    name: "Living Room Temperature"
    state_topic: "homeassistant/climate/temperature"
    unit_of_measurement: "°C"
    device_class: temperature
    
  - platform: mqtt
    name: "Living Room Humidity"
    state_topic: "homeassistant/climate/humidity"
    unit_of_measurement: "%"
    device_class: humidity

# Binary Sensors
binary_sensor:
  - platform: mqtt
    name: "Motion Sensor"
    state_topic: "homeassistant/motion/state"
    payload_on: "detected"
    payload_off: "clear"
    device_class: motion

# Automations
automation:
  - alias: "Motion Activated Lighting"
    trigger:
      platform: state
      entity_id: binary_sensor.motion_sensor
      to: 'on'
    condition:
      condition: sun
      after: sunset
    action:
      service: light.turn_on
      entity_id: light.living_room_light
      
  - alias: "Auto Turn Off Lights"
    trigger:
      platform: state
      entity_id: binary_sensor.motion_sensor
      to: 'off'
      for:
        minutes: 10
    action:
      service: light.turn_off
      entity_id: light.living_room_light
      
  - alias: "Temperature Alert"
    trigger:
      platform: numeric_state
      entity_id: sensor.living_room_temperature
      above: 30
    action:
      service: notify.mobile_app
      data:
        message: "Temperature is high: {{ states('sensor.living_room_temperature') }}°C"
        title: "Temperature Alert"

# Groups
group:
  living_room:
    name: Living Room
    entities:
      - light.living_room_light
      - sensor.living_room_temperature
      - sensor.living_room_humidity
      - binary_sensor.motion_sensor
      
  bedroom:
    name: Bedroom
    entities:
      - light.bedroom_light
      
  kitchen:
    name: Kitchen
    entities:
      - light.kitchen_light

# Scripts
script:
  good_night:
    alias: "Good Night"
    sequence:
      - service: light.turn_off
        entity_id: all
      - service: switch.turn_off
        entity_id: switch.bathroom_fan
      - service: switch.turn_on
        entity_id: switch.water_heater
        
  good_morning:
    alias: "Good Morning"
    sequence:
      - service: light.turn_on
        entity_id: light.kitchen_light
      - service: switch.turn_off
        entity_id: switch.water_heater
\`\`\`

## Advanced Features Implementation

### 1. Voice Control Integration

\`\`\`yaml
# Add to configuration.yaml
conversation:

intent_script:
  TurnOnLights:
    speech:
      text: "Turning on the lights"
    action:
      service: light.turn_on
      entity_id: group.all_lights
      
  TurnOffLights:
    speech:
      text: "Turning off the lights"
    action:
      service: light.turn_off
      entity_id: group.all_lights
\`\`\`

### 2. Energy Monitoring

\`\`\`python
# energy_monitor.py
import time
import paho.mqtt.client as mqtt
from ina219 import INA219

class EnergyMonitor:
    def __init__(self):
        self.ina = INA219(0.1)  # 0.1 ohm shunt resistor
        self.ina.configure()
        
        self.mqtt_client = mqtt.Client()
        self.mqtt_client.connect("localhost", 1883, 60)
    
    def read_power(self):
        voltage = self.ina.voltage()
        current = self.ina.current()
        power = self.ina.power()
        
        return {
            'voltage': round(voltage, 2),
            'current': round(current, 2),
            'power': round(power, 2)
        }
    
    def run(self):
        while True:
            data = self.read_power()
            
            self.mqtt_client.publish("homeassistant/energy/voltage", data['voltage'])
            self.mqtt_client.publish("homeassistant/energy/current", data['current'])
            self.mqtt_client.publish("homeassistant/energy/power", data['power'])
            
            print(f"Power: {data['power']}W, Current: {data['current']}A")
            time.sleep(10)

if __name__ == "__main__":
    monitor = EnergyMonitor()
    monitor.run()
\`\`\`

### 3. Security System

\`\`\`python
# security_system.py
import cv2
import time
import paho.mqtt.client as mqtt
from datetime import datetime
import os

class SecuritySystem:
    def __init__(self):
        self.camera = cv2.VideoCapture(0)
        self.mqtt_client = mqtt.Client()
        self.mqtt_client.connect("localhost", 1883, 60)
        
        # Create alerts directory
        os.makedirs("security_alerts", exist_ok=True)
        
        self.armed = False
        self.motion_threshold = 1000
    
    def detect_motion(self, frame1, frame2):
        diff = cv2.absdiff(frame1, frame2)
        gray = cv2.cvtColor(diff, cv2.COLOR_BGR2GRAY)
        blur = cv2.GaussianBlur(gray, (5, 5), 0)
        _, thresh = cv2.threshold(blur, 20, 255, cv2.THRESH_BINARY)
        
        contours, _ = cv2.findContours(thresh, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
        
        for contour in contours:
            if cv2.contourArea(contour) > self.motion_threshold:
                return True
        return False
    
    def capture_alert(self, frame):
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"security_alerts/alert_{timestamp}.jpg"
        cv2.imwrite(filename, frame)
        
        # Send MQTT alert
        self.mqtt_client.publish("homeassistant/security/alert", "motion_detected")
        print(f"Security alert saved: {filename}")
    
    def run(self):
        ret, frame1 = self.camera.read()
        ret, frame2 = self.camera.read()
        
        while True:
            if self.armed:
                motion = self.detect_motion(frame1, frame2)
                if motion:
                    self.capture_alert(frame2)
                    time.sleep(5)  # Cooldown period
            
            frame1 = frame2
            ret, frame2 = self.camera.read()
            time.sleep(0.1)

if __name__ == "__main__":
    security = SecuritySystem()
    security.armed = True  # Enable security system
    security.run()
\`\`\`

## Mobile App Integration

### 1. Home Assistant Mobile App

**Installation:**
1. Download Home Assistant app dari Play Store/App Store
2. Scan QR code dari Home Assistant web interface
3. Login dengan credentials
4. Enable notifications dan location services

**Features:**
- Remote control semua devices
- Push notifications untuk alerts
- Location-based automation
- Voice control integration
- Camera streaming

### 2. Custom Dashboard

\`\`\`yaml
# ui-lovelace.yaml
title: Smart Home Dashboard
views:
  - title: Home
    cards:
      - type: weather-forecast
        entity: weather.home
        
      - type: entities
        title: Climate
        entities:
          - sensor.living_room_temperature
          - sensor.living_room_humidity
          
      - type: light
        entity: light.living_room_light
        
      - type: switch
        entity: switch.bathroom_fan
        
      - type: history-graph
        title: Temperature History
        entities:
          - sensor.living_room_temperature
        hours_to_show: 24
        
  - title: Security
    cards:
      - type: picture-entity
        entity: camera.security_camera
        camera_view: live
        
      - type: entities
        title: Security Status
        entities:
          - binary_sensor.motion_sensor
          - input_boolean.security_armed
          
  - title: Energy
    cards:
      - type: gauge
        entity: sensor.power_consumption
        min: 0
        max: 3000
        severity:
          green: 0
          yellow: 1500
          red: 2500
          
      - type: history-graph
        title: Power Usage
        entities:
          - sensor.power_consumption
        hours_to_show: 24
\`\`\`

## Troubleshooting dan Maintenance

### Common Issues

**1. MQTT Connection Problems:**
\`\`\`bash
# Check MQTT broker status
docker logs mosquitto

# Test MQTT connection
mosquitto_pub -h localhost -t test/topic -m "hello"
mosquitto_sub -h localhost -t test/topic
\`\`\`

**2. GPIO Permission Issues:**
\`\`\`bash
# Add user to gpio group
sudo usermod -a -G gpio pi

# Set GPIO permissions
sudo chmod 666 /dev/gpiomem
\`\`\`

**3. Home Assistant Not Starting:**
\`\`\`bash
# Check Home Assistant logs
docker logs homeassistant

# Restart Home Assistant
docker-compose restart homeassistant
\`\`\`

### Regular Maintenance

**Weekly Tasks:**
- Check system logs untuk errors
- Backup Home Assistant configuration
- Update software packages
- Test automation rules

**Monthly Tasks:**
- Clean SD card (remove old logs)
- Check hardware connections
- Update Home Assistant dan add-ons
- Review energy consumption data

**Backup Strategy:**
\`\`\`bash
# Create backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/home/pi/backups"

mkdir -p $BACKUP_DIR

# Backup Home Assistant config
tar -czf $BACKUP_DIR/homeassistant_$DATE.tar.gz ~/homeassistant/config/

# Backup custom scripts
tar -czf $BACKUP_DIR/scripts_$DATE.tar.gz ~/smart_home_scripts/

# Keep only last 10 backups
ls -t $BACKUP_DIR/*.tar.gz | tail -n +11 | xargs rm -f

echo "Backup completed: $DATE"
\`\`\`

## Security Considerations

### Network Security

**1. Change Default Passwords:**
\`\`\`bash
# Change Pi password
passwd

# Change Home Assistant admin password
# Via web interface: Configuration → Users
\`\`\`

**2. Enable Firewall:**
\`\`\`bash
# Install and configure UFW
sudo apt install ufw
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow 8123  # Home Assistant
sudo ufw allow 1883  # MQTT
sudo ufw enable
\`\`\`

**3. SSL/TLS Encryption:**
\`\`\`yaml
# Add to configuration.yaml
http:
  ssl_certificate: /ssl/fullchain.pem
  ssl_key: /ssl/privkey.pem
  server_port: 8123
\`\`\`

### Access Control

**1. User Management:**
- Create separate users untuk family members
- Set appropriate permissions
- Enable two-factor authentication
- Regular password updates

**2. API Security:**
- Generate long-lived access tokens
- Restrict API access by IP
- Monitor API usage logs
- Rotate tokens regularly

## Future Enhancements

### Planned Features

**1. AI Integration:**
- Machine learning untuk predictive automation
- Voice recognition untuk natural language control
- Computer vision untuk advanced security
- Energy usage optimization algorithms

**2. Additional Sensors:**
- Air quality monitoring
- Water leak detection
- Window/door sensors
- Soil moisture untuk garden automation

**3. Integration Expansions:**
- Solar panel monitoring
- Electric vehicle charging control
- Weather station integration
- Smart irrigation system

### Scalability Considerations

**Performance Optimization:**
- Database optimization untuk historical data
- Caching strategies untuk faster response
- Load balancing untuk multiple Pi setup
- Edge computing untuk real-time processing

**Hardware Upgrades:**
- Raspberry Pi 5 untuk better performance
- External storage untuk data retention
- UPS untuk power backup
- Professional grade sensors

## Kesimpulan

Membangun home automation system dengan Raspberry Pi memberikan pengalaman hands-on yang valuable dalam IoT development sambil menciptakan solusi praktis untuk rumah modern. Sistem yang kita bangun tidak hanya cost-effective tapi juga highly customizable dan expandable.

**Key Benefits:**
- **Full Control:** Tidak bergantung pada cloud services
- **Cost Effective:** Total investment <$200 untuk comprehensive system
- **Learning Experience:** Hands-on dengan IoT, networking, dan programming
- **Customizable:** Dapat disesuaikan dengan kebutuhan spesifik
- **Expandable:** Mudah menambah devices dan features baru

**Skills Developed:**
- IoT system architecture
- MQTT protocol implementation
- GPIO programming
- Home Assistant configuration
- Mobile app integration
- Network security basics

Project ini memberikan foundation yang solid untuk eksplorasi lebih lanjut dalam smart home technology dan dapat menjadi stepping stone untuk career dalam IoT development.

**Next Steps:**
1. Implement additional sensors dan actuators
2. Develop custom mobile app
3. Add machine learning capabilities
4. Integrate dengan renewable energy systems
5. Scale to multiple locations

Selamat membangun smart home Anda! 🏠🤖`,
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
    content: `Raspberry Pi, meskipun powerful untuk ukurannya, memiliki keterbatasan inherent ketika digunakan untuk aplikasi real-time. Namun dengan teknik optimasi yang tepat, kita dapat significantly meningkatkan performa dan mengurangi latency untuk aplikasi yang membutuhkan response time yang konsisten.

## Understanding Real-time Requirements

### Definisi Real-time Systems

**Hard Real-time:**
- Deadline yang strict dan tidak boleh terlewat
- Failure dapat menyebabkan catastrophic consequences
- Contoh: Medical devices, automotive safety systems
- Raspberry Pi **tidak cocok** untuk hard real-time

**Soft Real-time:**
- Deadline yang flexible dengan occasional misses acceptable
- Performance degradation gradual ketika deadline terlewat
- Contoh: Audio/video streaming, gaming, interactive applications
- Raspberry Pi **dapat dioptimasi** untuk soft real-time

**Firm Real-time:**
- Deadline yang strict tapi occasional misses tidak catastrophic
- Late responses memiliki zero value
- Contoh: Network packet processing, sensor data acquisition
- Raspberry Pi **mungkin cocok** dengan optimasi yang tepat

### Challenges di Raspberry Pi

**Operating System Overhead:**
- Linux bukan real-time OS
- Process scheduling tidak deterministic
- Interrupt handling dapat menyebabkan jitter
- Memory management overhead

**Hardware Limitations:**
- Shared memory bus antara CPU dan GPU
- Limited cache size
- Thermal throttling
- Power management interference

**I/O Bottlenecks:**
- SD card performance limitations
- USB bandwidth sharing
- Network stack overhead
- GPIO access latency

## System-Level Optimizations

### 1. Kernel Optimization

**Install Real-time Kernel:**

\`\`\`bash
# Check current kernel
uname -r

# Install RT kernel
sudo apt update
sudo apt install raspberrypi-kernel-rt

# Edit boot config
sudo nano /boot/config.txt
# Add: kernel=kernel7l.img (for Pi 4)

# Reboot and verify
sudo reboot
uname -r  # Should show -rt suffix
\`\`\`

**Kernel Parameters Tuning:**

\`\`\`bash
# Edit cmdline.txt
sudo nano /boot/cmdline.txt

# Add these parameters:
isolcpus=2,3 nohz_full=2,3 rcu_nocbs=2,3 irqaffinity=0,1

# Explanation:
# isolcpus=2,3 - Isolate CPU cores 2,3 for real-time tasks
# nohz_full=2,3 - Disable timer ticks on cores 2,3
# rcu_nocbs=2,3 - Move RCU callbacks away from cores 2,3
# irqaffinity=0,1 - Route interrupts to cores 0,1 only
\`\`\`

**Disable Unnecessary Services:**

\`\`\`bash
# Disable services that can cause jitter
sudo systemctl disable bluetooth
sudo systemctl disable wifi-powersave@wlan0
sudo systemctl disable triggerhappy
sudo systemctl disable dphys-swapfile

# Disable swap completely
sudo swapoff -a
sudo systemctl disable dphys-swapfile

# Edit fstab to remove swap
sudo nano /etc/fstab
# Comment out swap line
\`\`\`

### 2. CPU Governor dan Frequency Scaling

**Set Performance Governor:**

\`\`\`bash
# Check available governors
cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_available_governors

# Set performance governor for all cores
echo performance | sudo tee /sys/devices/system/cpu/cpu*/cpufreq/scaling_governor

# Make permanent
sudo nano /etc/rc.local
# Add before exit 0:
echo performance | tee /sys/devices/system/cpu/cpu*/cpufreq/scaling_governor

# Verify
cat /sys/devices/system/cpu/cpu*/cpufreq/scaling_governor
\`\`\`

**Disable CPU Frequency Scaling:**

\`\`\`bash
# Fix CPU frequency to maximum
sudo nano /boot/config.txt

# Add these lines:
force_turbo=1
arm_freq=1800  # For Pi 4
gpu_freq=500
over_voltage=2

# Note: This will void warranty and increase power consumption
\`\`\`

### 3. Memory Optimization

**GPU Memory Split:**

\`\`\`bash
# Minimize GPU memory for headless applications
sudo raspi-config
# Advanced Options → Memory Split → Set to 16

# Or edit config.txt directly
sudo nano /boot/config.txt
# Add: gpu_mem=16
\`\`\`

**Memory Locking dan Preallocation:**

\`\`\`c
// memory_optimization.c
#include <sys/mlock.h>
#include <sys/resource.h>
#include <stdio.h>
#include <stdlib.h>

int optimize_memory() {
    // Lock all current and future memory pages
    if (mlockall(MCL_CURRENT | MCL_FUTURE) != 0) {
        perror("mlockall failed");
        return -1;
    }
    
    // Set memory limit
    struct rlimit rlim;
    rlim.rlim_cur = RLIM_INFINITY;
    rlim.rlim_max = RLIM_INFINITY;
    
    if (setrlimit(RLIMIT_MEMLOCK, &rlim) != 0) {
        perror("setrlimit failed");
        return -1;
    }
    
    // Preallocate memory pool
    size_t pool_size = 10 * 1024 * 1024;  // 10MB
    void* memory_pool = malloc(pool_size);
    if (!memory_pool) {
        perror("Memory allocation failed");
        return -1;
    }
    
    // Touch all pages to ensure they're resident
    memset(memory_pool, 0, pool_size);
    
    printf("Memory optimization completed\\n");
    return 0;
}
\`\`\`

### 4. I/O Optimization

**SSD vs SD Card:**

\`\`\`bash
# Benchmark storage performance
sudo apt install hdparm

# Test SD card
sudo hdparm -tT /dev/mmcblk0

# Test USB SSD
sudo hdparm -tT /dev/sda

# Results comparison:
# SD Card: ~25 MB/s sequential read
# USB 3.0 SSD: ~400 MB/s sequential read
\`\`\`

**Filesystem Optimization:**

\`\`\`bash
# Use ext4 with optimizations
sudo mkfs.ext4 -O ^has_journal /dev/sda1

# Mount with performance options
sudo mount -o noatime,nodiratime,data=writeback /dev/sda1 /mnt/ssd

# Add to fstab
echo "/dev/sda1 /mnt/ssd ext4 noatime,nodiratime,data=writeback 0 0" | sudo tee -a /etc/fstab
\`\`\`

**Reduce Logging:**

\`\`\`bash
# Minimize system logging
sudo nano /etc/rsyslog.conf

# Comment out unnecessary log rules
# Redirect logs to tmpfs
sudo nano /etc/fstab
# Add: tmpfs /var/log tmpfs defaults,noatime,nosuid,mode=0755,size=100m 0 0
\`\`\`

## Application-Level Optimizations

### 1. Process Priority dan Scheduling

**Real-time Scheduling:**

\`\`\`c
// rt_scheduling.c
#include <sched.h>
#include <pthread.h>
#include <stdio.h>
#include <unistd.h>

int set_realtime_priority(int priority) {
    struct sched_param param;
    param.sched_priority = priority;
    
    // Set FIFO scheduling policy
    if (sched_setscheduler(0, SCHED_FIFO, &param) != 0) {
        perror("sched_setscheduler failed");
        return -1;
    }
    
    // Set CPU affinity to isolated core
    cpu_set_t cpuset;
    CPU_ZERO(&cpuset);
    CPU_SET(2, &cpuset);  // Use isolated core 2
    
    if (sched_setaffinity(0, sizeof(cpuset), &cpuset) != 0) {
        perror("sched_setaffinity failed");
        return -1;
    }
    
    printf("Real-time priority set to %d on core 2\\n", priority);
    return 0;
}

void* realtime_thread(void* arg) {
    // Set thread priority
    struct sched_param param;
    param.sched_priority = 80;
    pthread_setschedparam(pthread_self(), SCHED_FIFO, &param);
    
    // Main real-time loop
    while (1) {
        // Time-critical operations here
        usleep(1000);  // 1ms cycle
    }
    
    return NULL;
}
\`\`\`

**Python Real-time Example:**

\`\`\`python
# rt_python.py
import os
import time
import psutil
import threading
from ctypes import cdll, c_int

class RealTimeController:
    def __init__(self):
        self.libc = cdll.LoadLibrary("libc.so.6")
        self.setup_realtime()
    
    def setup_realtime(self):
        # Set process priority
        os.nice(-20)  # Highest priority
        
        # Set CPU affinity to isolated core
        p = psutil.Process()
        p.cpu_affinity([2])  # Use core 2
        
        # Attempt to set real-time scheduling (requires root)
        try:
            # SCHED_FIFO = 1, priority = 50
            result = self.libc.sched_setscheduler(0, 1, c_int(50))
            if result == 0:
                print("Real-time scheduling enabled")
            else:
                print("Failed to set real-time scheduling (need root)")
        except Exception as e:
            print(f"RT scheduling error: {e}")
    
    def realtime_loop(self):
        """Main real-time processing loop"""
        last_time = time.perf_counter()
        cycle_time = 0.001  # 1ms target cycle time
        
        while True:
            current_time = time.perf_counter()
            
            # Time-critical processing here
            self.process_realtime_data()
            
            # Calculate jitter
            actual_cycle = current_time - last_time
            jitter = abs(actual_cycle - cycle_time)
            
            if jitter > 0.0001:  # 0.1ms jitter threshold
                print(f"High jitter detected: {jitter*1000:.2f}ms")
            
            # Sleep until next cycle
            sleep_time = cycle_time - (time.perf_counter() - current_time)
            if sleep_time > 0:
                time.sleep(sleep_time)
            
            last_time = current_time
    
    def process_realtime_data(self):
        """Placeholder for time-critical operations"""
        # GPIO operations, sensor reading, control algorithms
        pass

if __name__ == "__main__":
    controller = RealTimeController()
    controller.realtime_loop()
\`\`\`

### 2. GPIO Optimization

**Direct Memory Access:**

\`\`\`c
// fast_gpio.c
#include <stdio.h>
#include <stdlib.h>
#include <fcntl.h>
#include <sys/mman.h>
#include <unistd.h>

#define BCM2711_PERI_BASE 0xFE000000  // Pi 4
#define GPIO_BASE (BCM2711_PERI_BASE + 0x200000)
#define PAGE_SIZE (4*1024)
#define BLOCK_SIZE (4*1024)

volatile unsigned *gpio;

int setup_gpio() {
    int mem_fd;
    void *gpio_map;
    
    // Open /dev/mem
    if ((mem_fd = open("/dev/mem", O_RDWR|O_SYNC)) < 0) {
        printf("Can't open /dev/mem\\n");
        return -1;
    }
    
    // Map GPIO memory
    gpio_map = mmap(
        NULL,
        BLOCK_SIZE,
        PROT_READ|PROT_WRITE,
        MAP_SHARED,
        mem_fd,
        GPIO_BASE
    );
    
    close(mem_fd);
    
    if (gpio_map == MAP_FAILED) {
        printf("mmap error\\n");
        return -1;
    }
    
    gpio = (volatile unsigned *)gpio_map;
    return 0;
}

// Fast GPIO operations
#define INP_GPIO(g) *(gpio+((g)/10)) &= ~(7<<(((g)%10)*3))
#define OUT_GPIO(g) *(gpio+((g)/10)) |=  (1<<(((g)%10)*3))
#define SET_GPIO_ALT(g,a) *(gpio+(((g)/10))) |= (((a)<=3?(a)+4:(a)==4?3:2)<<(((g)%10)*3))

#define GPIO_SET *(gpio+7)  // sets   bits which are 1
#define GPIO_CLR *(gpio+10) // clears bits which are 1

void fast_gpio_write(int pin, int value) {
    if (value) {
        GPIO_SET = 1 << pin;
    } else {
        GPIO_CLR = 1 << pin;
    }
}

int fast_gpio_read(int pin) {
    return (*(gpio + 13) & (1 << pin)) ? 1 : 0;
}

// Benchmark GPIO performance
void benchmark_gpio() {
    int pin = 18;
    int iterations = 1000000;
    
    // Setup pin as output
    INP_GPIO(pin);
    OUT_GPIO(pin);
    
    struct timespec start, end;
    clock_gettime(CLOCK_MONOTONIC, &start);
    
    for (int i = 0; i < iterations; i++) {
        fast_gpio_write(pin, 1);
        fast_gpio_write(pin, 0);
    }
    
    clock_gettime(CLOCK_MONOTONIC, &end);
    
    double elapsed = (end.tv_sec - start.tv_sec) + 
                    (end.tv_nsec - start.tv_nsec) / 1e9;
    
    printf("GPIO toggles per second: %.0f\\n", (iterations * 2) / elapsed);
}
\`\`\`

### 3. Interrupt Handling Optimization

**Custom Interrupt Handler:**

\`\`\`c
// interrupt_handler.c
#include <linux/module.h>
#include <linux/kernel.h>
#include <linux/gpio.h>
#include <linux/interrupt.h>
#include <linux/time.h>

#define GPIO_PIN 24

static unsigned int irq_number;
static ktime_t last_interrupt;

static irq_handler_t gpio_irq_handler(unsigned int irq, void *dev_id, struct pt_regs *regs) {
    ktime_t current_time = ktime_get();
    s64 delta = ktime_to_ns(ktime_sub(current_time, last_interrupt));
    
    // Process interrupt with minimal latency
    // Critical operations here
    
    last_interrupt = current_time;
    
    // Log timing if needed (avoid in production)
    if (delta < 1000000) {  // Less than 1ms
        printk(KERN_INFO "Fast interrupt: %lld ns\\n", delta);
    }
    
    return (irq_handler_t) IRQ_HANDLED;
}

static int __init gpio_interrupt_init(void) {
    int result = 0;
    
    // Request GPIO
    if (!gpio_is_valid(GPIO_PIN)) {
        printk(KERN_INFO "Invalid GPIO pin\\n");
        return -ENODEV;
    }
    
    gpio_request(GPIO_PIN, "gpio_interrupt");
    gpio_direction_input(GPIO_PIN);
    
    // Setup interrupt
    irq_number = gpio_to_irq(GPIO_PIN);
    result = request_irq(irq_number,
                        (irq_handler_t) gpio_irq_handler,
                        IRQF_TRIGGER_RISING,
                        "gpio_interrupt",
                        NULL);
    
    last_interrupt = ktime_get();
    
    printk(KERN_INFO "GPIO interrupt handler loaded\\n");
    return result;
}

static void __exit gpio_interrupt_exit(void) {
    free_irq(irq_number, NULL);
    gpio_free(GPIO_PIN);
    printk(KERN_INFO "GPIO interrupt handler unloaded\\n");
}

module_init(gpio_interrupt_init);
module_exit(gpio_interrupt_exit);
MODULE_LICENSE("GPL");
MODULE_DESCRIPTION("Optimized GPIO interrupt handler");
\`\`\`

## Benchmarking dan Monitoring

### 1. Latency Testing Tools

**Cyclictest untuk Kernel Latency:**

\`\`\`bash
# Install rt-tests
sudo apt install rt-tests

# Run cyclictest
sudo cyclictest -t1 -p 80 -n -i 1000 -l 100000

# Parameters:
# -t1: 1 thread
# -p 80: Priority 80
# -n: Use nanosleep
# -i 1000: 1000µs interval
# -l 100000: 100k loops

# Good results for Pi 4:
# Min: < 50µs
# Avg: < 100µs  
# Max: < 500µs
\`\`\`

**Custom Latency Benchmark:**

\`\`\`python
# latency_test.py
import time
import statistics
import numpy as np
import matplotlib.pyplot as plt

class LatencyBenchmark:
    def __init__(self):
        self.measurements = []
    
    def measure_sleep_accuracy(self, target_sleep=0.001, iterations=10000):
        """Measure sleep function accuracy"""
        print(f"Testing sleep accuracy for {target_sleep*1000}ms...")
        
        for i in range(iterations):
            start = time.perf_counter()
            time.sleep(target_sleep)
            end = time.perf_counter()
            
            actual_sleep = end - start
            error = actual_sleep - target_sleep
            self.measurements.append(error * 1000)  # Convert to ms
            
            if i % 1000 == 0:
                print(f"Progress: {i/iterations*100:.1f}%")
    
    def measure_gpio_latency(self, pin=18, iterations=10000):
        """Measure GPIO response latency"""
        import RPi.GPIO as GPIO
        
        GPIO.setmode(GPIO.BCM)
        GPIO.setup(pin, GPIO.OUT)
        
        print(f"Testing GPIO latency on pin {pin}...")
        
        for i in range(iterations):
            start = time.perf_counter()
            GPIO.output(pin, GPIO.HIGH)
            GPIO.output(pin, GPIO.LOW)
            end = time.perf_counter()
            
            latency = (end - start) * 1000000  # Convert to µs
            self.measurements.append(latency)
            
            if i % 1000 == 0:
                print(f"Progress: {i/iterations*100:.1f}%")
        
        GPIO.cleanup()
    
    def analyze_results(self):
        """Analyze and display results"""
        if not self.measurements:
            print("No measurements to analyze")
            return
        
        measurements = np.array(self.measurements)
        
        print("\\n=== Latency Analysis ===")
        print(f"Samples: {len(measurements)}")
        print(f"Min: {np.min(measurements):.2f}")
        print(f"Max: {np.max(measurements):.2f}")
        print(f"Mean: {np.mean(measurements):.2f}")
        print(f"Median: {np.median(measurements):.2f}")
        print(f"Std Dev: {np.std(measurements):.2f}")
        print(f"99th percentile: {np.percentile(measurements, 99):.2f}")
        print(f"99.9th percentile: {np.percentile(measurements, 99.9):.2f}")
        
        # Plot histogram
        plt.figure(figsize=(12, 6))
        
        plt.subplot(1, 2, 1)
        plt.hist(measurements, bins=50, alpha=0.7)
        plt.xlabel('Latency (µs)')
        plt.ylabel('Frequency')
        plt.title('Latency Distribution')
        
        plt.subplot(1, 2, 2)
        plt.plot(measurements[:1000])  # Plot first 1000 samples
        plt.xlabel('Sample')
        plt.ylabel('Latency (µs)')
        plt.title('Latency Over Time')
        
        plt.tight_layout()
        plt.savefig('latency_analysis.png')
        print("\\nPlot saved as latency_analysis.png")

if __name__ == "__main__":
    benchmark = LatencyBenchmark()
    
    # Test sleep accuracy
    benchmark.measure_sleep_accuracy()
    benchmark.analyze_results()
    
    # Reset for GPIO test
    benchmark.measurements = []
    
    # Test GPIO latency
    benchmark.measure_gpio_latency()
    benchmark.analyze_results()
\`\`\`

### 2. System Monitoring

**Real-time Performance Monitor:**

\`\`\`python
# performance_monitor.py
import psutil
import time
import json
from datetime import datetime

class PerformanceMonitor:
    def __init__(self):
        self.data = []
    
    def collect_metrics(self):
        """Collect system performance metrics"""
        # CPU metrics
        cpu_percent = psutil.cpu_percent(interval=None, percpu=True)
        cpu_freq = psutil.cpu_freq()
        
        # Memory metrics
        memory = psutil.virtual_memory()
        
        # Temperature
        try:
            with open('/sys/class/thermal/thermal_zone0/temp', 'r') as f:
                temp = int(f.read()) / 1000.0
        except:
            temp = 0
        
        # Load average
        load_avg = psutil.getloadavg()
        
        # Context switches
        ctx_switches = psutil.cpu_stats().ctx_switches
        
        # Interrupts
        interrupts = psutil.cpu_stats().interrupts
        
        metrics = {
            'timestamp': datetime.now().isoformat(),
            'cpu_percent': cpu_percent,
            'cpu_freq_current': cpu_freq.current if cpu_freq else 0,
            'memory_percent': memory.percent,
            'memory_available': memory.available,
            'temperature': temp,
            'load_avg_1min': load_avg[0],
            'load_avg_5min': load_avg[1],
            'load_avg_15min': load_avg[2],
            'ctx_switches': ctx_switches,
            'interrupts': interrupts
        }
        
        return metrics
    
    def monitor_realtime(self, duration=60, interval=0.1):
        """Monitor system in real-time"""
        print(f"Monitoring system for {duration} seconds...")
        
        start_time = time.time()
        last_ctx_switches = 0
        last_interrupts = 0
        
        while time.time() - start_time < duration:
            metrics = self.collect_metrics()
            
            # Calculate rates
            if last_ctx_switches > 0:
                ctx_switch_rate = (metrics['ctx_switches'] - last_ctx_switches) / interval
                interrupt_rate = (metrics['interrupts'] - last_interrupts) / interval
            else:
                ctx_switch_rate = 0
                interrupt_rate = 0
            
            metrics['ctx_switch_rate'] = ctx_switch_rate
            metrics['interrupt_rate'] = interrupt_rate
            
            self.data.append(metrics)
            
            # Print current status
            print(f"\\rCPU: {metrics['cpu_percent'][0]:5.1f}% | "
                  f"Temp: {metrics['temperature']:4.1f}°C | "
                  f"Mem: {metrics['memory_percent']:4.1f}% | "
                  f"Load: {metrics['load_avg_1min']:4.2f} | "
                  f"Ctx/s: {ctx_switch_rate:6.0f} | "
                  f"Int/s: {interrupt_rate:6.0f}", end='')
            
            last_ctx_switches = metrics['ctx_switches']
            last_interrupts = metrics['interrupts']
            
            time.sleep(interval)
        
        print("\\nMonitoring completed")
    
    def save_data(self, filename='performance_data.json'):
        """Save collected data to file"""
        with open(filename, 'w') as f:
            json.dump(self.data, f, indent=2)
        print(f"Data saved to {filename}")
    
    def analyze_performance(self):
        """Analyze collected performance data"""
        if not self.data:
            print("No data to analyze")
            return
        
        # Extract metrics
        cpu_usage = [d['cpu_percent'][0] for d in self.data]
        temperatures = [d['temperature'] for d in self.data]
        memory_usage = [d['memory_percent'] for d in self.data]
        ctx_switch_rates = [d.get('ctx_switch_rate', 0) for d in self.data]
        
        print("\\n=== Performance Analysis ===")
        print(f"Samples collected: {len(self.data)}")
        print(f"CPU Usage - Avg: {sum(cpu_usage)/len(cpu_usage):.1f}%, Max: {max(cpu_usage):.1f}%")
        print(f"Temperature - Avg: {sum(temperatures)/len(temperatures):.1f}°C, Max: {max(temperatures):.1f}°C")
        print(f"Memory Usage - Avg: {sum(memory_usage)/len(memory_usage):.1f}%, Max: {max(memory_usage):.1f}%")
        print(f"Context Switches - Avg: {sum(ctx_switch_rates)/len(ctx_switch_rates):.0f}/s, Max: {max(ctx_switch_rates):.0f}/s")
        
        # Check for performance issues
        if max(temperatures) > 80:
            print("⚠️  WARNING: High temperature detected - thermal throttling may occur")
        
        if max(cpu_usage) > 90:
            print("⚠️  WARNING: High CPU usage detected")
        
        if max(memory_usage) > 90:
            print("⚠️  WARNING: High memory usage detected")

if __name__ == "__main__":
    monitor = PerformanceMonitor()
    
    try:
        monitor.monitor_realtime(duration=30, interval=0.1)
        monitor.analyze_performance()
        monitor.save_data()
    except KeyboardInterrupt:
        print("\\nMonitoring stopped by user")
        monitor.analyze_performance()
\`\`\`

## Real-world Applications

### 1. Audio Processing dengan Low Latency

\`\`\`python
# low_latency_audio.py
import pyaudio
import numpy as np
import time
from collections import deque

class LowLatencyAudioProcessor:
    def __init__(self, sample_rate=44100, buffer_size=64):
        self.sample_rate = sample_rate
        self.buffer_size = buffer_size
        self.latency_measurements = deque(maxlen=1000)
        
        # Initialize PyAudio
        self.pa = pyaudio.PyAudio()
        
        # Audio stream parameters
        self.stream = self.pa.open(
            format=pyaudio.paFloat32,
            channels=1,
            rate=sample_rate,
            input=True,
            output=True,
            frames_per_buffer=buffer_size,
            stream_callback=self.audio_callback
        )
    
    def audio_callback(self, in_data, frame_count, time_info, status):
        """Low-latency audio processing callback"""
        start_time = time.perf_counter()
        
        # Convert input data
        audio_data = np.frombuffer(in_data, dtype=np.float32)
        
        # Process audio (example: simple gain)
        processed_data = audio_data * 0.5
        
        # Apply real-time effects
        processed_data = self.apply_effects(processed_data)
        
        # Measure processing latency
        processing_time = (time.perf_counter() - start_time) * 1000
        self.latency_measurements.append(processing_time)
        
        return (processed_data.tobytes(), pyaudio.paContinue)
    
    def apply_effects(self, data):
        """Apply real-time audio effects"""
        # Example: Simple low-pass filter
        # In practice, use optimized DSP libraries
        return data
    
    def start_processing(self):
        """Start audio processing"""
        print(f"Starting low-latency audio processing...")
        print(f"Sample rate: {self.sample_rate} Hz")
        print(f"Buffer size: {self.buffer_size} samples")
        print(f"Theoretical latency: {self.buffer_size/self.sample_rate*1000:.2f} ms")
        
        self.stream.start_stream()
        
        try:
            while self.stream.is_active():
                time.sleep(1)
                
                if self.latency_measurements:
                    avg_latency = sum(self.latency_measurements) / len(self.latency_measurements)
                    max_latency = max(self.latency_measurements)
                    print(f"Processing latency - Avg: {avg_latency:.2f}ms, Max: {max_latency:.2f}ms")
                
        except KeyboardInterrupt:
            print("Stopping audio processing...")
        
        self.stream.stop_stream()
        self.stream.close()
        self.pa.terminate()

if __name__ == "__main__":
    # Use small buffer for low latency
    processor = LowLatencyAudioProcessor(buffer_size=64)
    processor.start_processing()
\`\`\`

### 2. Motor Control dengan Precise Timing

\`\`\`python
# precise_motor_control.py
import time
import threading
import RPi.GPIO as GPIO
from dataclasses import dataclass
from typing import List

@dataclass
class MotorCommand:
    timestamp: float
    pin: int
    direction: int
    steps: int
    speed: float

class PreciseMotorController:
    def __init__(self):
        GPIO.setmode(GPIO.BCM)
        
        # Stepper motor pins
        self.step_pins = [18, 19, 20, 21]  # 4 motors
        self.dir_pins = [22, 23, 24, 25]
        
        # Setup GPIO
        for pin in self.step_pins + self.dir_pins:
            GPIO.setup(pin, GPIO.OUT)
            GPIO.output(pin, GPIO.LOW)
        
        # Command queue
        self.command_queue = []
        self.queue_lock = threading.Lock()
        
        # Timing parameters
        self.base_step_delay = 0.001  # 1ms minimum step delay
        self.running = False
        
    def add_command(self, motor_id: int, direction: int, steps: int, speed: float, delay: float = 0):
        """Add motor command to queue"""
        command = MotorCommand(
            timestamp=time.perf_counter() + delay,
            pin=self.step_pins[motor_id],
            direction=direction,
            steps=steps,
            speed=speed
        )
        
        with self.queue_lock:
            self.command_queue.append(command)
            self.command_queue.sort(key=lambda x: x.timestamp)
    
    def execute_step(self, pin: int, direction_pin: int, direction: int):
        """Execute single motor step with precise timing"""
        # Set direction
        GPIO.output(direction_pin, direction)
        
        # Step pulse
        GPIO.output(pin, GPIO.HIGH)
        time.sleep(0.000001)  # 1µs pulse width
        GPIO.output(pin, GPIO.LOW)
    
    def motor_control_thread(self):
        """Main motor control thread with precise timing"""
        last_time = time.perf_counter()
        
        while self.running:
            current_time = time.perf_counter()
            
            # Process due commands
            with self.queue_lock:
                due_commands = [cmd for cmd in self.command_queue if cmd.timestamp <= current_time]
                self.command_queue = [cmd for cmd in self.command_queue if cmd.timestamp > current_time]
            
            # Execute commands
            for cmd in due_commands:
                motor_id = self.step_pins.index(cmd.pin)
                direction_pin = self.dir_pins[motor_id]
                
                # Execute steps
                step_delay = self.base_step_delay / cmd.speed
                for _ in range(cmd.steps):
                    self.execute_step(cmd.pin, direction_pin, cmd.direction)
                    time.sleep(step_delay)
            
            # Maintain precise timing
            cycle_time = 0.0001  # 100µs cycle time
            sleep_time = cycle_time - (time.perf_counter() - current_time)
            if sleep_time > 0:
                time.sleep(sleep_time)
            
            # Monitor timing accuracy
            actual_cycle = current_time - last_time
            if actual_cycle > cycle_time * 1.1:  # 10% tolerance
                print(f"Timing warning: {actual_cycle*1000:.2f}ms cycle time")
            
            last_time = current_time
    
    def start_control(self):
        """Start motor control system"""
        self.running = True
        self.control_thread = threading.Thread(target=self.motor_control_thread)
        self.control_thread.daemon = True
        self.control_thread.start()
        print("Motor control started")
    
    def stop_control(self):
        """Stop motor control system"""
        self.running = False
        if hasattr(self, 'control_thread'):
            self.control_thread.join()
        GPIO.cleanup()
        print("Motor control stopped")
    
    def coordinated_move(self, moves: List[tuple]):
        """Execute coordinated multi-motor movement"""
        start_time = time.perf_counter() + 0.1  # 100ms delay
        
        for motor_id, direction, steps, speed in moves:
            self.add_command(motor_id, direction, steps, speed, 0.1)
        
        print(f"Coordinated move scheduled for {len(moves)} motors")

# Example usage
if __name__ == "__main__":
    controller = PreciseMotorController()
    
    try:
        controller.start_control()
        
        # Example: Coordinated 4-motor movement
        moves = [
            (0, 1, 1000, 1.0),  # Motor 0: 1000 steps forward at speed 1.0
            (1, 0, 800, 1.2),   # Motor 1: 800 steps backward at speed 1.2
            (2, 1, 1200, 0.8),  # Motor 2: 1200 steps forward at speed 0.8
            (3, 1, 600, 1.5),   # Motor 3: 600 steps forward at speed 1.5
        ]
        
        controller.coordinated_move(moves)
        
        # Keep running
        time.sleep(10)
        
    except KeyboardInterrupt:
        print("Stopping motor control...")
    finally:
        controller.stop_control()
\`\`\`

## Kesimpulan dan Best Practices

### Key Takeaways

**System-Level Optimizations:**
1. **Real-time kernel** significantly improves latency consistency
2. **CPU isolation** dan **governor tuning** critical untuk performance
3. **Memory optimization** reduces allocation overhead
4. **I/O optimization** eliminates storage bottlenecks

**Application-Level Optimizations:**
1. **Process priority** dan **CPU affinity** untuk critical threads
2. **Memory locking** prevents page faults
3. **Direct hardware access** bypasses kernel overhead
4. **Optimized algorithms** reduce computational complexity

**Monitoring dan Testing:**
1. **Continuous monitoring** identifies performance regressions
2. **Latency testing** validates real-time requirements
3. **Benchmarking** guides optimization efforts
4. **Profiling** identifies bottlenecks

### Performance Expectations

**Achievable Latencies (Pi 4 with optimizations):**
- **GPIO response:** <10µs (direct memory access)
- **Interrupt handling:** <50µs (with RT kernel)
- **Audio processing:** <5ms (64-sample buffer)
- **Motor control:** <100µs step precision
- **Network response:** <1ms (local network)

### When NOT to Use Raspberry Pi

**Hard Real-time Applications:**
- Safety-critical systems
- Medical devices
- Automotive control systems
- Industrial automation dengan strict timing

**Better Alternatives:**
- **Microcontrollers** (Arduino, STM32) untuk simple real-time tasks
- **Real-time SBCs** (BeagleBone Black dengan PRU)
- **FPGA boards** untuk ultra-low latency
- **Industrial PCs** untuk complex real-time systems

### Future Improvements

**Hardware Evolution:**
- Raspberry Pi 5 dengan better performance
- Dedicated real-time coprocessors
- Improved memory architecture
- Better thermal management

**Software Developments:**
- RT kernel improvements
- Better driver optimization
- Enhanced development tools
- Real-time framework integration

Dengan implementasi optimasi yang tepat, Raspberry Pi dapat menjadi platform yang viable untuk many soft real-time applications, memberikan balance yang baik antara cost, flexibility, dan performance untuk prototyping dan production use cases tertentu.`,
    author: "Budi Santoso",
    date: "2024-01-01",
    category: "Tutorial",
    tags: ["Performance", "Real-time", "Optimization", "Kernel", "Benchmarking"],
    image: "https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=800",
    readTime: "12 menit"
  }
];
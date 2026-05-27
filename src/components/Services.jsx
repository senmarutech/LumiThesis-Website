import { ArrowRight, Book, CheckCircle, Circle, FileText, Lightbulb, Rocket, Search, Shield } from "lucide-react";
import { useState } from "react"
import service1 from '../assets/service1.png'
import service2 from '../assets/service2.png'
import service3 from '../assets/service3.png'
import service4 from '../assets/service4.png'
import service5 from '../assets/service5.png'

const Services = () => {
    const [activateService, setActiveService] = useState(1);
    const services = [
        {
            id: 1,
            icon: <Book className="w-4 h-4 sm:w-6 sm:h-6"/>,
            title: "Pengerjaan Skripsi",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia veritatis sed, magnam praesentium reprehenderit amet sunt esse cum necessitatibus nulla facilis, doloribus asperiores dolor ut.",
            ask: "Apa Yang Kalian Dapatkan ?",
            features: ["Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum"],
            color: "bg-blue-500",
            butColor: "bg-blue-500 hover:bg-indigo-950",
            iconColor: "text-blue-100",
            image: service1
        },
        {
            id: 2,
            icon: <Lightbulb className="w-4 h-4 sm:w-6 sm:h-6"/>,
            title: "Bimbingan Skripsi",
            desc: "LumiThesis hadir sebagai layanan pendampingan skripsi untuk membantu mahasiswa menyelesaikan tugas akhir dengan lebih mudah dan terarah. Mulai dari penentuan judul, penyusunan proposal, hingga penyelesaian bab akhir, seluruh proses didampingi oleh tim yang berpengalaman di bidang akademik.",
            ask: "Apa Yang Kalian Dapatkan ?", 
            features: ["Konsultasi Pencarian & Pemantapan Judul", "Bimbingan Revisi Sepuasnya (sampai ACC)", "Penyusunan Proposal Penelitian (Bab 1-3)", "Pembuatan PowerPoint Sempro & Sidang", "Penyusunan Hasil & Pembahasan (Bab 4-5)",  "Simulasi Sidang Proposal Skripsi"],
            color: "bg-blue-500",
            butColor: "bg-blue-500 hover:bg-indigo-950",
            iconColor: "text-blue-100",
            image: service2
        },
        {
            id: 3,
            icon: <Search className="w-4 h-4 sm:w-6 sm:h-6"/>,
            title: "Olah Data Penelitian",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia veritatis sed, magnam praesentium reprehenderit amet sunt esse cum necessitatibus nulla facilis, doloribus asperiores dolor ut.",
            ask: "Apa Yang Kalian Dapatkan ?",
            features: ["Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum"],
            color: "bg-blue-500",
            butColor: "bg-blue-500 hover:bg-indigo-950",
            iconColor: "text-blue-100",
            image: service3
        },
        {
            id: 4,
            icon: <FileText className="w-4 h-4 sm:w-6 sm:h-6"/>,
            title: "Pengerjaan Jurnal",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia veritatis sed, magnam praesentium reprehenderit amet sunt esse cum necessitatibus nulla facilis, doloribus asperiores dolor ut.",
            ask: "Apa Yang Kalian Dapatkan ?",
            features: ["Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum"],
            color: "bg-blue-500",
            butColor: "bg-blue-500 hover:bg-indigo-950",
            iconColor: "text-blue-100",
            image: service4
        },
        {
            id: 5,
            icon: <Rocket className="w-4 h-4 sm:w-6 sm:h-6"/>,
            title: "Publish Jurnal",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia veritatis sed, magnam praesentium reprehenderit amet sunt esse cum necessitatibus nulla facilis, doloribus asperiores dolor ut.",
            ask: "Apa Yang Kalian Dapatkan ?",
            features: ["Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum", "Lorem ipsum"],
            color: "bg-blue-500",
            butColor: "bg-blue-500 hover:bg-indigo-950",
            iconColor: "text-blue-100",
            image: service5
        },
    ];

    const experiences = [
  {
    id: 1,
    position: "Konsultasi & Deal",
    desc: "Diskusi awal mengenai jurusan, topik, dan deadline. Penentuan harga dan pembayaran DP.",
    borderColor: "border-blue-500/30",
    dotColor: "bg-blue-500",
    borderClass: "border-blue-500/20",
    dateColor: "text-indigo-950 text-xs md:text-sm font-semibold"
  },
  {
    id: 2,
    position: "Pengerjaan Bertahap",
    desc: "Pengerjaan dibagi per termin (misal: Judul, Bab 1-3, Bab 4-5) agar Anda bisa memantau progress.",
    borderColor: "border-blue-500/30",
    dotColor: "bg-blue-500",
    borderClass: "border-blue-500/20",
    dateColor: "text-indigo-950 text-xs md:text-sm font-semibold"
  },
  {
    id: 3,
    position: "Review & Revisi",
    desc: "Anda menerima draft, konsultasi ke dosen, lalu kami kerjakan revisinya jika ada masukan.",
    borderColor: "border-blue-500/30",
    dotColor: "bg-blue-500",
    borderClass: "border-blue-500/20",
    dateColor: "text-indigo-950 text-xs md:text-sm font-semibold"
  },
  {
    id: 4,
    position: "Finalisasi & Sidang",
    desc: "Persiapan naskah final, cek Turnitin, dan latihan presentasi untuk sidang.",
    borderColor: "border-blue-500/30",
    dotColor: "bg-blue-500",
    borderClass: "border-blue-500/20",
    dateColor: "text-indigo-950 text-xs md:text-sm font-semibold"
  },
];

  return (
    <section id="layanan" className="relative overflow-hidden py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
            <div 
            className="flex flex-col lg:flex-row items-center justify-center text-center mb-6"
            data-aos="fade-down">
                <div className="flex-1 max-w-2xl mx-auto space-y-6 mb-10 lg:mb-0">
                        <h2 className="text-3xl sm:text-5xl font-grotesk text-indigo-950">
                            Layanan <span className="text-blue-500 font-bold">Kami</span>
                        </h2>
                        <div className="flex justify-center gap-3 mt-4">
                            <Circle className="text-blue-500 w-5 h-5"/>
                            <Circle className="text-blue-500 w-5 h-5"/>
                            <Circle className="text-blue-500 w-5 h-5"/>
                        </div>
                </div>
            </div>
            <div 
            className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-12 justify-center"
            data-aos="fade-up"
            data-aos-delay="100">
                {services.map((ser) => (
                    <button
                    key={ser.id}
                    onClick={() => setActiveService(ser.id)}
                    className={`px-4 py-2 sm:px-4 sm:py-3 rounded-full font-sm flex items-center
                    gap-2 transition-all text-sm sm:text-base ${
                        activateService === ser.id
                        ? `${ser.color} text-white shadow-lg`
                        : `bg-white text-indigo-950 shadow-md hover:shadow-lg`
                    }`}
                    data-aos="fade-up"
                    data-aos-delay={ser.id * 100}>
                        {ser.icon}
                        {ser.title}
                    </button>
                ))}
            </div>
            <div className="bg-white rounded-2xl md:rounded-3xl shadow-md md:shadow-xl p-6 sm:p-8
            mb-12 md:mb-16 border border-gray-100"
            data-aos="fade-up"
            data-aos-delay="200">
                {services.filter(ser => ser.id === activateService).map(ser => (
                    <div key={ser.id} className="flex flex-col lg:flex-row gap-6 md:gap-10">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6"
                        data-aos="fade-right"
                        data-aos-delay="300">
                            <div className={`w-12 h-12 rounded-lg sm:rounded-xl flex items-center
                            justify-center ${ser.color} bg-opacity-10`}>
                                <div className={ser.iconColor}>
                                    {ser.icon}
                                </div>
                            </div>
                            <h3 className="text-xl sm:text-3xl font-bold text-indigo-950">
                                {ser.title}
                            </h3>
                        </div>
                        <p 
                        className="text-sm sm:text-base text-indigo-950 mb-2 sm:mb-4 leading-relaxed"
                        data-aos="fade-right"
                        data-aos-delay="350">
                            {ser.desc}
                        </p>
                        <p 
                        className="text-sm sm:text-base text-indigo-950 mb-2 sm:mb-4 leading-relaxed"
                        data-aos="fade-right"
                        data-aos-delay="350">
                            {ser.ask}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 mb-6 sm:mb-8"
                        data-aos="fade-up"
                        data-aos-delay="400">
                            {ser.features.map((feature, idx) => (
                                <div
                                key={idx}
                                className="flex items-center gap-2"
                                data-aos="fade-up"
                                data-aos-delay={450 + (idx * 50)}>
                                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 shrink-0"/>
                                    <span className="text-indigo-950 text-sm sm:text-base">
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-center lg:justify-start">
                            <button className={`px-4 py-2 md:px-10 md:py-4 ${ser.butColor} text-white
                            rounded-full font-medium transition-all shadow-md hover:shadow-lg flex items-center
                            gap-2 text-sm sm:text-base group`}>
                                Ambil Layanan Ini
                                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform"/>
                            </button>
                        </div>
                    </div>
                    <div className="flex-1 mt-6 lg:mt-0"
                    data-aos="zoom-in"
                    data-aos-delay="500">
                        <div className="w-full h-60 sm:h-72 md:h-80 overflow-hidden shadow-lg rounded-xl
                        md:rounded-2xl">
                            <img src={ser.image} alt={ser.title} 
                            className="object-cover w-full transform hover:scale-105 transition-transform
                            duration-700"/>
                        </div>
                    </div>
                    </div>
                ))}
            </div>
            <div className="flex flex-col py-12 lg:flex-row gap-12 items-start w-full max-w-6xl mx-auto px-4">
            <div className="w-full lg:w-1/2 space-y-8">
                {/* Judul di Kolom Kiri */}
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <Rocket className="w-5 h-5 md:w-8 md:h-8 text-indigo-950"/>
                    <h2 className="text-xl md:text-3xl font-bold text-indigo-950 text-left">
                        Alur Pengerjaan 
                    </h2>
                </div>
                <div className="w-full">
                    {experiences.map((exp, index) => (
                        <div
                            key={exp.id}
                            className={`relative pl-8 border-l-2 group transition-all duration-300
                                ${index === experiences.length - 1 ? 'border-l-transparent pb-0' : `${exp.borderColor} pb-12`}`}>
                            <div className={`absolute -left-2 top-0 w-4 h-4 rounded-full group-hover:scale-150 transition-transform duration-300 ${exp.dotColor}`}>
                            </div>
                            <div className={`rounded-2xl transition-all duration-300 ${exp.borderClass}`}>
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                                    <h4 className="text-lg md:text-xl font-bold text-indigo-950">
                                        {exp.position}
                                    </h4>
                                </div>                        
                                <p className="text-indigo-950/90 text-sm md:text-base leading-relaxed">
                                    {exp.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-4 bg-white backdrop-blur-sm p-6 rounded-2xl md:rounded-3xl shadow-xl">
                <h2 className="text-indigo-950 text-2xl font-medium">
                    Kenapa Memilih Kami ?
                </h2>
                {/* Poin 1 (Logo + Deskripsi) */}
                <div className="flex flex-col md:flex-row items-start gap-2 sm:gap-4 transition-all bg-transparent w-full">
                    <div className="shrink-0 w-6 h-6 sm:w-10 sm:h-10 flex items-center justify-center">
                        <Shield className="w-5 h-5 sm:h-6 sm:w-6 text-blue-500"/>
                    </div>
                    <div className="flex-1">
                        <h3 className="text-base sm:text-lg font-semibold text-indigo-950 mb-2">
                            Garansi Sampai Lulus
                        </h3>
                        <p className="text-indigo-950 text-xs sm:text-sm leading-relaxed">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                            Neque illo rem aspernatur vel nobis animi, mollitia expedita 
                            facere recusandae veniam!
                        </p>
                    </div>
                </div>
                {/* Poin 2 (Logo + Deskripsi) */}
                <div className="flex flex-col md:flex-row items-start gap-2 sm:gap-4 transition-all bg-transparent w-full">
                    <div className="shrink-0 w-6 h-6 sm:w-10 sm:h-10 flex items-center justify-center">
                        <Shield className="w-5 h-5 sm:h-6 sm:w-6 text-blue-500"/>
                    </div>
                    <div className="flex-1">
                        <h3 className="text-base sm:text-lg font-semibold text-indigo-950 mb-2">
                            Mentor Sesuai Bidang
                        </h3>
                        <p className="text-indigo-950 text-xs sm:text-sm leading-relaxed">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                            Neque illo rem aspernatur vel nobis animi, mollitia expedita 
                            facere recusandae veniam!
                        </p>
                    </div>
                </div>
                {/* Poin 3 (Logo + Deskripsi) */}
                <div className="flex flex-col md:flex-row items-start gap-2 sm:gap-4 transition-all bg-transparent w-full">
                    <div className="shrink-0 w-6 h-6 sm:w-10 sm:h-10 flex items-center justify-center">
                        <Shield className="w-5 h-5 sm:h-6 sm:w-6 text-blue-500"/>
                    </div>
                    <div className="flex-1">
                        <h3 className="text-base sm:text-lg font-semibold text-indigo-950 mb-2">
                            Bebas Plagiasi
                        </h3>
                        <p className="text-indigo-950 text-xs sm:text-sm leading-relaxed">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                            Neque illo rem aspernatur vel nobis animi, mollitia expedita 
                            facere recusandae veniam!
                        </p>
                    </div>
                </div>
                {/* Poin 4 (Logo + Deskripsi) */}
                <div className="flex flex-col md:flex-row items-start gap-2 sm:gap-4 transition-all bg-transparent w-full" >
                    <div className="shrink-0 w-6 h-6 sm:w-10 sm:h-10 flex items-center justify-center">
                        <Shield className="w-5 h-5 sm:h-6 sm:w-6 text-blue-500"/>
                    </div>
                    <div className="flex-1">
                        <h3 className="text-base sm:text-lg font-semibold text-indigo-950 mb-2">
                            Privasi Terjamin
                        </h3>
                        <p className="text-indigo-950 text-sm md:text-base leading-relaxed">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                            Neque illo rem aspernatur vel nobis animi, mollitia expedita 
                            facere recusandae veniam!
                        </p>
                    </div>
                </div>
            </div>
        </div>  
        </div>
    </section>
  );
};

export default Services
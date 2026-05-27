import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";


const Footer = () => {
    const socialLinks = [
        {icon: <FaFacebook className="text-lg"/>, href: '#', color:"hover:bg-blue-500" },
        {icon: <FaTwitter className="text-lg"/>, href: '#', color:"hover:bg-blue-500" },
        {icon: <FaInstagram className="text-lg"/>, href: '#', color:"hover:bg-blue-500" },
        {icon: <FaLinkedin className="text-lg"/>, href: '#', color:"hover:bg-blue-500" },
    ];

    const quickLinks = [
        {label: "Beranda", href: "#beranda"},
        {label: "Tentang Kami", href: "#tentangkami"},
        {label: "Perusahaan", href: "#perusahaan"},
        {label: "Layanan", href: "#layanan"},
        {label: "Testimoni", href: "#testimoni"},
        {label: "Kontak", href: "#kontak"},
    ];
    const services = [
        {label: "Pengerjaan Skripsi", href: "#pengerjaanskripsi"},
        {label: "Bimbingan Skripsi", href: "#bimbinganskripsi"},
        {label: "Olah Data Penelitian", href: "#olahdatapenelitian"},
        {label: "Pengerjaan Jurnal", href: "#pengerjaanjurnal"},
        {label: "Publish Jurnal", href: "#publishjurnal"}
    ];

       const contactInfo = [
        {
            icon: <Phone className="text-blue-500 text-xl mt-1 mr-4 shrink-0"/>,
            content: <a href="#" className="text-gray-400 hover:text-blue-500 transition">
                +62 822 2559 6862
            </a>
        },
        {
            icon: <Mail className="text-blue-500 text-xl mt-1 mr-4 shrink-0"/>,
            content: <a href="#" className="text-gray-400 hover:text-blue-500 transition">
                infoexample@gmail.com
            </a>
        },
        {
            icon: <MapPin className="text-blue-500 text-xl mt-1 mr-4 shrink-0"/>,
            content: <a href="#" className="text-gray-400 hover:text-blue-500 transition">
                Jl. Kemerdekaan Timur No. 32 RT3/RW6 Kesugihan Kidul Kec. Kesugihan Kab. Cilacap Jawa Tengah
            </a>
        }
    ];

    const legalLinks = [
        {text:"Privacy Policy", href:"#"},
        {text:"Terms of Service", href:"#"}
    ];

  return (
    <footer className="relative overflow-hidden bg-gray-800 text-white py-20 px-4 sm:px-6 md:px-8">
      <div className="grid grid-cols1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
        <div className="space-y-6">
          <div className="flex items-center text-2xl font-bold">
            LumiThesis
          </div>
          <p className="leading-relaxed text-gray-300 text-sm md:text-base">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Accusantium aperiam ullam non repellat minima assumenda.
          </p>
          <div className="flex gap-4">
            {socialLinks.map((social, idx) => (
              <a 
              key={idx}
              href={social.href}
              className={`w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center
              transition-colors ${social.color}`}>
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <h3 className="text-xl font-semibold border-b-3 border-blue-500 pb-2 inline-block">
            Informasi
          </h3>
          <ul className="space-y-3">
            {quickLinks.map((link, index) => (
              <li
              key={index}>
                <a href={link.href}
                className="text-gray-300 hover:text-blue-500 transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <h3 className="text-xl font-semibold border-b-3 border-blue-500 pb-2 inline-block">
            Layanan Kami
          </h3>
          <ul className="space-y-3">
            {services.map((service, index) => (
              <li
              key={index}>
                <a href={service.href}
                className="text-gray-300 hover:text-blue-500 transition-colors">
                  {service.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <h3 className="text-xl font-semibold border-b-3 border-blue-500 pb-2 inline-block">
            Hubungi Kami
          </h3>
          <ul className="space-y-3">
              {contactInfo.map((info, index)=>(
              <li key={index} 
               className="flex items-start text-gray-300 hover:text-blue-500 transition-colors">
                {info.icon}
                {info.content}
              </li>
          ))}
          </ul>
        </div>
      </div>
      <section className="container mx-auto px-4">
            <div className="pt-8 border-t border-gray-300 flex flex-col md:flex-row justify-between items-center">
                <p className="text-gray-300 text-sm mb-4 md:mb-0">
                    &copy; {new Date().getFullYear()} Scholar Sync Institute. All rights reserved.
                </p>
                <nav aria-label="legal links">
                    <ul className="flex space-x-6">
                        {legalLinks.map((link, index)=>(
                            <li key={index}>
                                <a href={link.text} className="text-gray-300 hover:text-blue-500 text-sm transition-colors">
                                    {link.text}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
            </section>
    </footer>
  )
}

export default Footer
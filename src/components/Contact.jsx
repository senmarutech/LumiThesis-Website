import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaPhoneAlt } from "react-icons/fa"
import contactImg from '../assets/contact.png'
import { Circle } from "lucide-react";

const Contact = () => {
    const contactItems = [
        {
            icon: <FaMapMarkerAlt className="text-blue-500 text-xl"/>,
            title: "Alamat",
            content: (
                <p className="text-indigo-950 text-sm md:text-base">
                    Jl. Kemerdekaan Timur No. 32 RT3/RW6 Kesugihan Kidul Kec. Kesugihan Kab. Cilacap Jawa Tengah
                </p>
            )
        },
        {
            icon: <FaPhoneAlt className="text-blue-500 text-xl"/>,
            title: "Nomor Telepon",
            content: (
                <p className="text-indigo-950 text-sm md:text-base">
                    Pesan Sekarang: <a href="#" className="hover:text-blue-500">+62 822 2559 6862</a><br />
                </p>
            )
        },
        {
            icon: <FaEnvelope className="text-blue-500 text-xl"/>,
            title: "Email",
            content: (
                <p className="text-indigo-950 text-sm md:text-base">
                    <a href="#" className="hover:text-blue-500">infoexample@gmail.com</a><br />
                    <a href="#" className="hover:text-blue-500">infoexample@gmail.com</a>
                </p>
            )
        },
        {
            icon: <FaClock className="text-blue-500 text-xl"/>,
            title: "Jam Kerja",
            content: (
                <p className="text-indigo-950 text-sm md:text-base">
                    Senin - Kamis : 09:00  - 20:00 <br />
                    Jum'at : 14:00 - 20:00 <br />
                    Sabtu - Minggu : Tutup
                </p>
            )
        },
    ];

    const services = [
        {value: "bimbingan", label: "Bimbingan Skripsi"},
        {value: "olahdata", label: "Olah Data Penelitian"},
        {value: "jurnal", label: "Pengerjaan Jurnal"},
        {value: "publish", label: "Publish Jurnal"},
        {value: "lain", label: "Lainnya"},
    ];

  return (
    <article id="kontak" className="relative overflow-hidden py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto px-4">
            <div 
            className="flex flex-col lg:flex-row items-center justify-center text-center mb-6"
            data-aos="fade-down">
                <div className="flex-1 max-w-2xl mx-auto space-y-6 mb-10 lg:mb-0">
                        <h2 className="text-3xl font-grotesk sm:text-5xl text-indigo-950">
                            Hubungi <span className="text-blue-500 font-bold">Kami</span>
                        </h2>
                        <div className="flex justify-center gap-3 mt-4">
                            <Circle className="text-blue-500 w-5 h-5"/>
                            <Circle className="text-blue-500 w-5 h-5"/>
                            <Circle className="text-blue-500 w-5 h-5"/>
                        </div>
                </div>
            </div>
            <main className="flex flex-col lg:flex-row gap-12">
                <aside 
                data-aos='fade-up'
                data-aos-delay='500'
                className="lg:w-2/5">
                    <section className="bg-white rounded-2xl shadow-xl p-8 h-full">
                        <h2 className="text-2xl font-bold text-indigo-950 mb-6">Informasi Kita</h2>
                        <address className="space-y-6">
                            {contactItems.map((item, index) => (
                                <article key={index} className="flex items-start">
                                    <figure className="bg-blue-100 p-3 rounded-full mr-4 shrink-0">
                                        {item.icon}
                                    </figure>
                                    <div>
                                        <h3 className="font-medium text-indigo-950 mb-1">{item.title}</h3>
                                        {item.content}
                                    </div>
                                </article>
                            ))}
                        </address>
                        <figure className="mt-8 rounded-xl overflow-hidden shadow-md">
                            <img 
                            src={contactImg}
                            className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                            width="400"
                            height="200"
                            loading="lazy"/>
                        </figure>
                    </section>
                </aside>
                <section
                data-aos='fade-up'
                data-aos-delay='600'
                className="lg:w-3/5">
                    <div className="bg-white rounded-2xl shadow-xl p-8 h-full">
                        <h2 className="text-2xl font-bold text-indigo-950 mb-6">Kirim Pesan</h2>
                        <form className="space-y-6">
                            <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-indigo-950 text-sm md:text-base font-medium mb-2">Nama Lengkap</label>
                                    <input 
                                    type="text"
                                    id='name'
                                    name='name'
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2
                                    focus:ring-blue-500 focus:border-transparent outline-none text-xs md:text-sm"
                                    placeholder="Nama Lengkap"
                                    required/>
                                </div>
                                <div>
                                    <label className="block text-indigo-950 text-sm md:text-base  font-medium mb-2">Nomor Telepon</label>
                                    <input 
                                    type="tel"
                                    id='phone'
                                    name='phone'
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2
                                    focus:ring-blue-500 focus:border-transparent outline-none text-xs md:text-sm"
                                    placeholder="+62 XXX XXXX XXXX"
                                    required/>
                                </div>
                            </fieldset>
                            <div>
                                <label className="block text-indigo-950 text-sm md:text-base  font-medium mb-2">Alamat Email</label>
                                    <input 
                                    type="email"
                                    id='email'
                                    name='email'
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2
                                    focus:ring-blue-500 focus:border-transparent outline-none text-xs md:text-sm"
                                    placeholder="infoexample@gmail.com"
                                    required/>
                            </div>
                            <div>
                                <label className="block text-indigo-950 text-sm md:text-base  font-medium mb-2">Pilih Topik</label>
                                <select
                                    id='service'
                                    name='service'
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg pr-10 focus:ring-2
                                    focus:ring-blue-500 focus:border-transparent outline-none text-xs md:text-sm"
                                    required>
                                    <option value="">Pengerjaan Skripsi</option>
                                    {services.map((service)=>(
                                        <option key={service.value} value={service.value}>
                                            {service.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-indigo-950 text-sm md:text-base font-medium mb-2">Pesan</label>
                                    <textarea 
                                    type="message"
                                    rows='5'
                                    name='message'
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2
                                    focus:ring-blue-500 focus:border-transparent outline-none text-xs md:text-sm"
                                    placeholder="Sampaikan kekhawatiran atau pertanyaan Anda kepada kami."
                                    required/>
                            </div>
                            <div>
                                <button
                                type="submit"
                                className='w-full px-6 md:px-8 py-3 md:py-4 bg-blue-500 text-white rounded-full font-semibold
                                text-sm md:text-base shadow-lg hover:bg-indigo-950 transition-all
                                duration-300 flex items-center justify-center gap-2 group'>
                                <span> Kirim Pesan </span>
                                <FaPaperPlane className='text-sm md:text-base group-hover:translate-x-1 transition-transform
                                group-hover:-translate-y-1'/>
                                </button>
                            </div>
                        </form>
                    </div>
                </section>
            </main>
            <figure
            data-aos='fade-up'
            data-aos-delay='600'
            className="mt-16 bg-white rounded-2xl shadow-xl overflow-hidden">
                <iframe 
                src="https://www.openstreetmap.org/export/embed.html?bbox=109.07123565673828%2C-7.651279150660497%2C109.13698196411134%2C-7.602107874702888&amp;layer=mapnik"
                width="100%"
                height="450"
                style={{ border:0 }}
                allowFullScreen=""
                loading="lazy"
                title="Clinic Location Map"
                className="rounded-2xl"
                aria-label="Map showing clinic location">
                </iframe>
            </figure>
        </div>
    </article>
  );
};

export default Contact
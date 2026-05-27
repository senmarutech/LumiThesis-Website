import { Award, Book, Circle } from "lucide-react"
import hero from '../assets/hero.png'
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="beranda" className="relative overflow-hidden py-20 px-4
    sm:px-6 md:px-8 flex flex-col lg:flex-row items-center justify-between">
        <div className="flex-1 lg:ml-28 w-full mx-auto max-w-xl space-y-6 relative z-20">
            <h2 
            className="text-4xl leading-tight font-grotesk font-bold sm:text-6xl text-indigo-950 text-center lg:text-left"
            data-aos="fade-right"
            data-aos-delay="100">
                Jasa Pengerjaan <span className="text-blue-500">Skripsi</span> dan <span className="text-blue-500">Tesis</span><br />Profesional
            </h2>
            <p 
            data-aos="fade-right"
            data-aos-delay="100"
            className="text-indigo-950 text-center lg:text-left
                mx-auto max-w-xl text-sm md:text-base leading-relaxed">
                Percayakan skripsi dan tesis Anda pada layanan unggulan kami. Dapatkan panduan dari ahli untuk meraih keunggulan akademis yang Anda impikan. Hubungi kami sekarang dan mulailah perjalanan akademis Anda dengan langkah pasti menuju kesuksesan!
            </p>
            <div 
            data-aos="fade-right"
            data-aos-delay="200"
            className="flex gap-3 mt-4 justify-center lg:justify-start">
                <Circle className="w-5 h-5 text-blue-500"/>
                <Circle className="w-5 h-5 text-blue-500"/>
                <Circle className="w-5 h-5 text-blue-500"/>
            </div>
            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-48 items-center lg:items-start">
                <div 
                data-aos="zoom-in"
                data-aos-delay="200"
                className="bg-white w-72 rounded-3xl p-6 border border-gray-100 shadow-lg lg:shadow-xl transition">
                    <div className="ml-4 w-10 h-10 flex items-center justify-center rounded-lg
                    bg-blue-100 mb-4">
                        <span className="text-blue-500 text-xl">
                            <Book className="text-blue-600 w-6 h-6 md:w-7 md:h-7"/>
                        </span>
                    </div>
                    <h3 className="ml-4 text-base md:text-lg font-semibold text-indigo-950">
                        Lorem, ipsum dolor.
                    </h3>
                    <p className="ml-4 text-indigo-950 text-sm md:text-base mt-2">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                </div>
                <div 
                data-aos="zoom-in"
                data-aos-delay="300"
                className="bg-white w-72 rounded-3xl p-6 border border-gray-100 shadow-lg lg:shadow-xl transition">
                    <div className="ml-4 w-10 h-10 flex items-center justify-center rounded-lg
                    bg-blue-100 mb-4">
                        <span className="text-blue-500 text-xl">
                            <Award className="text-blue-600 w-6 h-6 md:w-7 md:h-7"/>
                        </span>
                    </div>
                    <h3 className="ml-4 text-base md:text-lg font-semibold text-indigo-950">
                        Lorem, ipsum dolor.
                    </h3>
                    <p className="ml-4 text-indigo-950 text-sm md:text-base mt-2">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </p>
                </div>
            </div>
        </div>
        <div
        className="flex-1 mt-12 lg:mt-0 lg:ml-12 relative w-full flex justify-center items-center"
        data-aos="fade-left"
        data-aos-delay="400">
            <div className="w-80 h-80 md:w-96 md:h-96 lg:w-150 lg:h-150
            overflow-hidden border-8 border-white shadow-lg lg:shadow-xl
            rounded-[60%_40%_30%_60%/60%_30%_70%_30%] z-10 relative">
                <img src={hero} alt="Hero" className="object-cover w-full h-full"/>
            </div>
            <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ 
            opacity: 1, 
            scale: 1,
            y: [0, -15, 0] 
            }}
            viewport={{ once: true }}
            transition={{ 
              y: {
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut"
              },
              default: { duration: 0.6 }
            }}
            className="absolute top-4 right-4 md:right-12 lg:right-16 z-20 flex items-center gap-3 bg-white px-5 py-3 
            rounded-2xl shadow-2xl border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-500 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                </div>    

                {/* Tulisan di dalam Badge */}
                <div className="flex flex-col pr-2">
                    <span className="text-[10px] tracking-wider font-bold text-indigo-950 uppercase leading-none mb-1">
                        Trusted By
                    </span>
                    <span className="text-sm font-extrabold text-indigo-950 leading-none whitespace-nowrap">
                        1000+ <span className="font-semibold text-indigo-950">Students</span>
                    </span>
                </div>

            </motion.div>
        </div>
    </section>
  );
};

export default Hero
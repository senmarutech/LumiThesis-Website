import { useEffect, useState } from "react"
import { AnimatePresence, motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaQuoteLeft, FaStar, FaUserCircle } from "react-icons/fa";
import { Circle } from "lucide-react";

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const [autoplay, setAutoplay] = useState(true);

    const testimonials = [
        {id: 1, name: 'Anonim', role: 'Mahasiswa Informatika', rating: 4,
            content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam optio aperiam et, rem magni voluptate!'
        },
        {id: 2, name: 'Anonim', role: 'Mahasiswa Ekonomi', rating: 5,
            content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam optio aperiam et, rem magni voluptate!'
        },
        {id: 3, name: 'Anonim', role: 'Mahasiswi Pendidikan', rating: 4,
            content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam optio aperiam et, rem magni voluptate!'
        },
        {id: 4, name: 'Anonim', role: 'Mahasiswa Hukum', rating: 4,
            content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam optio aperiam et, rem magni voluptate!'
        }
    ];

    useEffect(() => {
        let interval;
        if (autoplay) interval = setInterval(() => {
            setDirection(1);
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [currentIndex, autoplay, testimonials.length]);

    const variants = {
        enter: (direction) => ({ x: direction > 0 ? 300 : -300, opacity: 0}),
        center: { x:0, opacity:1, transition: {duration: 0.5}},
        exit: (direction) => ({ x: direction < 0 ? 300 : -300, opacity: 0, transition: { duration: 0.5}
        })
    };
  return (
    <section id="testimoni" className="relative overflow-hidden py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16"
            data-aos="fade-down">
                <h2 className="text-3xl font-grotesk sm:text-5xl text-indigo-950">
                    Apa Yang Mereka<span className="text-blue-500 font-bold"> Katakan</span> ?
                </h2>
                <div className="flex justify-center gap-3 mt-4">
                            <Circle className="text-blue-500 w-5 h-5"/>
                            <Circle className="text-blue-500 w-5 h-5"/>
                            <Circle className="text-blue-500 w-5 h-5"/>
                        </div>
            </div>
            <div className="relative max-w-4xl mx-auto">
                <div className="relative h-100 md:h-87.5 flex items-center
                justify-center">
                    <AnimatePresence
                    initial={false}
                    custom={direction} mode="wait">
                        <motion.div
                        key={currentIndex} 
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="absolute w-full">
                            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10
                            border border-slate-200">
                                <FaQuoteLeft className="text-blue-500 mb-6"/>
                                <p className="text-lg md:text-xl text-indigo-950 mb-8
                                leading-relaxed">
                                    {testimonials[currentIndex].content}
                                </p>
                                <div className="flex gap-1 mb-6">
                                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                        <FaStar key={i} className="text-yellow-400" size={20}/>
                                    ))}
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-full
                                    bg-blue-500  flex items-center justify-center">
                                        <FaUserCircle className="text-white" size={40}/>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-base md:text-lg text-indigo-950">
                                            {testimonials[currentIndex].name}
                                        </h4>
                                        <p className="text-blue-500 text-sm md:text-base">
                                            {testimonials[currentIndex].role}
                                        </p>
                                    </div>
                                </div>
                                <motion.div className="absolute inset-0 rounded-2xl pointer-events-none"
                                animate={{ 
                                    boxShadow: [
                                        "0 0 20px rgba(6, 182, 212, 0.1)",
                                        "0 0 40px rgba(6, 182, 212, 0.2)",
                                        "0 0 20px rgba(6, 182, 212, 0.1)",
                                    ]}}
                                    transition={{ duration: 3, repeat: Infinity }}>
                                </motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Icon Left */}
                <motion.button
                onClick={() => {setDirection(-1); setCurrentIndex((prev) => (
                    prev - 1 + testimonials.length
                ) % testimonials.length); setAutoplay(false);
                setTimeout(() => setAutoplay(true), 5000)
                }}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4
                md:-translate-x-12 w-12 h-12 rounded-full bg-white shadow-lg flex items-center
                justify-center text-blue-500 border border-slate-200 hover:scale-110 transition-all
                duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}>
                    <FaChevronLeft size={20}/>
                </motion.button>

                {/* Icon Right */}
                <motion.button
                onClick={() => {setDirection(1); setCurrentIndex((prev) => (
                    prev + 1 ) % testimonials.length); setAutoplay(false);
                setTimeout(() => setAutoplay(true), 5000)
                }}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4
                md:translate-x-12 w-12 h-12 rounded-full bg-white shadow-lg flex items-center
                justify-center text-blue-500 border border-slate-200 hover:scale-110 transition-all
                duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}>
                    <FaChevronRight size={20}/>
                </motion.button>
                <div className="flex justify-center gap-3 mt-8">
                    {testimonials.map((_, index) => (
                        <motion.div
                        key={index}
                        onClick={() => { setDirection(index > currentIndex
                            ? 1
                            : -1); setCurrentIndex(index); setAutoplay(false);
                            setTimeout(() => setAutoplay(true), 5000);}}
                            className={`h-3 rounded-full transition-all duration-300
                            ${index === currentIndex
                                ? 'w-10 bg-blue-500'
                                : 'w-3 bg-slate-300'
                            }`}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            animate={index === currentIndex ? {
                                boxShadow: [
                                    "0 0 5px rgba(6, 182, 212, 0.3)",
                                    "0 0 15px rgba(6, 182, 212, 0.6)",
                                    "0 0 5px rgba(6, 182, 212, 0.3)",
                                ]} : {}}
                                transition={{ duration: 2, repeat: index === currentIndex ? Infinity : 0 }}>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  )
}

export default Testimonials
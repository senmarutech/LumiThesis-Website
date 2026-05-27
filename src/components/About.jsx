import { ArrowRight, Circle } from 'lucide-react'
import about from '../assets/about.png'
import {ChatBubbleLeftRightIcon} from "@heroicons/react/24/solid";
const About = () => {
  return (
    <section id="tentangkami" className="relative overflow-hidden py-20 px-4 md:px-12 lg:px-20 flex flex-col lg:flex-row
    items-center justify-between">
        <div className='flex-1 w-full lg:mr-8 xl:mr-12 relative order-2
        lg:order-1 mt-10 lg:mt-0'>
            <div className=" w-full max-w-md mx-auto lg:max-w-xl h-75 sm:h-87.5 md:h-100 lg:h-125
            overflow-hidden shadow-lg md:shadow-xl relative z-10 -rotate-2
            rounded-[40%_60%_70%_30%/40%_50%_60%_60%] border-8 border-white hover:rotate-0 transition-transform
            duration-700"
            data-aos="fade-right"
            data-aos-delay="200">
                <img src={about} alt="About" 
                className="object-cover w-full h-full transform hover:scale-110 transition-transform
                duration-700"/>
            </div>
            <div className='hidden md:block absolute border-2 border-blue-500
            -bottom-4 -right-4 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full z-0'
            data-aos="zoom-in"
            data-aos-delay="600">

            </div>
            <div className='hidden md:block absolute border-2 border-blue-500
            -top-4 -left-4 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full z-0'
            data-aos="zoom-in"
            data-aos-delay="600">

            </div>
        </div>
        <div className='flex-1 w-full max-w-2xl mx-auto lg:mx-0 space-y-4 md:space-y-6 relative
        z-20 order-1 lg:order-2'>
            <div className='mb-6 md:mb-8' data-aos="fade-down">
                <h2 className='text-3xl sm:text-5xl font-grotesk text-indigo-950
                text-center lg:text-left'>
                    Tentang <span className='font-bold text-blue-500'> Kami</span>
                </h2>
                <div className='flex gap-3 mt-4 justify-center lg:justify-start'>
                    <Circle className='text-blue-500 w-5 h-5'/>
                    <Circle className='text-blue-500 w-5 h-5'/>
                    <Circle className='text-blue-500 w-5 h-5'/>
                </div>
            </div>
            <div className='space-y-2'>
            <p className='text-sm sm:text-base text-indigo-950  leading-relaxed
            text-center lg:text-left'
            data-aos="fade-left"
            data-aos-delay="100">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                Quibusdam ab molestias doloribus ex mollitia pariatur atque 
                labore maxime. Doloribus, cupiditate!
            </p>
            <div className=' border-l-4 border-blue-500 p-2'>
                <p className='text-base italic font-medium sm:text-lg text-blue-500 pl-4 leading-relaxed
                text-center lg:text-left'
                data-aos="fade-left"
                data-aos-delay="100">
                    "Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
                    Mollitia ea natus laudantium deleniti nam eaque molestiae, tenetur, 
                    cupiditate similique ullam optio. Exercitationem distinctio molestias 
                    aliquam earum iste ratione assumenda mollitia!"
                </p>
            </div>
            <p className='text-sm sm:text-base text-indigo-950  leading-relaxed
            text-center lg:text-left'
            data-aos="fade-left"
            data-aos-delay="100">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                Quibusdam ab molestias doloribus ex mollitia pariatur atque 
                labore maxime. Doloribus, cupiditate!
            </p>
            </div>
            {/* <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4 mt-6 md:mt-8'>
                <div className='bg-white p-4 md:p-6 rounded-xl md:rounded-2xl
                border border-gray-100 shadow-md md:shadow-lg transition-all
                hover:shadow-xl'
                data-aos="fade-right">
                    <div className='w-8 h-8 md:w-10 md:h-10 flex items-center
                    justify-center rounded-lg bg-blue-100 mb-3 md:mb-4'>
                        <Users className='text-blue-500 w-4 h-4 md:w-5 md:h-5'/>
                    </div>
                    <h3 className='text-base md:text-lg font-semibold text-indigo-950
                    mb-2'>
                        Tim Ahli
                    </h3>
                    <p className='text-indigo-950 text-sm md:text-base'>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                    </p>
                </div>
                <div className='bg-white p-4 md:p-6 rounded-xl md:rounded-2xl
                border border-gray-100 shadow-md md:shadow-lg transition-all
                hover:shadow-xl'
                data-aos="fade-left"
            data-aos-delay="100">
                    <div className='w-8 h-8 md:w-10 md:h-10 flex items-center
                    justify-center rounded-lg bg-blue-100 mb-3 md:mb-4'>
                        <Target className='text-blue-500 w-4 h-4 md:w-5 md:h-5'/>
                    </div>
                    <h3 className='text-base md:text-lg font-semibold text-indigo-950
                    mb-2'>
                        Terpercaya
                    </h3>
                    <p className='text-indigo-950 text-sm md:text-base'>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                    </p>
                </div>
            </div> */}
            <div className='flex justify-center flex-col sm:flex-row gap-4 lg:justify-start mt-6 md:mt-10'
            >
                <a href="#" className='px-4 py-2 md:px-10 md:py-4 rounded-full bg-blue-500
                text-white font-medium hover:bg-indigo-950 transition-all
                shadow-md hover:shadow-lg flex items-center gap-2 group text-sm md:text-base'>
                    Hubungi Kami
                    <ArrowRight className='h-4 w-4 md:h-5 md:w-5 group-hover:translate-x-1 transition-transform'/>
                </a>
                <a href="#kontak" className="px-4 py-2 md:px-10 md:py-4 rounded-full font-medium
                transition-all duration-300 flex items-center text-sm md:text-base justify-center
                border-2 border-blue-500 text-blue-500 hover:bg-white cursor-pointer">
                    <ChatBubbleLeftRightIcon className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                    Konsultasi
                </a>
            </div>
        </div>        
    </section>
  );
};

export default About
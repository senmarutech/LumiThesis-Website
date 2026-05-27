import { Circle, Shield, Star, Zap } from "lucide-react"


const Company = () => {
  return (
    <section id="perusahaan" className="relative overflow-hidden py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6 md:mb-8"
            data-aos="fade-down">
                <h2 className="text-3xl sm:text-5xl font-grotesk text-indigo-950">
                    Kenapa Harus di <span className="text-blue-500 font-bold">LumiThesis</span> ?
                </h2>
                <div className="flex justify-center gap-3 mt-4">
                    <Circle className="text-blue-500 w-5 h-5"/>
                    <Circle className="text-blue-500 w-5 h-5"/>
                    <Circle className="text-blue-500 w-5 h-5"/>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="relative w-full flex justify-center order-2 lg:order-1">
                    <div
                    className="w-full max-w-md lg:max-w-lg xl:max-w-xl h-120 lg:h-140 overflow-hidden
                    bg-blue-100 shadow-lg md:shadow-xl absolute top-0 z-0 border-8 border-white
                    rounded-[20%_20%_25%_25%/20%_20%_30%_30%] md:rounded-[30%_10%_20%_70%/60%_30%_70%_30%]"
                    data-aos="fade-right"
                    data-aos-delay="100">
                    </div>
                    <div className="relative z-10 p-4 sm:p-6 w-full max-w-md">
                        <div
                        className="flex items-start gap-4 sm:gap-6 p-4 transition-all
                        bg-transparent"
                        data-aos="fade-right"
                        data-aos-delay="200">
                            <div className="shrink-0 w-6 h-6 sm:w-10 sm:h-10 flex items-center justify-center">
                                <Star className="w-5 h-5 sm:h-6 sm:w-6 text-blue-500"/>
                            </div>
                            <div>
                                <h3 className="text-base sm:text-lg font-semibold text-indigo-950 mb-2">
                                    Lorem, ipsum dolor.
                                </h3>
                                <p className="text-indigo-950 text-sm sm:text-base">
                                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                                    Neque illo rem aspernatur vel nobis animi, mollitia expedita 
                                    facere recusandae veniam!
                                </p>
                            </div>
                        </div>
                        <div
                        className="flex items-start gap-4 sm:gap-6 p-4 transition-all
                        bg-transparent"
                        data-aos="fade-right"
                        data-aos-delay="200">
                            <div className="shrink-0 w-6 h-6 sm:w-10 sm:h-10 flex items-center justify-center">
                                <Shield className="w-5 h-5 sm:h-6 sm:w-6 text-blue-500"/>
                            </div>
                            <div>
                                <h3 className="text-base sm:text-lg font-semibold text-indigo-950 mb-2">
                                    Lorem, ipsum dolor.
                                </h3>
                                <p className="text-indigo-950 text-sm sm:text-base">
                                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                                    Neque illo rem aspernatur vel nobis animi, mollitia expedita 
                                    facere recusandae veniam!
                                </p>
                            </div>
                        </div>
                        <div
                        className="flex items-start gap-4 sm:gap-6 p-4 transition-all
                        bg-transparent"
                        data-aos="fade-right"
                        data-aos-delay="200">
                            <div className="shrink-0 w-6 h-6 sm:w-10 sm:h-10 flex items-center justify-center">
                                <Zap className="w-5 h-5 sm:h-6 sm:w-6 text-blue-500"/>
                            </div>
                            <div>
                                <h3 className="text-base sm:text-lg font-semibold text-indigo-950 mb-2">
                                    Lorem, ipsum dolor.
                                </h3>
                                <p className="text-indigo-950 text-sm sm:text-base">
                                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                                    Neque illo rem aspernatur vel nobis animi, mollitia expedita 
                                    facere recusandae veniam!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="relative order-1 lg:order-2">
                    <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8
                    flex flex-col justify-center"
                    data-aos="zoom-in"
                    data-aos-delay="200">
                        <div className="max-w-md mx-auto text-center">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-100
                            flex items-center justify-center mx-auto mb-4 sm:mb-6">
                                <Star className="w-8 h-8 sm:w-10 text-blue-500 sm:h-10"/>
                            </div>
                            <h3 className="text-xl sm:text-3xl text-blue-500 font-bold mb-3 sm:mb-4">
                                98% Customer Satisfaction
                            </h3>
                            <p className="mb-4 text-sm md:text-base text-indigo-950">
                                Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
                                Dolores vitae praesentium magnam?
                            </p>
                            <div className="flex justify-center gap-3 sm:gap-6">
                                <div
                                className="text-center"
                                data-aos="fade-up"
                                data-aos-delay="400">
                                    <div className="text-lg sm:text-2xl font-bold text-indigo-950">500+</div>
                                    <div className="text-xs sm:text-sm text-indigo-950">klien Skripsi & Tesis</div>
                                </div>
                                <div
                                className="text-center"
                                data-aos="fade-up"
                                data-aos-delay="400">
                                    <div className="text-lg sm:text-2xl font-bold text-indigo-950">5+</div>
                                    <div className="text-xs sm:text-sm text-indigo-950">Pengalaman</div>
                                </div>
                                <div
                                className="text-center"
                                data-aos="fade-up"
                                data-aos-delay="400">
                                    <div className="text-lg sm:text-2xl font-bold text-indigo-950">98%</div>
                                    <div className="text-xs sm:text-sm text-indigo-950">Rating Sukses</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Company
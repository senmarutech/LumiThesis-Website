import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        {name: 'Beranda', href: '#beranda'},
        {name: 'Tentang Kami', href: '#tentangkami'},
        {name: 'Perusahaan', href: '#perusahaan'},
        {name: 'Layanan', href: '#layanan'},
        {name: 'Testimoni', href: '#testimoni'},
        {name: 'Kontak', href: '#kontak'}
    ];

  return (
    <nav className="fixed w-full z-50 bg-white shadow-md">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
                {/* Logo */}
                <div
                className="flex items-center"
                data-aos='fade-right'
                data-aos-delay='200'>
                    <img src="" alt="" />
                    <span className="ml-2 text-lg font-semibold text-gray-900">
                        LumiThesis
                    </span>
                </div>
                <div className="hidden md:flex items-center space-x-8">
                    {navItems.map((item, index) => (
                        <a 
                        key={item.name}
                        href={item.href}
                        className="text-indigo-950 hover:text-blue-600 text-sm md:text-base font-sm
                        transition-colors duration-200"
                        data-aos='fade-down'
                        data-aos-delay={300 + (index * 50)}>
                            {item.name}
                        </a>
                    ))}
                </div>
                <div className="hidden md:flex items-center space-x-3">
                        {/* <a href="#">
                        <PhoneCall className=" w-5 h-5 text-sky-600 hover:text-indigo-950"/>
                        </a> */}
                        <a href="#kontak" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-indigo-950 transition-all shadow-md hover:shadow-lg text-sm md:text-base font-medium">
                            Konsultasi
                        </a>
                    </div>
                {/* Mobile Menu Button */}
                <button
                className="md:hidden text-indigo-950 hover:text-blue-600
                focus:outline-none"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                data-aos='fade-left'
                data-aos-delay='200'>
                    {isMenuOpen
                    ? <X className="h-6 w-6"/>
                    : <Menu className="h-6 w-6"/>}
                </button>
            </div>
            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute bg-white
                p-4 right-4 scale-95 mt-2 w-[50%] max-w-sm rounded-b-xl shadow-md">
                    <div className="flex flex-col space-y-0.5">
                        {navItems.map((item, index) => (
                            <a 
                            key={item.name}
                            href={item.href}
                            className="text-indigo-950 hover:text-blue-600 py-2 px-3
                            text-sm font-medium transition-colors duration-200 rounded-md
                            hover:bg-gray-100"
                            onClick={() => setIsMenuOpen(false)}
                            data-aos='fade-up'
                            data-aos-delay={100 + (index * 50)}>
                                {item.name}
                            </a>
                        ))}
                    </div>
                    <div className="mt-4">
                        <a href="#kontak" className="block text-center bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-950 transition text-sm font-medium w-full">
                            Konsultasi
                        </a>
                    </div>
                </div>  
            )}
        </div>
    </nav>
  );
};

export default Navbar
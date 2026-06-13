import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const MotionDiv = motion.div;

const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#portfolio' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const sectionIds = ['home', ...navLinks.map((link) => link.href.replace('#', ''))];

        const updateActiveSection = () => {
            const current = sectionIds.findLast((id) => {
                const section = document.getElementById(id);
                return section && section.offsetTop <= window.scrollY + 120;
            });

            setActiveSection(current || 'home');
        };

        updateActiveSection();
        window.addEventListener('scroll', updateActiveSection, { passive: true });
        return () => window.removeEventListener('scroll', updateActiveSection);
    }, []);

    return (
        <nav className="fixed w-full z-50 bg-white/85 backdrop-blur-md border-b border-gray-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between md:h-20">
                    <div className="flex-shrink-0 md:ml-8">
                        <a href="#home" className="text-xl font-bold tracking-tight text-[#1a1a1a] sm:text-2xl">
                            Pradeep<span className="text-accent">S</span>
                        </a>
                    </div>

                    <div className="hidden md:flex items-center gap-5">
                        <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-gray-50/80 px-1.5 py-1.5">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeSection === link.href.replace('#', '')
                                        ? 'bg-accent text-white shadow-[0_0_18px_rgba(139,94,74,0.28)]'
                                        : 'text-gray-600 hover:text-accent'
                                        }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                        <div className="flex items-center gap-3">
                            <a
                                href="https://github.com/PradeepSomannavar"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full border border-accent/40 p-2.5 text-accent transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
                                aria-label="GitHub"
                            >
                                <FaGithub size={18} />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/pradeep-somannavar"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full border border-accent/40 p-2.5 text-accent transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="rounded-lg border border-gray-300 p-2 text-gray-600 hover:text-[#1a1a1a] focus:outline-none"
                            aria-label="Toggle navigation"
                        >
                            {isOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <MotionDiv
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden bg-white/95 border-b border-gray-200"
                >
                    <div className="px-4 pt-3 pb-5 space-y-2">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors ${activeSection === link.href.replace('#', '')
                                    ? 'bg-accent text-white'
                                    : 'text-gray-700 hover:bg-gray-100 hover:text-accent'
                                    }`}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </MotionDiv>
            )}
        </nav>
    );
};

export default Navbar;

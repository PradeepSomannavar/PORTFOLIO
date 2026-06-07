import { motion } from 'framer-motion';
import { FaChevronDown, FaDownload, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

const MotionDiv = motion.div;
const MotionSpan = motion.span;

const Hero = () => {
    const nameWords = ['Hi,', 'I', 'am', 'Pradeep', 'Somannavar'];
    const mobileName = 'Pradeep Somannavar';

    return (
        <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-0 pt-28 sm:pt-32">
            <div className="pointer-events-none absolute left-4 top-24 h-36 w-px bg-gradient-to-b from-accent via-accent/60 to-transparent sm:hidden"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-4xl">
                    <MotionDiv
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="z-10 space-y-7 text-left md:pl-8"
                    >
                        <div className="space-y-5">
                            <h1 className="hidden whitespace-nowrap text-[clamp(1.1rem,5vw,2.5rem)] font-semibold leading-relaxed tracking-normal text-white sm:block">
                                {nameWords.map((word, index) => (
                                    <MotionSpan
                                        key={word}
                                        initial={{ opacity: 0, y: 24 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.45, delay: 0.15 + index * 0.12 }}
                                        className={`mr-1.5 inline-block sm:mr-2.5 ${index >= 3 ? 'font-[Georgia] font-bold italic text-accent' : 'font-sans text-white'}`}
                                    >
                                        {word}
                                    </MotionSpan>
                                ))}
                            </h1>

                            <div className="relative space-y-2 pb-2 sm:hidden">
                                <MotionDiv
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.45 }}
                                    className="text-xl font-semibold tracking-wide text-white"
                                >
                                    Hi, I am
                                </MotionDiv>
                                <MotionDiv
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.45, delay: 0.14 }}
                                    className="relative inline-block text-3xl font-black leading-tight tracking-tight text-white"
                                >
                                    {mobileName.split('').map((letter, index) => (
                                        <MotionSpan
                                            key={`${letter}-${index}`}
                                            initial={{ opacity: 0, y: 18, rotateX: -45 }}
                                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                            transition={{ duration: 0.32, delay: 0.18 + index * 0.025 }}
                                            className={`inline-block ${index >= 8 ? 'text-accent' : 'text-white'}`}
                                        >
                                            {letter === ' ' ? '\u00A0' : letter}
                                        </MotionSpan>
                                    ))}
                                </MotionDiv>
                                <MotionDiv
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ duration: 0.6, delay: 0.75 }}
                                    className="h-1 w-20 origin-left rounded-full bg-accent"
                                />
                            </div>

                            <p className="max-w-3xl text-base font-semibold leading-relaxed text-gray-200 sm:text-xl md:text-2xl">
                                <MotionSpan
                                    initial={{ opacity: 0, x: -18 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.45, delay: 0.78 }}
                                    className="inline-block sm:hidden"
                                >
                                    Software Developer | AI/ML Engineer
                                </MotionSpan>
                                <span className="hidden sm:inline">Software Developer | AI/ML Engineer building practical AI-powered web and machine learning solutions.</span>
                            </p>

                            <MotionDiv
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.35 }}
                                className="font-mono text-sm leading-relaxed text-gray-500 sm:hidden"
                            >
                                <span className="text-accent">&gt;</span> shipping AI ideas as clean, working software<span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-accent align-middle"></span>
                            </MotionDiv>
                        </div>

                        <MotionDiv
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.95 }}
                            className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4"
                        >
                            <a
                                href="#portfolio"
                                className="inline-flex justify-center rounded-full bg-accent px-8 py-3 font-semibold text-white shadow-[0_8px_24px_rgba(255,0,79,0.28)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d40042]"
                            >
                                Explore Projects
                            </a>
                            <a
                                href="/resume.pdf"
                                download="Pradeep_Somannavar_Resume.pdf"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-700 px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
                            >
                                <FaDownload /> Resume
                            </a>
                        </MotionDiv>

                        <MotionDiv
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 1.08 }}
                            className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1 text-gray-400"
                        >
                            <a href="https://github.com/PradeepSomannavar" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium transition-colors hover:text-accent">
                                <FaGithub /> GitHub
                            </a>
                            <a href="https://www.linkedin.com/in/pradeep-somannavar" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium transition-colors hover:text-accent">
                                <FaLinkedin /> LinkedIn
                            </a>
                            <a href="mailto:pradeep.s0636@gmail.com" className="inline-flex items-center gap-2 font-medium transition-colors hover:text-accent">
                                <FaEnvelope /> Gmail
                            </a>
                        </MotionDiv>

                    </MotionDiv>
                </div>
            </div>

            <a href="#about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-600 transition-colors hover:text-accent max-sm:flex">
                <span>Scroll</span>
                <FaChevronDown className="animate-bounce" />
            </a>
        </section>
    );
};

export default Hero;

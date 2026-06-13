import { motion } from 'framer-motion';
import { FaChevronDown, FaDownload, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

const MotionDiv = motion.div;
const MotionSpan = motion.span;

const Hero = () => {
    const nameWords = ['Hi,', 'I', 'am', 'Pradeep', 'Somannavar'];
    const mobileName = 'Pradeep Somannavar';

    const codeLines = [
        [{ text: '# pradeep.py', color: 'text-[#98c379]' }],
        [{ text: '' }],
        [{ text: 'class ', color: 'text-[#c678dd]' }, { text: 'Developer', color: 'text-[#61afef]' }, { text: ':', color: 'text-[#abb2bf]' }],
        [{ text: '    name ', color: 'text-[#e06c75]' }, { text: '= ', color: 'text-[#abb2bf]' }, { text: '"Pradeep Somannavar"', color: 'text-[#98c379]' }],
        [{ text: '    role  ', color: 'text-[#e06c75]' }, { text: '= ', color: 'text-[#abb2bf]' }, { text: '"AI/ML Engineer"', color: 'text-[#98c379]' }],
        [{ text: '' }],
        [{ text: '    def ', color: 'text-[#c678dd]' }, { text: 'build', color: 'text-[#61afef]' }, { text: '():', color: 'text-[#abb2bf]' }],
        [{ text: '        return ', color: 'text-[#c678dd]' }, { text: '"shipping AI ideas as clean software"', color: 'text-[#98c379]' }],
        [{ text: '' }],
        [{ text: '    def ', color: 'text-[#c678dd]' }, { text: 'stack', color: 'text-[#61afef]' }, { text: '():', color: 'text-[#abb2bf]' }],
        [{ text: '        return ', color: 'text-[#c678dd]' }, { text: '["Python", "LangChain",', color: 'text-[#98c379]' }],
        [{ text: '                "PyTorch", "SQL"]', color: 'text-[#98c379]' }],
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const lineVariants = {
        hidden: { opacity: 0, y: 8 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8f6f3] px-0 pt-16 sm:pt-32">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
                    <div className="max-w-xl">
                        <MotionDiv
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="z-10 space-y-5 text-left md:space-y-7 md:pl-8"
                    >
                        <div className="space-y-5">
                            <h1 className="hidden whitespace-nowrap text-[clamp(1.1rem,5vw,2.5rem)] font-semibold leading-relaxed tracking-normal text-[#1a1a1a] sm:block">
                                {nameWords.map((word, index) => (
                                    <MotionSpan
                                        key={word}
                                        initial={{ opacity: 0, y: 24 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.45, delay: 0.15 + index * 0.12 }}
                                        className={`mr-1.5 inline-block sm:mr-2.5 ${index >= 3 ? 'font-[Georgia] font-bold italic text-accent' : 'font-sans text-[#1a1a1a]'}`}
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
                                    className="text-xl font-semibold tracking-wide text-[#1a1a1a]"
                                >
                                    Hi, I am
                                </MotionDiv>
                                <MotionDiv
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.45, delay: 0.14 }}
                                    className="relative inline-block text-4xl font-black leading-tight tracking-tight text-[#1a1a1a]"
                                >
                                    {mobileName.split('').map((letter, index) => (
                                        <MotionSpan
                                            key={`${letter}-${index}`}
                                            initial={{ opacity: 0, y: 18, rotateX: -45 }}
                                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                            transition={{ duration: 0.32, delay: 0.18 + index * 0.025 }}
                                            className={`inline-block ${index >= 8 ? 'text-accent' : 'text-[#1a1a1a]'}`}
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

                            <p className="max-w-3xl text-sm font-semibold leading-relaxed text-gray-600 sm:text-xl md:text-2xl">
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
                                <span className="text-accent">&gt;</span> shipping AI ideas as clean, working software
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
                                className="inline-flex justify-center rounded-full bg-accent px-8 py-3 font-semibold text-white shadow-[0_8px_24px_rgba(139,94,74,0.28)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#6d4738]"
                            >
                                Explore Projects
                            </a>
                            <a
                                href="/resume.pdf"
                                download="Pradeep_Somannavar_Resume.pdf"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 px-8 py-3 font-semibold text-[#1a1a1a] transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
                            >
                                <FaDownload /> Resume
                            </a>
                        </MotionDiv>

                        <MotionDiv
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 1.08 }}
                            className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1 text-gray-500"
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
                    <div className="hidden lg:block self-center justify-self-end">
                        <MotionDiv
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="relative w-full max-w-lg"
                        >
                            <div className="overflow-hidden rounded-xl border border-white/5 bg-[#1e1e2e] shadow-2xl shadow-black/20">
                                <div className="flex items-center gap-2 border-b border-white/5 bg-[#181825] px-4 py-3">
                                    <div className="flex gap-1.5">
                                        <div className="h-3 w-3 rounded-full bg-[#ff5f57]"></div>
                                        <div className="h-3 w-3 rounded-full bg-[#febc2e]"></div>
                                        <div className="h-3 w-3 rounded-full bg-[#28c840]"></div>
                                    </div>
                                    <span className="ml-2 font-mono text-xs text-white/40">pradeep.py</span>
                                </div>
                                <div className="p-5 font-mono text-sm leading-6">
                                    <MotionDiv
                                        variants={containerVariants}
                                        initial="hidden"
                                        animate="visible"
                                    >
                                        {codeLines.map((line, i) => (
                                            <MotionDiv key={i} variants={lineVariants} className="flex">
                                                <span className="mr-4 w-5 select-none text-right text-white/20">{i + 1}</span>
                                                <span>
                                                    {line.map((segment, j) => (
                                                        <span key={j} className={segment.color}>{segment.text}</span>
                                                    ))}
                                                </span>
                                            </MotionDiv>
                                        ))}
                                        <MotionDiv variants={lineVariants} className="flex">
                                            <span className="mr-4 w-5 select-none text-right text-white/20">{codeLines.length + 1}</span>
                                            <span className="inline-block h-5 w-2 animate-pulse bg-[#c678dd]"></span>
                                        </MotionDiv>
                                    </MotionDiv>
                                </div>
                            </div>
                        </MotionDiv>
                    </div>
                </div>
            </div>

            <a href="#about" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium uppercase tracking-wide text-gray-600 transition-colors hover:text-accent max-sm:flex">
                <span>Scroll</span>
                <FaChevronDown className="animate-bounce" />
            </a>
        </section>
    );
};

export default Hero;

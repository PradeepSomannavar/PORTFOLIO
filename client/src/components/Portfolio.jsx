import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const MotionDiv = motion.div;

const getProjectBatchSize = () => {
    if (typeof window === 'undefined') {
        return 6;
    }

    return window.innerWidth < 768 ? 3 : 6;
};

const Portfolio = () => {
    const [batchSize, setBatchSize] = useState(getProjectBatchSize);
    const [visibleCount, setVisibleCount] = useState(getProjectBatchSize);

    const projects = [
        {
            _id: '1',
            title: 'Philomathic Autonomous Multi-Agent Research Engine',
            description: 'Autonomous multi-agent research engine that gathers context, analyzes information, and generates structured insights through coordinated AI agents.',
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1170&q=80',
            technologies: ['Python', 'LangChain', 'Multi-Agent', 'Streamlit'],
            demoLink: 'https://philomathic.streamlit.app/',
            repoLink: 'https://github.com/PradeepSomannavar/Philomathic-An-Autonomous-Multi-Agent-Research-Engine'
        },
        {
            _id: '2',
            title: 'NetFilterX-DPI',
            description: 'Multi-threaded deep packet inspection engine with real-time packet classification, TLS SNI analysis, and a React security policy dashboard.',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1170&q=80',
            technologies: ['JavaScript', 'Networking', 'Security', 'React'],
            demoLink: 'https://github.com/PradeepSomannavar/NetFilterX-DPI',
            repoLink: 'https://github.com/PradeepSomannavar/NetFilterX-DPI'
        },
        {
            _id: '3',
            title: 'CI/CD for Machine Learning',
            description: 'MLOps pipeline using GitHub Actions to train, validate, package, and deploy a drug classification model with a live ML interface.',
            image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1170&q=80',
            technologies: ['MLOps', 'GitHub Actions', 'Hugging Face', 'Skops'],
            demoLink: 'https://github.com/PradeepSomannavar/CICD-for-MachineLearning',
            repoLink: 'https://github.com/PradeepSomannavar/CICD-for-MachineLearning'
        },
        {
            _id: '4',
            title: 'Car Damage Detection',
            description: 'Computer vision project for detecting and classifying damaged vehicle regions to support faster inspection and assessment workflows.',
            image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1170&q=80',
            technologies: ['Python', 'Deep Learning', 'Computer Vision'],
            demoLink: 'https://github.com/PradeepSomannavar/CarDamageDetection',
            repoLink: 'https://github.com/PradeepSomannavar/CarDamageDetection'
        },
        {
            _id: '5',
            title: 'Netflix Data Analysis & Recommendation',
            description: 'EDA and NLP-based recommendation workflow using content metadata, feature engineering, and similarity-based recommendation logic.',
            image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=1170&q=80',
            technologies: ['Python', 'NLP', 'Data Analysis', 'Recommendation'],
            demoLink: 'https://github.com/PradeepSomannavar/Netflix-Data-Analysis-and-Recommendation-System',
            repoLink: 'https://github.com/PradeepSomannavar/Netflix-Data-Analysis-and-Recommendation-System'
        },
        {
            _id: '6',
            title: 'Suraksha AI',
            description: 'Flood and landslide risk prediction system that converts environmental signals into interactive risk assessment dashboards.',
            image: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1170&q=80',
            technologies: ['Python', 'Streamlit', 'Predictive Analytics'],
            demoLink: 'https://github.com/PradeepSomannavar/Suraksha-ai',
            repoLink: 'https://github.com/PradeepSomannavar/Suraksha-ai'
        },
        {
            _id: '7',
            title: 'Clinic AI Landing Page',
            description: 'Modern landing page concept for an AI-powered clinic platform, focused on clean healthcare UI, service positioning, and responsive presentation.',
            image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1170&q=80',
            technologies: ['React', 'UI Design', 'Healthcare', 'Landing Page'],
            demoLink: 'https://github.com/PradeepSomannavar/clinic-ai-landing-page',
            repoLink: 'https://github.com/PradeepSomannavar/clinic-ai-landing-page'
        },
        {
            _id: '8',
            title: 'Uber Trip Analysis and Forecasting',
            description: 'Data analysis and forecasting project for Uber trip patterns, including trend exploration, demand insights, and time-series prediction workflow.',
            image: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=1170&q=80',
            technologies: ['Python', 'EDA', 'Forecasting', 'Time Series'],
            demoLink: 'https://github.com/PradeepSomannavar/Uber-Trip-Analysis-and-Forecasting',
            repoLink: 'https://github.com/PradeepSomannavar/Uber-Trip-Analysis-and-Forecasting'
        },
        {
            _id: '9',
            title: 'CARSCANAI App',
            description: 'AI-powered car scanning application for vehicle inspection workflows, designed around damage analysis, diagnostic assistance, and practical automotive AI use cases.',
            image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1170&q=80',
            technologies: ['Python', 'AI/ML', 'Computer Vision', 'App'],
            demoLink: 'https://github.com/PradeepSomannavar/CARSCANAI_APP',
            repoLink: 'https://github.com/PradeepSomannavar/CARSCANAI_APP'
        },
        {
            _id: '10',
            title: 'MedInfer',
            description: 'Medical inference project built around AI-assisted health analysis, clinical prediction ideas, and structured model-driven decision support workflows.',
            image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1170&q=80',
            technologies: ['Python', 'Healthcare AI', 'Machine Learning', 'Inference'],
            demoLink: 'https://github.com/PradeepSomannavar/MedInfer',
            repoLink: 'https://github.com/PradeepSomannavar/MedInfer'
        },
        {
            _id: '11',
            title: 'NetSentryML',
            description: 'Network security machine learning project focused on traffic analysis, anomaly detection concepts, and intelligent monitoring for suspicious activity.',
            image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1170&q=80',
            technologies: ['Python', 'Cybersecurity', 'Machine Learning', 'Anomaly Detection'],
            demoLink: 'https://github.com/PradeepSomannavar/NetSentryML',
            repoLink: 'https://github.com/PradeepSomannavar/NetSentryML'
        },
        {
            _id: '12',
            title: 'NLP End-to-End Learning',
            description: 'End-to-end NLP learning repository covering text preprocessing, feature extraction, modeling, evaluation, and practical natural language processing workflows.',
            image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1170&q=80',
            technologies: ['Python', 'NLP', 'Text Processing', 'Machine Learning'],
            demoLink: 'https://github.com/PradeepSomannavar/nlp-end-to-end-learning',
            repoLink: 'https://github.com/PradeepSomannavar/nlp-end-to-end-learning'
        },
        {
            _id: '13',
            title: 'DeepLearning',
            description: 'Deep learning practice repository with neural network experiments, model training workflows, and learning implementations for core DL concepts.',
            image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1170&q=80',
            technologies: ['Python', 'Deep Learning', 'Neural Networks', 'Model Training'],
            demoLink: 'https://github.com/PradeepSomannavar/DeepLearning',
            repoLink: 'https://github.com/PradeepSomannavar/DeepLearning'
        },
        {
            _id: '14',
            title: 'QuickBlog',
            description: 'AI-powered blogging platform with content generation support, authentication-oriented structure, and a full-stack web app foundation for publishing workflows.',
            image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1170&q=80',
            technologies: ['MERN', 'AI Integration', 'Auth', 'Blog Platform'],
            demoLink: 'https://github.com/PradeepSomannavar/QuickBlog',
            repoLink: 'https://github.com/PradeepSomannavar/QuickBlog'
        },
        {
            _id: '15',
            title: 'KakeWalk',
            description: 'Food and bakery-focused web project built around a clean product browsing experience, modern UI structure, and responsive customer-facing pages.',
            image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1170&q=80',
            technologies: ['Web App', 'UI Design', 'Responsive', 'Frontend'],
            demoLink: 'https://github.com/PradeepSomannavar/KakeWalk',
            repoLink: 'https://github.com/PradeepSomannavar/KakeWalk'
        },
        {
            _id: '16',
            title: 'AI-Powered Property Document Verifier',
            description: 'AI document verification project for property records, focused on extracting key information, validating document details, and supporting safer real-estate workflows.',
            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1170&q=80',
            technologies: ['AI/ML', 'Document AI', 'OCR', 'Verification'],
            demoLink: 'https://github.com/PradeepSomannavar/ai-powered-property-document-verifier',
            repoLink: 'https://github.com/PradeepSomannavar/ai-powered-property-document-verifier'
        }
    ];

    const visibleProjects = projects.slice(0, visibleCount);
    const hasMoreProjects = visibleCount < projects.length;

    const handleViewMore = () => {
        setVisibleCount((current) => Math.min(current + batchSize, projects.length));
    };

    useEffect(() => {
        const updateBatchSize = () => {
            const nextBatchSize = getProjectBatchSize();
            setBatchSize(nextBatchSize);
            setVisibleCount((current) => (current <= batchSize ? nextBatchSize : current));
        };

        window.addEventListener('resize', updateBatchSize);
        return () => window.removeEventListener('resize', updateBatchSize);
    }, [batchSize]);

    return (
        <section id="portfolio" className="bg-black py-16 text-white md:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
                <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">My Work</h2>
                <p className="text-gray-500 text-sm text-center mb-10">
                    Showing {visibleProjects.length} of {projects.length} projects
                </p>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleProjects.map((project, index) => (
                        <MotionDiv
                            key={project._id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: (index % 6) * 0.06 }}
                            className="group relative overflow-hidden rounded-lg border border-gray-800 bg-[#0d0d0d] transition-all duration-300 hover:-translate-y-1 hover:border-accent/80 hover:bg-[#121212] hover:shadow-[0_10px_28px_rgba(255,0,79,0.16)]"
                        >
                            <div className="absolute left-0 top-0 h-full w-1 bg-accent opacity-70"></div>

                            <div className="relative h-32 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover opacity-80 transform group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
                                <div className="absolute inset-0 flex items-center justify-center space-x-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white text-black rounded-full hover:bg-accent hover:text-white transition-colors" aria-label={`${project.title} live link`}>
                                        <FaExternalLinkAlt />
                                    </a>
                                    <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white text-black rounded-full hover:bg-accent hover:text-white transition-colors" aria-label={`${project.title} source code`}>
                                        <FaGithub />
                                    </a>
                                </div>
                            </div>

                            <div className="p-4 pl-5">
                                <h3 className="text-lg font-bold mb-2 leading-snug group-hover:text-accent transition-colors">{project.title}</h3>
                                <p className="text-gray-400 text-xs mb-4 line-clamp-3 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5">
                                    {project.technologies.map((tech) => (
                                        <span key={tech} className="text-[11px] font-medium px-2 py-1 rounded-full bg-gray-900 text-gray-300 border border-gray-800">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </MotionDiv>
                    ))}
                </div>

                <div className="mt-10 flex justify-center">
                    {hasMoreProjects ? (
                        <button
                            type="button"
                            onClick={handleViewMore}
                            className="rounded-full border border-gray-700 px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
                        >
                            View More
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => setVisibleCount(batchSize)}
                            className="rounded-full border border-gray-700 px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
                        >
                            Show Less
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;

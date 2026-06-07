import { motion } from 'framer-motion';
import { FaCode, FaPaintBrush, FaMobileAlt } from 'react-icons/fa';

const MotionDiv = motion.div;

const Services = () => {
    const services = [
        {
            icon: <FaCode size={40} />,
            title: 'ML Model Development',
            description: 'Building and deploying robust machine learning models using Python, TensorFlow, and PyTorch.'
        },
        {
            icon: <FaPaintBrush size={40} />, // You might want to change icons later, but focusing on content now
            title: 'Data Analysis & Viz',
            description: 'Uncovering insights from complex datasets with advanced statistical analysis and visualization.'
        },
        {
            icon: <FaMobileAlt size={40} />,
            title: 'AI Integration',
            description: 'Integrating AI/ML capabilities into web and mobile applications for smarter user experiences.'
        }
    ];

    return (
        <section id="services" className="py-20 bg-black text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold mb-12 text-center">My Services</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <MotionDiv
                            key={index}
                            whileHover={{ y: -10 }}
                            className="bg-[#1a1a1a] p-8 rounded-xl hover:bg-[#222] transition-colors duration-300 group cursor-pointer border-t-2 border-transparent hover:border-accent"
                        >
                            <div className="text-accent mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {service.description}
                            </p>
                            <a href="#contact" className="inline-block mt-6 text-sm font-medium hover:text-accent transition-colors">
                                Learn more →
                            </a>
                        </MotionDiv>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

import { FaEnvelope, FaGithub, FaHeart, FaLinkedin, FaPhone } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="py-10 bg-[#f0ece8] border-t border-gray-200 text-center">
            <p className="text-gray-600 text-sm md:text-base mb-6 px-4">
                "Building useful AI starts with clear problems, clean systems, and consistent execution."
            </p>

            <div className="flex flex-wrap justify-center gap-5 mb-5 px-4">
                <FooterLink href="https://github.com/PradeepSomannavar" label="GitHub" icon={<FaGithub />} external />
                <FooterLink href="https://www.linkedin.com/in/pradeep-somannavar" label="LinkedIn" icon={<FaLinkedin />} external />
                <FooterLink href="mailto:pradeep.s0636@gmail.com" label="Gmail" icon={<FaEnvelope />} />
                <FooterLink href="tel:+916364739856" label="Phone" icon={<FaPhone />} />
                <FooterLink href="#contact" label="Contact" icon={<FaEnvelope />} />
            </div>

            <p className="text-gray-400 flex items-center justify-center gap-2 px-4">
                Made with <FaHeart className="text-accent" /> by Pradeep © {new Date().getFullYear()}
            </p>
        </footer>
    );
};

const FooterLink = ({ href, label, icon, external = false }) => (
    <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="inline-flex items-center gap-2 text-gray-400 hover:text-accent transition-colors text-sm font-medium"
    >
        {icon}
        {label}
    </a>
);

export default Footer;

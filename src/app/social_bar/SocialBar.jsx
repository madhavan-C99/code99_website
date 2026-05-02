import {
  FaInstagram,
  FaYoutube,
  FaFacebookF,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FaLinkedinIn } from 'react-icons/fa';
import './SocialBar.css';

export default function SocialBar() {
  const items = [
    { href: "https://www.instagram.com/code99_it_academy/", label: "Instagram", icon: <FaInstagram /> },
    { href: "https://www.facebook.com/code99itacademy/",  label: "Facebook",  icon: <FaFacebookF /> },
    { href: "https://www.youtube.com/@Code99ITAcademy",   label: "YouTube",   icon: <FaYoutube /> },
    { href: "https://x.com/code99training",               label: "X",         icon: <FaXTwitter /> },
    { href: "https://www.linkedin.com/company/code99itacademy/", label: "Linkedin",  icon: <FaLinkedinIn />},
  ];

  return (
    <nav className="social-bar-static">
      {items.map((item) => (
        <a
          key={item.label}
          className="social-item-static"
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
        >
          <span className="icon-static">{item.icon}</span>
        </a>
      ))}
    </nav>
  );
}

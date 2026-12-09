import { WHATSAPP_HREF } from '../data/courseData';
import { Icon } from './Icons';

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Enquire on WhatsApp"
    >
      <Icon name="whatsapp" size={20} />
      <span>WhatsApp</span>
    </a>
  );
}


import React from 'react';
import SectionTitle from './SectionTitle';
import { MailIcon } from './icons/MailIcon';
import { WhatsappIcon } from './icons/WhatsappIcon';
import { MessengerIcon } from './icons/MessengerIcon';


const ContactInfoCard: React.FC<{ icon: React.ReactNode; title: string; detail: string; link: string }> = ({ icon, title, detail, link }) => (
    <div className="text-center bg-secondary p-6 rounded-lg shadow-lg">
        <div className="text-accent inline-block mb-2">{icon}</div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-light/80 mb-2">{detail}</p>
        <a href={link} target="_blank" rel="noopener noreferrer" className="text-accent font-medium hover:underline">
            Write me &rarr;
        </a>
    </div>
);

const Contact: React.FC = () => {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Contact Me" subtitle="Get In Touch" />
        <div className="mt-12 grid md:grid-cols-2 gap-12">
            <div>
                 <h3 className="text-2xl font-bold text-center mb-8 text-light">Talk to me</h3>
                 <div className="space-y-6">
                    <ContactInfoCard icon={<MailIcon className="w-8 h-8"/>} title="Email" detail="user@email.com" link="mailto:user@email.com" />
                    <ContactInfoCard icon={<WhatsappIcon className="w-8 h-8"/>} title="WhatsApp" detail="+1 234-567-890" link="https://wa.me/1234567890" />
                    <ContactInfoCard icon={<MessengerIcon className="w-8 h-8"/>} title="Messenger" detail="user.fb123" link="https://m.me/user.fb123" />
                 </div>
            </div>
            <div>
                <h3 className="text-2xl font-bold text-center mb-8 text-light">Write me your project</h3>
                <form action="#" className="space-y-6">
                    <div>
                        <input type="text" placeholder="Your Name" className="w-full bg-secondary p-4 rounded-lg border-2 border-transparent focus:border-accent focus:outline-none transition-all duration-300" />
                    </div>
                     <div>
                        <input type="email" placeholder="Your Email" className="w-full bg-secondary p-4 rounded-lg border-2 border-transparent focus:border-accent focus:outline-none transition-all duration-300" />
                    </div>
                     <div>
                        <textarea placeholder="Your Message" rows={5} className="w-full bg-secondary p-4 rounded-lg border-2 border-transparent focus:border-accent focus:outline-none transition-all duration-300"></textarea>
                    </div>
                    <button type="submit" className="inline-block bg-accent text-primary font-bold py-3 px-8 rounded-lg shadow-lg shadow-accent/20 hover:bg-accent/90 transition-all duration-300">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import React from 'react';
import Title from '../components/Title';
import NewsletterBox from '../components/NewsletterBox';
import { assets } from '../assets/assets';
import { MapPin, Phone, Mail, Building2 } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-8 border-t border-gray-100 animate-fade-in">
      <div className="text-2xl text-center">
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28">
        <img className="w-full md:max-w-[480px] rounded-2xl shadow-md object-cover h-[380px]" src={assets.contact_img} alt="Contact Forever" />
        <div className="flex flex-col justify-center items-start gap-6">
          <p className="font-semibold text-xl text-gray-900 font-prata">Our Store Location</p>
          <div className="flex flex-col gap-3 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-black" /> 54709 Willms Station, Suite 350, Washington, USA
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-black" /> Tel: (415) 555-0132
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-black" /> Email: admin@forever.com
            </p>
          </div>

          <div className="pt-4">
            <p className="font-semibold text-xl text-gray-900 font-prata">Careers at Forever</p>
            <p className="text-gray-500 text-sm mt-2">Learn more about our teams and job openings.</p>
            <button className="border border-black px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-all duration-300 mt-4 shadow-sm">
              Explore Jobs
            </button>
          </div>
        </div>
      </div>

      <NewsletterBox />
    </div>
  );
};

export default Contact;

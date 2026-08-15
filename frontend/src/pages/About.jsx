import React from 'react';
import Title from '../components/Title';
import NewsletterBox from '../components/NewsletterBox';
import { assets } from '../assets/assets';

const About = () => {
  return (
    <div className="pt-8 border-t border-gray-100 animate-fade-in">
      <div className="text-2xl text-center">
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16 items-center">
        <img className="w-full md:max-w-[450px] rounded-2xl shadow-md object-cover h-[400px]" src={assets.about_img} alt="About Forever" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600 leading-relaxed text-sm">
          <p>
            Forever was born out of a passion for innovation and an unyielding desire to revolutionize the online shopping experience. Our journey began with a simple idea: to provide a platform where customers can easily discover, explore, and purchase a wide range of premium fashion products from the comfort of their homes.
          </p>
          <p>
            Since our inception, we've worked tirelessly to curate a diverse selection of high-quality apparel that caters to every taste and preference. From topwear and bottomwear to cozy winter collections, we offer something for everyone.
          </p>
          <b className="text-gray-900 text-base font-semibold">Our Mission</b>
          <p>
            Our mission at Forever is to empower customers with choice, convenience, and confidence. We are dedicated to delivering a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.
          </p>
        </div>
      </div>

      <div className="text-xl py-4">
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20 gap-4">
        <div className="border border-gray-200 px-10 md:px-16 py-8 md:py-16 flex flex-col gap-5 rounded-2xl bg-white shadow-sm flex-1">
          <b className="text-gray-900 text-base">Quality Assurance:</b>
          <p className="text-gray-500">We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
        </div>
        <div className="border border-gray-200 px-10 md:px-16 py-8 md:py-16 flex flex-col gap-5 rounded-2xl bg-white shadow-sm flex-1">
          <b className="text-gray-900 text-base">Convenience:</b>
          <p className="text-gray-500">With our user-friendly interface and hassle-free ordering process, shopping has never been easier.</p>
        </div>
        <div className="border border-gray-200 px-10 md:px-16 py-8 md:py-16 flex flex-col gap-5 rounded-2xl bg-white shadow-sm flex-1">
          <b className="text-gray-900 text-base">Exceptional Customer Service:</b>
          <p className="text-gray-500">Our team of dedicated professionals is here to assist you the entire way, ensuring your satisfaction is our top priority.</p>
        </div>
      </div>

      <NewsletterBox />
    </div>
  );
};

export default About;

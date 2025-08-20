import React from 'react';
import { BsGithub } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { FaYoutube } from "react-icons/fa6";

const Footer = () => {
    return (
	<footer className="footer bg-black footer-horizontal footer-center s text-primary-content p-10">
  <aside>
  <a className=" font-semibold -ml-2 text-2xl text-secondary ">
          Freelance <span className="-ml-1 lg:-ml-1.5 text-violet-400">Zone</span>{" "}
        </a>
    <p className="font-medium">
      One Zone. Endless Possibilities.
      <br />
     A marketplace where skills meet demand — and get rewarded. Trusted by freelancers and clients since 2020.
    </p>
    <p>Copyright © {new Date().getFullYear()} - All right reserved - arafatMr</p>
  </aside>
  <div className='flex gap-10'>
    <p>Contact:+971544448236</p> <p>Email: arafatmr42@gmail.com</p>
  </div>
  <div className='flex gap-10'><p><a href="#">Terms and Condition</a></p> <p><a href="#">Privacy policy</a></p> </div>
  <nav>
    <div className="flex  gap-10">
      <a href='https://github.com/arafat-mr' target='blank'>
      <BsGithub size={30}/>
      </a>
      <a href='https://www.facebook.com/share/1GtzAe3ho9/' target='blank'>
     <FaFacebook size={30}/>
      </a>
      <a href='https://www.instagram.com/4rafat.mr?igsh=MW83ZnkybW0wZjkycg==' target='blank'>
      <BsInstagram size={30}/>
      </a>
      <a href='https://youtube.com/@arafatmr-n3i?si=8NfuSWk5w2WlRYrg' target='blank'>
      <FaYoutube size={30}/>
      </a>
    </div>
  </nav>
</footer>

    );
};

export default Footer;
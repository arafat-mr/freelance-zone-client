import React  from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination,Autoplay } from 'swiper/modules';
import 'swiper/css/pagination';
import 'swiper/css';
import Aos from 'aos';
const Slider = () => {
    
    return (
        <div className='py-5 w-full'>
             <Swiper
              modules={[Pagination,Autoplay]}
              pagination={{clickable:true}}
              autoplay={{
      delay: 2000,       
      reverseDirection: false, 
      disableOnInteraction: true,
    }}
      spaceBetween={10}
      slidesPerView={1}
     
    >
      <SwiperSlide  >
        <div  className='w-11/12 mx-auto md:h-screen  '>
        <h3 className='text-center md:text-2xl font-semibold mb-3 bg-gradient-to-r from-pink-700 to-violet-800 bg-clip-text text-transparent'>Designing as a freelancer</h3>
         {/* <p className='text-xl text-center  '>In freelancing, design isn't a task — it's a language. And I speak it fluently.</p> */}
            <img className='w-full md:min-h-screen rounded-md  object-cover object-center  ' src="https://i.ibb.co/qMyxyJ2m/per-loov-4w-Okqi-XNP7-M-unsplash.jpg" alt="" />

        </div>
       
           
      </SwiperSlide>
      <SwiperSlide><div className='w-11/12  mx-auto '>
              <h3 className='text-center md:text-2xl font-semibold mb-3 bg-gradient-to-r from-pink-700 to-violet-800 bg-clip-text text-transparent'>Digital marketting as a freelancer</h3>

            <img className='w-full rounded-md md:min-h-screen object-cover object-center' src="https://i.ibb.co/ccnLysDT/pexels-photo-3777559.webp" alt="" />
        </div></SwiperSlide>
        <SwiperSlide><div className='w-11/12  mx-auto '>
                          <h3 className='text-center md:text-2xl font-semibold mb-3 bg-gradient-to-r from-pink-700 to-violet-800 bg-clip-text text-transparent'>      Freelance Data Analyst: Where insights meet independence.
 </h3>

            <img className='w-full  rounded-md md:min-h-screen object-cover object-center' src="https://i.ibb.co/fzQGJ6qb/pexels-photo-4065137.webp" alt="" />
        </div></SwiperSlide>
      <SwiperSlide><div className='w-11/12  mx-auto '>
                    <h3 className='text-center md:text-2xl font-semibold mb-3 bg-gradient-to-r from-pink-700 to-violet-800 bg-clip-text text-transparent'>The Bug Diaries: Life of a Freelance Developer </h3>

            <img className='w-full  rounded-md md:min-h-screen object-cover object-center' src="https://i.ibb.co/wZs1HRs5/pexels-photo-3791136.webp" alt="" />
        </div></SwiperSlide>
      
     
    </Swiper>
        </div>
    );
};

export default Slider;
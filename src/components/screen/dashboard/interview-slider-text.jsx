// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Autoplay, Pagination } from "swiper/modules";

const InterViewProcessSliderText = () => {
  return (
    <div className="border rounded-2xl bg-slider">
      <div className="p-6 relative">
        <Swiper
          pagination={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Pagination]}
          className="interview-swiper-text"
        >
          <SwiperSlide>
            <div className="bg-white p-4 rounded-lg border border-[#d7d7d7] space-y-4 mt-32 pb-9">
              <h3 className="text-dark text-2xl font-medium">
                Smart Interview Helper
              </h3>
              <p className="text-base text-boulder font-normal">
                At WonderWorksAI, we provide simple and effective AI services to
                help you in your professional journey. Whether you want to make
                meetings more productive or pass an interview, our AI-powered
                tools are here to support you. At WonderWorksAI, we provide
                simple and effective AI services to help you in your
                professional journey. Whether you want to make meetings more
                productive or pass an interview, our AI-powered tools are here
                to support you.
              </p>
            </div>
          </SwiperSlide>{" "}
          <SwiperSlide>
            <div className="bg-white p-4 rounded-lg border border-[#d7d7d7] space-y-4 mt-32 pb-9">
              <h3 className="text-dark text-2xl font-medium">
                AI-Powered Meeting Support
              </h3>
              <p className="text-base text-boulder font-normal">
                At WonderWorksAI, we provide simple and effective AI services to
                help you in your professional journey. Whether you want to make
                meetings more productive or pass an interview, our AI-powered
                tools are here to support you. At WonderWorksAI, we provide
                simple and effective AI services to help you in your
                professional journey. Whether you want to make meetings more
                productive or pass an interview, our AI-powered tools are here
                to support you.
              </p>
            </div>
          </SwiperSlide>{" "}
          <SwiperSlide>
            <div className="bg-white p-4 rounded-lg border border-[#d7d7d7] space-y-4 mt-32 pb-9">
              <h3 className="text-dark text-2xl font-medium">
                Smart Interview Helper
              </h3>
              <p className="text-base text-boulder font-normal">
                At WonderWorksAI, we provide simple and effective AI services to
                help you in your professional journey. Whether you want to make
                meetings more productive or pass an interview, our AI-powered
                tools are here to support you. At WonderWorksAI, we provide
                simple and effective AI services to help you in your
                professional journey. Whether you want to make meetings more
                productive or pass an interview, our AI-powered tools are here
                to support you.
              </p>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default InterViewProcessSliderText;

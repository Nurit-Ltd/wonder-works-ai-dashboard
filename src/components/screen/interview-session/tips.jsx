import { TipsIcon } from "../../../components/ui/svgs";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// Import required modules
import { Autoplay, Pagination } from "swiper/modules";

const tipsData = ["Try to smiley face.", "Be confident.", "Speak clearly."];

const Tips = () => {
  return (
    <div className="absolute bottom-4 right-4 overflow-hidden">
      <div className="w-[223px] h-[76px] p-3 border border-[#ececec] bg-white rounded-lg flex flex-col justify-between gap-2">
        <div className="flex items-center gap-2 w-[119px] h-6 p-1 bg-[#FFEEEC] text-primary text-[10px] font-dm-sans font-medium leading-3 rounded">
          <TipsIcon /> <p>AI Tips Generated</p>
        </div>
        <Swiper
          pagination={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Pagination]}
          className="interview-session"
        >
          {tipsData.map((tip, index) => (
            <SwiperSlide key={index}>
              <p className="text-dark text-xs font-dm-sans px-1">{tip}</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Tips;

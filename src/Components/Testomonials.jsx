import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import macro from "../assets/macro.webp";
import rdswedit from "../assets/rdnolt.webp";
import german from "../assets/german.webp";
import speed from "../assets/speed.webp";
import gg from "../assets/gg.webp";
import epoxy from "../assets/epoxy.webp";
// Import Swiper styles
import "swiper/css";
import ProjectCard from "./ProjectCard";
import Slide from "./Slide";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination,Autoplay } from "swiper/modules";
const slideDetails = [
  {
    id: 1,
    image: macro,
    title: "Macro",
    description:
      "Mohammad did a great job and put a lot of effort in it. After I asked him if that was really the maximum and I needed more performance, he went the extra mile and added something extra. Absolutely commendable and extremely good work. This man knows what he's doing.",
  },
  {
    id: 2,
    image: rdswedit,
    title: "rtsdewit",
    description:
      "Mohammad did a great job and put a lot of effort in it. After I asked him if that was really the maximum and I needed more performance, he went the extra mile and added something extra. Absolutely commendable and extremely good work. This man knows what he's doing.",
  },
  {
    id: 3,
    image: german,
    title: "mnxpt1",
    description:
      "Mohammad did a great job and put a lot of effort in it. After I asked him if that was really the maximum and I needed more performance, he went the extra mile and added something extra. Absolutely commendable and extremely good work. This man knows what he's doing.",
  },
  {
    id: 4,
    image: speed,
    title: "billio",
    description:
      "Mohammad Usman truly exceeded my expectations with his code expertise and professionalism. Working with him was a breeze; he was polite, quick to respond, and delivered everything right on time. HIGHLY recommended! 👏",
  },
  {
    id: 5,
    image: gg,
    title: "revans384",
    description:
      "Mohammad is the best developer I've ever worked with. Excellent communication. Beyond tenacious. Stayed on the project until a major, extremely complicated problem was solved. I recommend him highly! A JavaScript and Webflow master. Fantastic attitude! He's a gem.",
  },
  {
    id: 6,
    image: epoxy,
    title: "raptureinc88",
    description:
      "This guy worked very hard to get me a high speed score on my website. He took me from 60-92 when nobody else could get it done. I highly recommend him!!!",
  },
];

export default function Testomonials() {
  return (
    <Swiper
      modules={[Navigation, Pagination,Autoplay]}
      spaceBetween={35}
      slidesPerView={3}
      onSlideChange={() => console.log("slide change")}
      onSwiper={(swiper) => console.log(swiper)}
        autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      breakpoints={{
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
        640: {
          slidesPerView: 1,
        },
      }}
    >
      {slideDetails.map((slide) => (
        <SwiperSlide>
          <Slide
            key={slide.id}
            image={slide.image}
            title={slide.title}
            description={slide.description}
          />
        </SwiperSlide>
      ))}
      ...
    </Swiper>
  );
}

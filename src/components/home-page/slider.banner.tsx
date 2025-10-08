"use client";
import React from "react";
import SubjectCard from "../card/subject.card";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { useSubjectPopular } from "@/hooks/useSubject";
import { LoadingIcon } from "../loading";
import { Pagination } from "swiper/modules";

export default function SliderBanner() {
  const { data, isLoading } = useSubjectPopular();
  if (isLoading) return <LoadingIcon />;
  return (
    data && (
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Subject</h2>
            <p className="text-xl text-gray-600">Select from our comprehensive collection of practice exams</p>
          </div>

          <Swiper
            modules={[Pagination]}
            spaceBetween={24}
            direction="horizontal"
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 30000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
            //   className="flex"
            wrapperClass="py-10"
          >
            {data.map((subject) => (
              <SwiperSlide className=" max-lg:px-[2%]" key={subject._id}>
                <SubjectCard {...subject} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    )
  );
}

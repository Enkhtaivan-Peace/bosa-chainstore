import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import './slider.css';
function Slider({ items, component }) {

  function renderComponent(item) {
    const Component = component
    return <Component {...item} />
  }
  return (
    <Swiper
      modules={[Navigation, Pagination, Scrollbar, A11y]}
      spaceBetween={50}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
      draggable
      grabCursor
    >
    {
        items?.map((item, idx) => (
            <SwiperSlide key={'slide-' + idx }>
                { renderComponent(item) }
            </SwiperSlide>
        ))
    }
  </Swiper>
  )
}

export default Slider
import React, { useRef, useState , useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import { GrNext, GrPrevious } from "react-icons/gr";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import './slider.css';
function Slider({ items, component }) {
  const [swiper, setSwiper] = useState(null);
  const [isFullInit, setIsFullInit] = useState(false);
	const prevRef = useRef(null);
	const nextRef = useRef(null);

  useEffect(() => {
		// swiper initialize хийх үед prevRef.current, nextRef.current undefined утгатай тул
		// next, prev товчийг ажиллуулж чадахгүй бна. иймээс доорхи байдлаар дахин re-render хийв.
		const initFullSwiper = setTimeout(() => {
			setIsFullInit(true);
		}, 1000);
		return () => clearTimeout(initFullSwiper);
	}, []);

  useEffect(() => {
		if (isFullInit) {
			if (swiper && swiper.navigation) {
				swiper.navigation.prevEl = prevRef?.current;
				swiper.navigation.nextEl = nextRef?.current;
				swiper.navigation.init();
				swiper.navigation.update();
			}
		}
	}, [swiper]);

  function renderComponent(item) {
    const Component = component
    return <Component {...item} />
  }
  return (
    <div className='relative w-full'>
      <Swiper
        className='w-full h-full'
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={50}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay
        onSlideChange={() => console.log('slide change')}
        onSwiper={(swiper) => setSwiper(swiper)}
        navigation={{ prevEl: prevRef?.current, nextEl: nextRef?.current }}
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
      <>
        <button ref={prevRef} className="btn-slider-control left-0">
          <GrPrevious className='control-icon' size={30} />
        </button>
        <button ref={nextRef} className="btn-slider-control right-0">
          <GrNext className='control-icon' color='#fff' size={30}  />
        </button>
      </>
  </div>
  )
}

export default Slider
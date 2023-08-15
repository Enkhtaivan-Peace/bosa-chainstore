import React, { useRef } from 'react'
import Container from 'a/components/ui/containers/Container'
import SectionTitle from 'a/components/ui/containers/section/SectionTitle'
import Image from 'next/image'
import useElementPosition from 'a/common/window/useElementPosition'
import useStoreRef from 'a/common/window/useStoreRefs'

function AboutUs() {
  const aboutRef = useRef(null)
  useElementPosition(aboutRef, { globalName: 'aboutUs' })
  useStoreRef(aboutRef, { globalName: 'aboutRef' })
  return (
    <section ref={aboutRef} className='text-center' id='section-about-us'>
        <Container>
          <div className='flex flex-col gap-4'>
            <SectionTitle>
              <h2>БИДНИЙ <span className='text-green-lighter'>ТУХАЙ</span></h2>
              <p className='big-p mt-3'>
                Бид байгуулагдсан цагаасаа эхлэн хэрэглэгчдийн өсөн нэмэгдэж буй хэрэгцээг баталгаатай, чанартай бараа бүтээгдэхүүнээр хангах зорилго тавин үйл ажиллагаагаа сайжруулан ажилласны үр дүнд “БОСА” гэдэг нэр нь хот хөдөөгийн хэрэглэгчдэд хэзээний танил болсонд баяртай байдаг.
              </p>
            </SectionTitle>
          </div>
          <article className='flex flex-col gap-6 lg:flex-row'>
              <Image 
                src={'/img/posts/about.jpg'} 
                width={630} 
                height={350} 
                alt='энэ бол тортой бараатай хүний зураг' 
              />
              <div className='flex flex-col gap-6 text-left'>
                <p className=''>
                  Монгол оронд зах зээлийн харилцаа үүсч хувийн өмч бий болох үед буюу 1990 онд “Номиндарь” ХЭАА байгуулагдаж, хүнсний бараа бүтээгдэхүүнийг худалдаалах чиглэлээрүйл ажиллагаагаа эхэлж, өнөөгийн БОСА ХХК буй болох үндэс суурь тавигдсан билээ.
                </p>
                <p>
                  1996 онд компани болон өргөжиж хүнсний бөөний худалдаа, сүлжээ дэлгүүрийн чиглэлээр 200 гаруй ажилтан албан хаагчтайгаар үйл ажиллагаагаа явуулж байна.
                </p>
                <p>
                   БОСА ХХК одоогоор Нийслэл хотод Баянгол, Баянзүрх, Сонгино хайрхан, Сүхбаатар, Хан-Уул, Налайх дүүргийн нутаг дэвсгэрт байрлах салбаруудаар хүнсний болон ахуйн хэрэглээний бараа бүтээгдэхүүнийг худалдаалдаг.
                </p>
              </div>
          </article>
        </Container>  
      </section>   
  )
}

export default AboutUs
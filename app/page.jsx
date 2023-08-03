import Image from 'next/image'
import { posts, subStores } from 'a/libs/data'
import PostCard from 'a/components/ui/card/PostCard'

import { HiArrowLeft, HiArrowRight } from 'react-icons/hi'
import StoreCard from 'a/components/ui/card/StoreCard'
import Container from 'a/components/ui/containers/Container'
import Grid from 'a/components/ui/containers/Grid'
import SectionTitle from 'a/components/ui/containers/section/SectionTitle'
import ParallaxBg from 'a/components/ui/containers/ParallaxBg'
export default function Home() {
  return (
    <>
      <section className='text-center'>
            <h3 className='text-green-lighter py-6'>БАТАЛГААТ ХҮНС, БАЙНГЫН ХЭРЭГЛЭЭ...</h3>
            <ParallaxBg imgUrl={'/img/bg.jpg'} minHeight={240} className="flex justify-center items-center">
                <Image 
                  src={'/img/foreground.png'} 
                  alt='ийм зураг байна' 
                  width={913} 
                  height={220}  
                />
              
            </ParallaxBg>
      </section> 
      <section className='text-center'>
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
      <section className='bg-market'>
      </section>
      <section className='text-center'>
        <Container>
         <SectionTitle>
            <h2>МЭДЭЭ <span className='text-green-lighter'>МЭДЭЭЛЭЛ</span></h2>
         </SectionTitle>
          <Grid  className="gap-10">
            { posts.map( (post, idx) => (
                  <PostCard key={ 'post-' + idx } {...post} />
              ))}
          </Grid>
          <div className='flex justify-between items-center'>
            <button className='disabled'><HiArrowLeft />Дараах</button>
            <button>Өмнөх<HiArrowRight /></button>
          </div>
        </Container>  
      </section>
      <section className='mb-10'>
        <Container>
          <SectionTitle>
              <h2>САЛБАР <span className='text-green-lighter'>ДЭЛГҮҮРҮҮД</span></h2>
          </SectionTitle>
          <Grid className='gap-2'>
            {
              subStores.map(( store, idx ) => (
                <StoreCard key={'bosa-store-' + idx} { ...store} />
              ))
            }
          </Grid>
        </Container>
      </section>
    </>
  )
}

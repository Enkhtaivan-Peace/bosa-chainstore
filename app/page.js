import Image from 'next/image'

export default function Home() {
  return (
    <main>
      <div className='container mx-auto px-4'>
        <h1>big title</h1>
        <h2>БАТАЛГААТ ХҮНС, БАЙНГЫН ХЭРЭГЛЭЭ...</h2>
        <h3>БАТАЛГААТ ХҮНС, БАЙНГЫН ХЭРЭГЛЭЭ...</h3>
        <p>
          Монгол оронд зах зээлийн харилцаа үүсч хувийн өмч бий болох үед буюу 1990 онд “Номиндарь” ХЭАА байгуулагдаж, хүнсний бараа бүтээгдэхүүнийг худалдаалах чиглэлээрүйл ажиллагаагаа эхэлж, өнөөгийн БОСА ХХК буй болох үндэс суурь тавигдсан билээ.
        </p>
        <div className='card'>
          <button>card button</button>
        </div>
      </div>

    </main>
  )
}

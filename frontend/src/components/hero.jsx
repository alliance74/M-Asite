import React from 'react'

function hero() {
  return (
    <div className="relative w-full">
      <div className="relative w-full  h-[99vh]">
        <img 
          src="/images/homepage.png" 
          alt="homepage" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center  mt-24">
          <div className=" text-white px-4">
            <h1 className="hidden md:block text-3xl px-3 mb-6 md:text-6xl sm:text-4xl    font-bold ">
              戦略から実行まで、
              M&Aを加速する

              </h1>
              <h1 className="block md:hidden  text-3xl px-3 mb-6 md:text-6xl sm:text-4xl    font-bold ">
              戦略から実行まで、

              </h1>
              <h1 className="block md:hidden  text-3xl px-3 mb-6 md:text-6xl sm:text-4xl    font-bold ">
              M&Aを加速する
              </h1>
           
            <h1 className="text-2xl px-3 md:text-6xl font-bold mb-12">
              M&Aサクセスパートナーズ
            </h1>

            <p className="text-lg md:text-2xl px-3 mb-12 font-medium leading-relaxed">
              案件探索から統合支援まで、<br />
              貴社の"M&A専任チーム"として成果を創出します
            </p>

            <div className="mt-14 md:hidden flex justify-center items-center md:mt-14 md:left-0">
              <a 
                href="/contact" 
                className=" inline-block bg-white text-black/80 font-mono hover:bg-gray-100 px-8 py-2 rounded-md text-lg font-bold transition-colors"
              >
               お問い合わせはこちら
              </a>
            </div>

            <div className="mt-14 hidden md:flex">
              <a 
                href="/contact" 
                className=" inline-block bg-white text-black/80 font-mono hover:bg-gray-100 px-8 py-2 rounded-md text-lg font-bold transition-colors"
              >
               お問い合わせはこちら
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default hero
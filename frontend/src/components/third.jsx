import React from 'react';
import Mobile from './mobile';

function Third() {
  return (
    <div className="bg-white">
      {/* Mobile View - Only shows on small screens */}
      <div className="md:hidden">
        <Mobile />
      </div>
      
      {/* Desktop View - Shows on medium screens and up */}
      <div className="hidden md:block">
    <div className='flex w-2/3 mx-auto  flex-col items-center pt-8'>
      <div className='text-center mb-12'>
        <h1 className='text-3xl font-bold mb-8 text-[#203060]'>
          私たちは、M&Aの「前後」に強い伴走型パートナーです。
        </h1>
        <div className='space-y-2'>
          <p className='text-xl font-bold text-[#203060]'>
            多くの支援会社が、“案件単位”や“交渉フェーズ”で止まってしまう中
          </p>
          <p className='text-xl font-bold text-[#203060]'>
            私たちは「戦略」と「実行」両方を支援できる数少ない存在です。
          </p>
         
        </div>
      </div>
     
    </div>
    {/* Container for first div and image */}
    <div className="flex items-start mt-16">
      {/* Div 1 */}
      <div className="w-[63.5%] h-[20vh] bg-[#133b71] text-white py-6 px-6 md:px-6 overflow-hidden" style={{ clipPath: 'polygon(0 0, 90% 0, 100% 100%, 0% 100%)' }}>
        <div className="flex items-start gap-6 h-full max-w-4xl mx-auto">
          <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#2a93c5] text-white flex items-center justify-center font-bold text-lg">
            1
          </div>
          <div className="pr-4">
            <h4 className="text-base md:text-xl font-bold mb-1">
              戦略から実行まで、M&Aを一気通貫で支援
            </h4>
            <p className="text-xs font-thin md:text-sm leading-tight">
              成長戦略に基づくM&A方針の策定から、<br />
              候補企業の探索、初期交渉、買収後のPMI等グロースまで。
              <br />
              戦略立案から現場支援までを一社で完結できることが、当社の最大の特長です
            </p>
          </div>
        </div>
      </div>
      
      {/* Image div */}
      <div className="ml-40">
        <img src="/images/img.png" alt="image" className="w-40 h-36 object-cover" />
      </div>
    </div>
   


    

    {/* Div 2 */}
    <div className="relative mt-2  w-[71%] h-[20vh] bg-[#133b71] text-white py-6 px-6 md:px-6 overflow-hidden" style={{ clipPath: 'polygon(0 0, 90% 0, 100% 100%, 0% 100%)' }}>
      <div className="flex items-start gap-6 h-full max-w-4xl mx-auto">
        <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#2a93c5] text-white flex items-center justify-center font-bold text-lg">
          2
        </div>
        <div className="pr-4">
          <h2 className="text-base md:text-xl font-bold mb-1">
          独自ネットワーク × 仲介連携によるソーシング力
          </h2>
          <p className="text-xs md:text-sm leading-tight">
          独自リサーチによる候補企業のリストアップに加え<br />
          多数の仲介会社との良好な関係性・情報連携ノウハウを保有。
          <br />
        「案件が出てこない」「希望に合う候補がない」という課題を、正面から解決します。
          </p>
        </div>
      </div>
    </div>

    {/* Div 3 */}
    <div className="relative mt-4 w-[80%] h-[20vh] bg-[#133b71] text-white py-6 px-6 md:px-6 overflow-hidden" style={{ clipPath: 'polygon(0 0, 90% 0, 100% 100%, 0% 100%)' }}>
      <div className="flex items-start gap-6 h-full max-w-4xl ">
        <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#2a93c5] text-white flex items-center justify-center font-bold text-lg">
          3
        </div>
        <div className="pr-4">
          <h2 className="text-base md:text-xl font-bold mb-1">
          専任担当がいなくても動き出せる“外部戦略室”
          </h2>
          <p className="text-xs md:text-sm leading-tight">
          M&Aや新規事業に取り組みたいが、社内に担当者がいない企業でもご安心ください。<br />
           当社は、貴社の“外部経営企画室”として、構想・実行・社内調整まですべてを伴走し支援します。
          </p>
        </div>
      </div>
    </div>

    {/* Div 4 */}
    <div className="relative mt-4 w-[89.5%] h-[20vh] bg-[#133b71] text-white py-6 px-6 md:px-6 overflow-hidden" style={{ clipPath: 'polygon(0 0, 90% 0, 100% 100%, 0% 100%)' }}>
      <div className="flex items-start gap-6 h-full max-w-4xl ">
        <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#2a93c5] text-white flex items-center justify-center font-bold text-lg">
          4
        </div>
        <div className="pr-4">
          <h2 className="text-base md:text-xl font-bold mb-1">
          買収して終わらせない、事業グロースの実行力
          </h2>
          <p className="text-xs md:text-sm leading-tight">
          買収後に重要なのは、「いかに事業を育てられるか」。、<br />
          当社は、新規事業創出、営業オペレーションの再構築、採用・人材戦略など、
          <br />
          成長のボトルネックを解消する実行ノウハウを保有し、成果に直結する支援を行います。
          </p>
        </div>
      </div>
    </div>

    {/* Div 5 */}
    <div className="relative mt-4 w-[100%] h-[20vh] bg-[#133b71] text-white py-6 px-6 md:px-6 overflow-hidden" style={{ clipPath: 'polygon(0 0, 90% 0, 100% 100%, 0% 100%)' }}>
      <div className="flex items-start gap-6 h-full max-w-4xl ">
        <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#2a93c5] text-white flex items-center justify-center font-bold text-lg">
          5
        </div>
        <div className="pr-4">
          <h2 className="text-base md:text-xl font-bold mb-1">
          現場に強い、実務型ハンズオン支援チーム
          </h2>
          <p className="text-xs md:text-sm leading-tight">
          絵に描いた戦略や机上のスライドだけで終わらせません。<br />
           経営会議資料の作成、初回面談同席、アプローチ文案の設計など、現場で手を動かしながら、
          <br />
          意思決定と推進を強力に支えます。
          </p>
        </div>
      </div>
      

    </div>
    
      </div>
    </div>
  );
}

export default Third;
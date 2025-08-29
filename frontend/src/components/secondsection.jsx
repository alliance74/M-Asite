import React from 'react';

function SecondSection() {
  return (
    <>
      {/* Desktop Version */}
      <div className="hidden md:block relative w-full min-h-screen">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/second.png" 
          alt="background"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content Overlay */}
      <div className="relative z-10 w-full min-h-screen flex items-center py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-12">
            こんなお悩みはありませんか？
          </h2>
          
          <div className="flex justify-center items-center gap-3 mb-16">
            <img src="/images/tick.png" alt="tick" className="w-8 h-8 flex-shrink-0" />
            <p className="text-2xl text-white">
              M&Aの目的や投資基準が曖昧で動けない
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 md:gap-28 gap-10">
            {/* Left Column */}
            <div className="space-y-8 text-left ">
              <div className="flex items-start gap-3 mb-24">
                <img src="/images/tick.png" alt="tick" className="w-8 h-8 flex-shrink-0" />
                <p className="text-xl text-white">
                  仲介から紹介される案件が希望に合わない
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <img src="/images/tick.png" alt="tick" className="w-8 h-8 flex-shrink-0" />
                <p className="text-xl text-white">
                  社内にM&Aの専任担当者がいない
                </p>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="space-y-8 text-left ml-28 ">
              <div className="relative">
                <div className="flex items-start mb-16">
                  <img src="/images/tick.png" alt="tick" className="w-8 h-8 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-xl text-white ml-3 ">
                      買収はしたが、
                    </p>
                    <p className="text-xl text-white">
                      その後のシナジー創出に悩んでいる
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="relative ">
                <div className="flex items-start">
                  <img src="/images/tick.png" alt="tick" className="w-8 h-8 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-xl text-white ml-3">
                      戦略も実行も、
                    </p>
                    <p className="text-xl text-white">
                      伴走してくれるパートナーが欲しい
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Mobile Version */}
      <div className="md:hidden relative w-full min-h-screen">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/mobile.png" 
            alt="mobile background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 w-full min-h-screen flex items-center py-10 px-4">
          <div className="w-full max-w-md mx-auto ">
            <h2 className="text-2xl font-semibold text-white text-center mb-60">
              こんなお悩みはありませんか？
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-center p-2 border border-white rounded-full w-72 mx-auto">
                <img src="/images/tick.png" alt="tick" className="w-8 h-8 flex-shrink-0 ml-1" />
                <p className="text-white text-sm mx-2 pr-2">M&Aの目的や投資基準が<br />曖昧で動けない</p>
              </div>
              
              <div className="flex items-center justify-center p-2 border border-white rounded-full w-72 mx-auto">
                <img src="/images/tick.png" alt="tick" className="w-8 h-8 flex-shrink-0 ml-1" />
                <p className="text-white text-sm mx-2 pr-2">仲介から紹介される案件が<br />希望に合わない</p>
              </div>
              
              <div className="flex items-center justify-center py-2  border border-white rounded-full w-72 mx-auto">
                <img src="/images/tick.png" alt="tick" className="w-8 h-8 flex-shrink-0" />
                <p className="text-white text-sm mx-8 pr-2 ml-4">社内にM&Aの<br />専任担当者がいない</p>
              </div>
              
              <div className="flex items-center justify-center p-2 border border-white rounded-full w-72 mx-auto">
                <img src="/images/tick.png" alt="tick" className="w-8 h-8 flex-shrink-0 ml-1" />
                <p className="text-white text-sm mx-2 pr-2">買収はしたが、その後の<br />シナジー創出に悩んでいる</p>
              </div>
              
              <div className="flex items-center justify-center p-2 border border-white rounded-full w-72 mx-auto">
                <img src="/images/tick.png" alt="tick" className="w-8 h-8 flex-shrink-0 ml-1" />
                <p className="text-white text-sm  pr-2">戦略も実行も伴<br />走してくれるパートナーが欲しい</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SecondSection;
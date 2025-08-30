import React from 'react'

export default function Lastdiv() {
  return (
    <div className='min-h-[700px] bg-[#757575] pb-12 px-4 sm:px-8 md:px-20'>
      <div className='flex flex-col items-center pt-8 sm:pt-12'>
        <h1 className='text-base sm:text-lg pb-1 font-bold text-white'>USE CASE</h1>
        <h1 className='text-lg sm:text-xl font-bold text-white -mt-1 mb-6 sm:mb-8'>事例</h1>



        <div className=" items-center justify-center sm:w-[96%] bg-white p-4 pb-10  sm:p-6 ">
          {/* Header */}
          <div className="mb-4 sm:ml-8 md:ml-16 lg:ml-44">
            <h1 className="text-base sm:text-lg md:text-3xl font-bold text-[#203060] mb-4 sm:mb-6 md:mb-8">Case 01 | 社内にM&A人材がいない中で、初の買収を実現</h1>
          </div>

          <div className="space-y-4 sm:space-y-6 lg:ml-40">
            {/* Person 1 with Challenge Section */}
            <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
              <div className=" w-full sm:w-1/5  justify-center hidden lg:flex mt-20">
                <img src="./images/person1.png" alt="businessman"  />
              </div>
              <div className="w-full sm:flex-1 mt-2 sm:mt-0 md:mt-6">
                <h2 className="text-sm sm:text-base font-semibold text-slate-600 mb-2 md:ml-7">課題</h2>
                <div className="space-y-2 sm:space-y-3">
                  <div className="bg-[#d9d9d9] rounded-full p-3 sm:p-4 w-full sm:w-5/6 md:w-[550px] md:py-2 md:font-bold md:pl-16">
                    <p className="text-xs sm:text-sm text-[#203060] leading-tight sm:leading-normal">
                      M&Aによる非連続成長を検討していたが、
                      <br />
                      社内に専任担当者がいなかった。
                    </p>
                  </div>
                  <div className="bg-[#d9d9d9] rounded-full p-3 sm:p-4 w-full sm:w-5/6 md:w-[550px] md:font-bold md:pl-16 md:py-2">
                    <p className="text-xs sm:text-sm text-[#203060] leading-tight sm:leading-normal">
                      仲介会社から紹介される案件も少なく、
                      <br />
                      進め方も不明瞭だった。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dotted Line with Support Section */}
            <div className="flex items-start gap-2 z-50 mt-4 sm:mt-0">
              <div className="hidden md:hidden lg:block sm:block w-1/5 flex-shrink-0 pt-1">
                <img src="./images/persontwo.png" alt="support" className="w-24 sm:w-40 md:w-28 ml-10 h-auto  object-contain -mt-2 z-30" />
              </div>
              <div className="w-full sm:flex-1 sm:-ml-12 md:-ml-12">
                <h2 className="text-lg sm:text-base font-bold text-slate-600 mb-4 md:ml-20">当社の支援</h2>
                <div className="bg-[#d9e8ef] rounded-3xl md:rounded-full p-4 sm:p-4 w-full sm:w-5/6 lg:w-[630px] md:w-[550px] md:ml-16 lg:ml-0  md:py-2 md:font-bold md:pl-16">
                  <ul className=" sm:space-y-1">
                    <li className="flex items-start sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-[#203060]">

                      <div className="w-2 h-2 bg-slate-600  rounded-full  sm:mt-0 "></div>
                      投資方針・ターゲット要件の整理
                    </li>
                    <li className="flex items-start sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-[#203060]">
                      <div className="w-2 h-2 bg-slate-600 rounded-full   sm:mt-0"></div>
                      買収候補のリストアップとアプローチ支援
                    </li>
                    <li className="flex items-start sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-[#203060]">
                      <div className="w-2 h-2 bg-slate-600 rounded-full flex-shrink-0 mt-1 sm:mt-0"></div>
                      面談調整、交渉支援、LOI作成
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Person 2 with Results Section */}
            <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4 z-40 sm:-mb-20 mt-4 sm:mt-0">
              <div className="w-full hidden lg:flex md:hidden sm:w-1/5  justify-center  sm:flex-shrink-0 z-30">
              
                <img src="./images/person2.png" alt="results" className="  object-contain" />
              </div>

    {/* Mobile View */} 
    <div className="w-full flex md:hidden m sm:w-1/5    justify-center  sm:flex-shrink-0 ">
              
              <img src="./images/mobile2.png" alt="results" className="h-[150px] sm:h-[300px] md:h-[120px] object-contain" />
            </div>

            <div className="w-full flex lg:hidden md:ml-4 sm:flex-1 sm:-ml-12 -mt-5 h-28">
                  <div className="bg-[#d9d9d9] rounded-3xl p-3 w-full sm:w-5/6 lg:w-3/4 md:w-[550px]">
                  <p className="text-xs sm:text-sm text-[#203060] leading-tight sm:leading-normal">
                  <h2 className="text-sm sm:text-base font-semibold text-slate-600 mb-2 sm:mb-2">結果</h2>
                    数ヶ月以内に理想に近い企業とのトップ面談が実現。買収契約締結も、事業統合と営業支援を継続的に実施。
                  </p>
                </div>
                </div>


              <div className="w-full sm:flex-1 hidden  lg:flex sm:-ml-12 md:-ml-16 lg:-ml-56 ">
                <h2 className="text-sm sm:text-base font-semibold text-slate-600 z-10 mb-6  sm:mb-2">結果</h2>
                <div className="bg-[#d9d9d9] rounded-full p-3 sm:p-4 sm:pl-16 md:pl-32 lg:pl-48 w-full sm:w-5/6 lg:w-[760px]">
                  <p className="text-xs sm:text-sm text-[#203060] leading-tight font-bold sm:leading-normal">
                    数ヶ月以内に理想に近い企業とのトップ面談が実現。
                    <br />
                    買収契約締結も、事業統合と営業支援を継続的に実施。
                  </p>
                </div>
              </div>
            </div>
          </div>
          </div>


          <div className="w-full sm:w-[96%] bg-white p-4 sm:p-6 rounded-lg mt-8 sm:mt-16">
          {/* Header */}
          <div className="mb-4 sm:ml-8 md:ml-16 lg:ml-16">
            <h1 className="text-base sm:text-lg md:text-3xl font-bold text-[#203060] mb-4 sm:mb-6 md:mb-8">Case 02｜“M&A後”に動けず苦戦。PMIと新規事業でバリューアップに成功</h1>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {/* Person 1 with Challenge Section */}
            <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4 md:ml-5 lg:ml-20">
              <div className="w-full sm:w-1/5 justify-center hidden md:flex sm:flex-shrink-0 mt-4 sm:mt-10 ">
                <img src="./images/person1.png" alt="businessman" className="h-[80px] sm:h-[100px] md:h-[120px] object-contain" />
              </div>
              <div className="w-full sm:flex-1  sm:mt-0">
                <h2 className="text-sm sm:text-base font-semibold text-slate-600  mt-8">課題</h2>
                <div className="space-y-2 sm:space-y-3">
                  <div className="bg-[#d9d9d9] rounded-full  p-3 sm:p-4 w-full sm:w-5/6 lg:w-[560px]  md:w-[450px]">
                    <p className="text font-bold sm:text-sm text-[#203060] leading-tight sm:leading-normal">
                      買収まではうまくいったが、M&A後に何をすればよい
                      <br />
                      分からず、事業成長が停滞していた。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dotted Line with Support Section */}
             
             <div className="flex items-start gap-2 z-50 mt-4 sm:mt-0 lg:ml-20">
              <div className="hidden sm:block w-1/5 flex-shrink-0 pt-1">
                <img src="./images/persontwo.png" alt="support" className="w-24 sm:w-40 md:w-28 ml-10 h-auto  object-contain -mt-2 z-30" />
              </div>
              <div className="w-full sm:flex-1 sm:-ml-12 md:-ml-12">
                <h2 className="text-lg sm:text-base font-bold text-slate-600 md:ml-16 mb-4 lg:ml-0">当社の支援</h2>
                <div className="bg-[#d9e8ef] rounded-3xl md:rounded-full p-4 sm:p-4 w-full sm:w-5/6 md:ml-16 lg:ml-0 lg:w-[630px] md:py-2 md:w-[450px] md:font-bold md:pl-16">
                  <ul className=" sm:space-y-1">
                    <li className="flex items-start sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-[#203060]">

                      <div className="w-2 h-2 bg-slate-600  rounded-full  sm:mt-0 "></div>
                      投資方針・ターゲット要件の整理
                    </li>
                    <li className="flex items-start sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-[#203060]">
                      <div className="w-2 h-2 bg-slate-600 rounded-full   sm:mt-0"></div>
                      買収候補のリストアップとアプローチ支援
                    </li>
                    <li className="flex items-start sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-[#203060]">
                      <div className="w-2 h-2 bg-slate-600 rounded-full flex-shrink-0 mt-1 sm:mt-0"></div>
                      面談調整、交渉支援、LOI作成
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Person 2 with Results Section - Mobile */}
            <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4 z-40 sm:-mb-20 mt-4 md:ml-12 sm:mt-0 lg:ml-28">
              <div className="w-full hidden md:flex sm:w-1/5 justify-center sm:flex-shrink-0 z-30">
                <img src="./images/section2.png" alt="results" className="h-[80px] sm:h-[100px] md:h-[120px] object-contain" />
              </div>

              {/* Mobile View */} 
              <div className="w-full flex md:hidden sm:w-1/5 justify-center sm:flex-shrink-0 ">
                <img src="./images/two.png" alt="results" className="h-[150px] sm:h-[300px] md:h-[120px] object-contain" />
              </div>

              <div className="w-full flex md:hidden sm:flex-1 sm:-ml-12 -mt-5 h-28">
                <div className="bg-[#d9d9d9] rounded-3xl p-3 w-full sm:w-5/6 lg:w-3/4">
                  <p className="text-xs sm:text-sm text-[#203060] leading-tight sm:leading-normal">
                    <h2 className="text-sm sm:text-base font-semibold text-slate-600 mb-1 sm:mb-2">結果</h2>
                    新規事業が2ヶ月でローンチ、営業成果も改善。組織の士気向上と定着率アップにも貢献。
                  </p>
                </div>
              </div>

              <div className="w-full sm:flex-1 hidden md:flex sm:-ml-12 md:-ml-16 lg:-ml-56 ">
                <h2 className="text-sm sm:text-base font-semibold text-slate-600 z-10 mb-6  sm:mb-2">結果</h2>
                <div className="bg-[#d9d9d9] rounded-full p-3 sm:p-4 sm:pl-16 md:pl-16 lg:pl-48 md:w-[450px] w-full sm:w-5/6 lg:w-[747px]">
                  <p className="text-xs sm:text-sm text-[#203060] leading-tight font-bold sm:leading-normal">
                    数ヶ月以内に理想に近い企業とのトップ面談が実現。
                    <br />
                    買収契約締結も、事業統合と営業支援を継続的に実施。
                  </p>
                </div>
              </div>
            </div>
          </div>
          </div>




          <div className="w-full sm:w-[96%] bg-white p-4 sm:p-6 rounded-lg mt-8 sm:mt-16">
          {/* Header */}
          <div className="mb-4 sm:ml-8 md:ml-16 lg:ml-32">
            <h1 className="text-base sm:text-lg md:text-3xl font-bold text-[#203060] mb-4 sm:mb-6 md:mb-8">Case 03｜仲介依存から脱却し、理想のターゲットを自主開拓</h1>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {/* Person 1 with Challenge Section */}
            <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4 lg:ml-20">
              <div className="w-full sm:w-1/5 justify-center hidden md:flex sm:flex-shrink-0 mt-4 sm:mt-10 ">
                <img src="./images/person1.png" alt="businessman" className="h-[80px] sm:h-[100px] md:h-[120px] object-contain" />
              </div>
              <div className="w-full sm:flex-1  sm:mt-0">
                <h2 className="text-sm sm:text-base font-semibold text-slate-600  mt-8">課題</h2>
                <div className="space-y-2 sm:space-y-3">
                  <div className="bg-[#d9d9d9] rounded-full  p-3 sm:p-4 w-full sm:w-5/6 md:w-[450px] lg:w-[560px]">
                    <p className="text font-bold sm:text-sm text-[#203060] leading-tight sm:leading-normal">
                      買収まではうまくいったが、M&A後に何をすればよい
                      <br />
                      分からず、事業成長が停滞していた。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dotted Line with Support Section */}
             
             <div className="flex items-start gap-2 z-50 mt-4 sm:mt-0 lg:ml-20">
              <div className="hidden sm:block w-1/5 md:-ml-10 lg:ml-0 flex-shrink-0 pt-1">
                <img src="./images/persontwo.png" alt="support" className="w-24 sm:w-40 md:w-28 ml-10 h-auto  object-contain -mt-2 z-30" />
              </div>
              <div className="w-full sm:flex-1 sm:-ml-12  md:-ml-12">
                <h2 className="text-lg sm:text-base font-bold text-slate-600 lg:ml-0 md:ml-16 mb-4">当社の支援</h2>
                <div className="bg-[#d9e8ef] rounded-3xl md:rounded-full p-4 lg:ml-0 sm:p-4 w-full sm:w-5/6 md:w-[500px] md:ml-12 lg:w-[630px] md:py-2 md:font-bold md:pl-16">
                  <ul className=" sm:space-y-1">
                    <li className="flex items-start sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-[#203060]">

                      <div className="w-2 h-2 bg-slate-600  rounded-full  sm:mt-0 "></div>
                      投資方針・ターゲット要件の整理
                    </li>
                    <li className="flex items-start sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-[#203060]">
                      <div className="w-2 h-2 bg-slate-600 rounded-full   sm:mt-0"></div>
                      買収候補のリストアップとアプローチ支援
                    </li>
                    <li className="flex items-start sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-[#203060]">
                      <div className="w-2 h-2 bg-slate-600 rounded-full flex-shrink-0 mt-1 sm:mt-0"></div>
                      面談調整、交渉支援、LOI作成
                    </li>
                  </ul>
                </div>
              </div>
            </div>

             {/* Person 2 with Results Section - Mobile */}
             <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4 z-40 sm:-mb-20 mt-4 sm:mt-0 lg:ml-28">
              <div className="w-full hidden md:flex md:ml-6 sm:w-1/5 justify-center sm:flex-shrink-0 z-30">
                <img src="./images/person2.png" alt="results" className="h-[80px] sm:h-[100px] md:h-[120px] object-contain" />
              </div>
              {/* Mobile View */} 
              <div className="w-full flex md:hidden sm:w-1/5 justify-center sm:flex-shrink-0 ">
                <img src="./images/three.png" alt="results" className="h-[150px] sm:h-[300px] md:h-[120px] object-contain" />
              </div>

              <div className="w-full flex md:hidden sm:flex-1 sm:-ml-12 -mt-5 h-28">
                <div className="bg-[#d9d9d9] rounded-3xl p-3 w-full sm:w-5/6 lg:w-3/4">
                  <p className="text-xs sm:text-sm text-[#203060] leading-tight sm:leading-normal">
                    <h2 className="text-sm sm:text-base font-semibold text-slate-600 mb-1 sm:mb-2">結果</h2>
                    3ヶ月で5社と面談、その中から理想の買収先を発見。仲介手数料が不要になった分、買収価格に反映できた。
                  </p>
                </div>
              </div>

              
              <div className="w-full sm:flex-1 hidden md:flex sm:-ml-12 md:-ml-16 lg:-ml-56 ">
                <h2 className="text-sm sm:text-base font-semibold text-slate-600 z-10 mb-6 md:ml-4 sm:mb-2">結 果</h2>
                <div className="bg-[#d9d9d9] rounded-full p-3 sm:p-4 sm:pl-16 md:pl-28 lg:pl-48 w-full sm:w-5/6 md:w-[480px] lg:w-[700px]">
                  <p className="text-xs sm:text-sm text-[#203060] leading-tight font-bold sm:leading-normal">
                    数ヶ月以内に理想に近い企業とのトップ面談が実現。
                    <br />
                    買収契約締結も、事業統合と営業支援を継続的に実施。
                  </p>
                </div>
              </div>
            </div>
          </div>
          </div>


    </div>
    </div>
  )
}

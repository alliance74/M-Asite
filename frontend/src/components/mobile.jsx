import React from 'react';

const App = () => {
  // Top two cards
  const topCards = [
    {
      title: '私たちは、M&Aの「前後」に強い伴走型パートナーです。',
      description: '多くの支援会社が、“案件単位”や“交渉フェーズ”で止まってしまう中\n私たちは「戦略」と「実行」両方を支援できる数少ない存在です。',
      bgColor: 'bg-[#d9d9d9]',
      showNumber: false,
      isHeading: true
    },
    {
      title: '',
      description: '',
      bgColor: 'bg-white',
      showNumber: false,
      isImage: true
    }
  ];

  // Numbered cards (3-7)
  const numberedCards = [
    {
      title: '戦略から実行まで、M&Aを一気通貫で支援',
      description: '成長戦略に基づくM&A方針の策定から、\n候補企業の探索、初期交渉、買収後のPMI等グロースまで。\n戦略立案から現場支援までを一社で完結できることが、当社の最大の特長です',
      bgColor: 'bg-[#203060]',
      number: 1,
      showNumber: true
    },
    {
      title: '独自ネットワーク × 仲介連携によるソーシング力',
      description: '独自リサーチによる候補企業のリストアップに加え\n多数の仲介会社との良好な関係性・情報連携ノウハウを保有。\n「案件が出てこない」「希望に合う候補がない」という課題を、正面から解決します。',
      bgColor: 'bg-[#203060]',
      number: 2,
      showNumber: true
    },
    {
      title: '専任担当がいなくても動き出せる“外部戦略室”',
      description: 'M&Aや新規事業に取り組みたいが、社内に担当者がいない企業でもご安心ください。\n当社は、貴社の“外部経営企画室”として、構想・実行・社内調整まですべてを伴走し支援します。',
      bgColor: 'bg-[#203060]',
      number: 3,
      showNumber: true
    },
    {
      title: '買収して終わらせない、事業グロースの実行力',
      description: '買収後に重要なのは、「いかに事業を育てられるか」。\n当社は、新規事業創出、営業オペレーションの再構築、採用・人材戦略など、\n成長のボトルネックを解消する実行ノウハウを保有し、成果に直結する支援を行います。',
      bgColor: 'bg-[#203060]',
      number: 4,
      showNumber: true
    },
    {
      title: '現場に強い、実務型ハンズオン支援チーム',
      description: '絵に描いた戦略や机上のスライドだけで終わらせません。\n経営会議資料の作成、初回面談同席、アプローチ文案の設計など、現場で手を動かしながら、\n意思決定と推進を強力に支えます。',
      bgColor: 'bg-[#203060]',
      number: 5,
      showNumber: true
    }
  ];

  const allCards = [...topCards, ...numberedCards];

  const cards = allCards.map((card, i) => (
    <div 
      key={i} 
      className={`relative w-full overflow-visible px-6 py-10 transform -skew-y-6 rotate-1 ${i === 0 ? 'mb-[-30px]' : i === 1 ? 'my-0' : i === allCards.length - 1 ? 'mt-8 mb-0' : 'my-8'} ${card.bgColor} ${i >= 2 ? 'text-white' : 'text-gray-800'}`}
    >
      {/* Numbering div - only show for cards with showNumber */}
      {card.showNumber && (
        <div className="absolute top-0 left-12 transform -translate-y-1/2 -skew-y-6 rotate-3">
          <div className="bg-[#2a93c5] rounded-full w-10 h-10 flex items-center justify-center p-1">
            <span className="text-white text-md font-bold">
              {card.number}
            </span>
          </div>
        </div>
      )}
      
      {/* Card Content */}
      <div className="transform skew-y-6 -rotate-3">
        <div className="p-4">
          {card.isImage ? (
            <div className="flex justify-center items-center w-full h-full">
              <img 
                src="/images/img.png" 
                alt="M&A Strategy" 
                className="max-w-full max-h-[200px] object-contain"
              />
            </div>
          ) : card.isHeading ? (
            <>
              <h1 className='text-2xl font-bold mb-4 text-[#203060] text-center'>
                {card.title}
              </h1>
              <div className='space-y-2'>
                {card.description.split('\n').map((line, i) => (
                  <p key={i} className='text-lg font-bold text-[#203060] text-center'>
                    {line}
                  </p>
                ))}
              </div>
            </>
          ) : (
            <>
              <h2 className={`text-lg font-bold mb-2 text-center ${i < 2 ? 'text-gray-800' : 'text-white'}`}>
                {card.title}
              </h2>
              <p className="text-xs leading-relaxed whitespace-pre-line">
                {card.description}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  ));

  return (
    <div className="flex justify-center items-center min-h-screen bg-white px-0 py-4 font-[Inter] overflow-x-hidden">
      <div className="w-[120%] -mx-8 flex flex-col items-center bg-white">
        {cards}
      </div>
    </div>
  );
};

export default App;

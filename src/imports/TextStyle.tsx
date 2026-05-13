function Header() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-xxs-medium</p>
    </div>
  );
}

function DataCell() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token />
        </div>
      </div>
    </div>
  );
}

function Token1() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-xxs-semibold</p>
    </div>
  );
}

function DataCell1() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token1 />
        </div>
      </div>
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header />
      <DataCell />
      <DataCell1 />
    </div>
  );
}

function Header1() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token2() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell2() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token2 />
        </div>
      </div>
    </div>
  );
}

function Token3() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell3() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token3 />
        </div>
      </div>
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[247px]" data-name="Column">
      <Header1 />
      <DataCell2 />
      <DataCell3 />
    </div>
  );
}

function Header2() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token4() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-14</p>
    </div>
  );
}

function DataCell4() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token4 />
        </div>
      </div>
    </div>
  );
}

function Token5() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-14</p>
    </div>
  );
}

function DataCell5() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token5 />
        </div>
      </div>
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[324px]" data-name="Column">
      <Header2 />
      <DataCell4 />
      <DataCell5 />
    </div>
  );
}

function Header3() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token6() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-500</p>
    </div>
  );
}

function DataCell6() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token6 />
        </div>
      </div>
    </div>
  );
}

function Token7() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell7() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token7 />
        </div>
      </div>
    </div>
  );
}

function Column3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header3 />
      <DataCell6 />
      <DataCell7 />
    </div>
  );
}

function Header4() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token8() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-20</p>
    </div>
  );
}

function DataCell8() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token8 />
        </div>
      </div>
    </div>
  );
}

function Token9() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-20</p>
    </div>
  );
}

function DataCell9() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token9 />
        </div>
      </div>
    </div>
  );
}

function Column4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[343px]" data-name="Column">
      <Header4 />
      <DataCell8 />
      <DataCell9 />
    </div>
  );
}

function Header5() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token10() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell10() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token10 />
        </div>
      </div>
    </div>
  );
}

function Token11() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell11() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token11 />
        </div>
      </div>
    </div>
  );
}

function Column5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header5 />
      <DataCell10 />
      <DataCell11 />
    </div>
  );
}

function DataTable() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column />
        <Column1 />
        <Column2 />
        <Column3 />
        <Column4 />
        <Column5 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function TitleXxs() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Title / xxs">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Title / xxs
      </p>
      <DataTable />
    </div>
  );
}

function Header6() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token12() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-xs-medium</p>
    </div>
  );
}

function DataCell12() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token12 />
        </div>
      </div>
    </div>
  );
}

function Token13() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-xs-semibold</p>
    </div>
  );
}

function DataCell13() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token13 />
        </div>
      </div>
    </div>
  );
}

function Column6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header6 />
      <DataCell12 />
      <DataCell13 />
    </div>
  );
}

function Header7() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token14() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell14() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token14 />
        </div>
      </div>
    </div>
  );
}

function Token15() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell15() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token15 />
        </div>
      </div>
    </div>
  );
}

function Column7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[247px]" data-name="Column">
      <Header7 />
      <DataCell14 />
      <DataCell15 />
    </div>
  );
}

function Header8() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token16() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-16</p>
    </div>
  );
}

function DataCell16() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token16 />
        </div>
      </div>
    </div>
  );
}

function Token17() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-16</p>
    </div>
  );
}

function DataCell17() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token17 />
        </div>
      </div>
    </div>
  );
}

function Column8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[324px]" data-name="Column">
      <Header8 />
      <DataCell16 />
      <DataCell17 />
    </div>
  );
}

function Header9() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token18() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-500</p>
    </div>
  );
}

function DataCell18() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token18 />
        </div>
      </div>
    </div>
  );
}

function Token19() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell19() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token19 />
        </div>
      </div>
    </div>
  );
}

function Column9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header9 />
      <DataCell18 />
      <DataCell19 />
    </div>
  );
}

function Header10() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token20() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-22</p>
    </div>
  );
}

function DataCell20() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token20 />
        </div>
      </div>
    </div>
  );
}

function Token21() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-22</p>
    </div>
  );
}

function DataCell21() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token21 />
        </div>
      </div>
    </div>
  );
}

function Column10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[343px]" data-name="Column">
      <Header10 />
      <DataCell20 />
      <DataCell21 />
    </div>
  );
}

function Header11() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token22() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell22() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token22 />
        </div>
      </div>
    </div>
  );
}

function Token23() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell23() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token23 />
        </div>
      </div>
    </div>
  );
}

function Column11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header11 />
      <DataCell22 />
      <DataCell23 />
    </div>
  );
}

function DataTable1() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column6 />
        <Column7 />
        <Column8 />
        <Column9 />
        <Column10 />
        <Column11 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function TitleXs() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Title / xs">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Title / xs
      </p>
      <DataTable1 />
    </div>
  );
}

function Header12() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token24() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-sm-medium</p>
    </div>
  );
}

function DataCell24() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token24 />
        </div>
      </div>
    </div>
  );
}

function Token25() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-sm-semibold</p>
    </div>
  );
}

function DataCell25() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token25 />
        </div>
      </div>
    </div>
  );
}

function Column12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header12 />
      <DataCell24 />
      <DataCell25 />
    </div>
  );
}

function Header13() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token26() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell26() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token26 />
        </div>
      </div>
    </div>
  );
}

function Token27() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell27() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token27 />
        </div>
      </div>
    </div>
  );
}

function Column13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[247px]" data-name="Column">
      <Header13 />
      <DataCell26 />
      <DataCell27 />
    </div>
  );
}

function Header14() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token28() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-18</p>
    </div>
  );
}

function DataCell28() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token28 />
        </div>
      </div>
    </div>
  );
}

function Token29() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-18</p>
    </div>
  );
}

function DataCell29() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token29 />
        </div>
      </div>
    </div>
  );
}

function Column14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[324px]" data-name="Column">
      <Header14 />
      <DataCell28 />
      <DataCell29 />
    </div>
  );
}

function Header15() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token30() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-500</p>
    </div>
  );
}

function DataCell30() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token30 />
        </div>
      </div>
    </div>
  );
}

function Token31() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell31() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token31 />
        </div>
      </div>
    </div>
  );
}

function Column15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header15 />
      <DataCell30 />
      <DataCell31 />
    </div>
  );
}

function Header16() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token32() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-24</p>
    </div>
  );
}

function DataCell32() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token32 />
        </div>
      </div>
    </div>
  );
}

function Token33() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-24</p>
    </div>
  );
}

function DataCell33() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token33 />
        </div>
      </div>
    </div>
  );
}

function Column16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[343px]" data-name="Column">
      <Header16 />
      <DataCell32 />
      <DataCell33 />
    </div>
  );
}

function Header17() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token34() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell34() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token34 />
        </div>
      </div>
    </div>
  );
}

function Token35() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell35() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token35 />
        </div>
      </div>
    </div>
  );
}

function Column17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header17 />
      <DataCell34 />
      <DataCell35 />
    </div>
  );
}

function DataTable2() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column12 />
        <Column13 />
        <Column14 />
        <Column15 />
        <Column16 />
        <Column17 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function TitleSm() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Title / sm">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Title / sm
      </p>
      <DataTable2 />
    </div>
  );
}

function Header18() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token36() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-md-medium</p>
    </div>
  );
}

function DataCell36() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token36 />
        </div>
      </div>
    </div>
  );
}

function Token37() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-md-semibold</p>
    </div>
  );
}

function DataCell37() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token37 />
        </div>
      </div>
    </div>
  );
}

function Column18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header18 />
      <DataCell36 />
      <DataCell37 />
    </div>
  );
}

function Header19() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token38() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell38() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token38 />
        </div>
      </div>
    </div>
  );
}

function Token39() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell39() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token39 />
        </div>
      </div>
    </div>
  );
}

function Column19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[247px]" data-name="Column">
      <Header19 />
      <DataCell38 />
      <DataCell39 />
    </div>
  );
}

function Header20() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token40() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-24</p>
    </div>
  );
}

function DataCell40() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token40 />
        </div>
      </div>
    </div>
  );
}

function Token41() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-24</p>
    </div>
  );
}

function DataCell41() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token41 />
        </div>
      </div>
    </div>
  );
}

function Column20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[324px]" data-name="Column">
      <Header20 />
      <DataCell40 />
      <DataCell41 />
    </div>
  );
}

function Header21() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token42() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-500</p>
    </div>
  );
}

function DataCell42() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token42 />
        </div>
      </div>
    </div>
  );
}

function Token43() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell43() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token43 />
        </div>
      </div>
    </div>
  );
}

function Column21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header21 />
      <DataCell42 />
      <DataCell43 />
    </div>
  );
}

function Header22() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token44() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-32</p>
    </div>
  );
}

function DataCell44() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token44 />
        </div>
      </div>
    </div>
  );
}

function Token45() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-32</p>
    </div>
  );
}

function DataCell45() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token45 />
        </div>
      </div>
    </div>
  );
}

function Column22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[343px]" data-name="Column">
      <Header22 />
      <DataCell44 />
      <DataCell45 />
    </div>
  );
}

function Header23() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token46() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell46() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token46 />
        </div>
      </div>
    </div>
  );
}

function Token47() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell47() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token47 />
        </div>
      </div>
    </div>
  );
}

function Column23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header23 />
      <DataCell46 />
      <DataCell47 />
    </div>
  );
}

function DataTable3() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column18 />
        <Column19 />
        <Column20 />
        <Column21 />
        <Column22 />
        <Column23 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function TitleMd() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Title / md">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Title / md
      </p>
      <DataTable3 />
    </div>
  );
}

function Header24() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token48() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-lg-medium</p>
    </div>
  );
}

function DataCell48() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token48 />
        </div>
      </div>
    </div>
  );
}

function Token49() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-lg-semibold</p>
    </div>
  );
}

function DataCell49() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token49 />
        </div>
      </div>
    </div>
  );
}

function Column24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header24 />
      <DataCell48 />
      <DataCell49 />
    </div>
  );
}

function Header25() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token50() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell50() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token50 />
        </div>
      </div>
    </div>
  );
}

function Token51() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell51() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token51 />
        </div>
      </div>
    </div>
  );
}

function Column25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[247px]" data-name="Column">
      <Header25 />
      <DataCell50 />
      <DataCell51 />
    </div>
  );
}

function Header26() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token52() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-32</p>
    </div>
  );
}

function DataCell52() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token52 />
        </div>
      </div>
    </div>
  );
}

function Token53() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-32</p>
    </div>
  );
}

function DataCell53() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token53 />
        </div>
      </div>
    </div>
  );
}

function Column26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[324px]" data-name="Column">
      <Header26 />
      <DataCell52 />
      <DataCell53 />
    </div>
  );
}

function Header27() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token54() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-500</p>
    </div>
  );
}

function DataCell54() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token54 />
        </div>
      </div>
    </div>
  );
}

function Token55() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell55() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token55 />
        </div>
      </div>
    </div>
  );
}

function Column27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header27 />
      <DataCell54 />
      <DataCell55 />
    </div>
  );
}

function Header28() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token56() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-40</p>
    </div>
  );
}

function DataCell56() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token56 />
        </div>
      </div>
    </div>
  );
}

function Token57() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-40</p>
    </div>
  );
}

function DataCell57() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token57 />
        </div>
      </div>
    </div>
  );
}

function Column28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[343px]" data-name="Column">
      <Header28 />
      <DataCell56 />
      <DataCell57 />
    </div>
  );
}

function Header29() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token58() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell58() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token58 />
        </div>
      </div>
    </div>
  );
}

function Token59() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell59() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token59 />
        </div>
      </div>
    </div>
  );
}

function Column29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header29 />
      <DataCell58 />
      <DataCell59 />
    </div>
  );
}

function DataTable4() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column24 />
        <Column25 />
        <Column26 />
        <Column27 />
        <Column28 />
        <Column29 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function TitleLg() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Title / lg">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Title / lg
      </p>
      <DataTable4 />
    </div>
  );
}

function Header30() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token60() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-xl-medium</p>
    </div>
  );
}

function DataCell60() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token60 />
        </div>
      </div>
    </div>
  );
}

function Token61() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.title-xl-semibold</p>
    </div>
  );
}

function DataCell61() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token61 />
        </div>
      </div>
    </div>
  );
}

function Column30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header30 />
      <DataCell60 />
      <DataCell61 />
    </div>
  );
}

function Header31() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token62() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell62() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token62 />
        </div>
      </div>
    </div>
  );
}

function Token63() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.syne</p>
    </div>
  );
}

function DataCell63() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token63 />
        </div>
      </div>
    </div>
  );
}

function Column31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[247px]" data-name="Column">
      <Header31 />
      <DataCell62 />
      <DataCell63 />
    </div>
  );
}

function Header32() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token64() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-40</p>
    </div>
  );
}

function DataCell64() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token64 />
        </div>
      </div>
    </div>
  );
}

function Token65() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.fontsize-40</p>
    </div>
  );
}

function DataCell65() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token65 />
        </div>
      </div>
    </div>
  );
}

function Column32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[324px]" data-name="Column">
      <Header32 />
      <DataCell64 />
      <DataCell65 />
    </div>
  );
}

function Header33() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token66() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-500</p>
    </div>
  );
}

function DataCell66() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token66 />
        </div>
      </div>
    </div>
  );
}

function Token67() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell67() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token67 />
        </div>
      </div>
    </div>
  );
}

function Column33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header33 />
      <DataCell66 />
      <DataCell67 />
    </div>
  );
}

function Header34() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token68() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-48</p>
    </div>
  );
}

function DataCell68() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token68 />
        </div>
      </div>
    </div>
  );
}

function Token69() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.lineheight-48</p>
    </div>
  );
}

function DataCell69() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token69 />
        </div>
      </div>
    </div>
  );
}

function Column34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[343px]" data-name="Column">
      <Header34 />
      <DataCell68 />
      <DataCell69 />
    </div>
  );
}

function Header35() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token70() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell70() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token70 />
        </div>
      </div>
    </div>
  );
}

function Token71() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell71() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token71 />
        </div>
      </div>
    </div>
  );
}

function Column35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header35 />
      <DataCell70 />
      <DataCell71 />
    </div>
  );
}

function DataTable5() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column30 />
        <Column31 />
        <Column32 />
        <Column33 />
        <Column34 />
        <Column35 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function TitleXl() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Title / xl">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Title / xl
      </p>
      <DataTable5 />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start justify-center relative shrink-0" data-name="Title">
      <TitleXxs />
      <TitleXs />
      <TitleSm />
      <TitleMd />
      <TitleLg />
      <TitleXl />
    </div>
  );
}

function Header36() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token72() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-sm-regular</p>
    </div>
  );
}

function DataCell72() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token72 />
        </div>
      </div>
    </div>
  );
}

function Token73() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-sm-semibold</p>
    </div>
  );
}

function DataCell73() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token73 />
        </div>
      </div>
    </div>
  );
}

function Token74() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-sm-bold</p>
    </div>
  );
}

function DataCell74() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token74 />
        </div>
      </div>
    </div>
  );
}

function Token75() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-sm-underline</p>
    </div>
  );
}

function DataCell75() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token75 />
        </div>
      </div>
    </div>
  );
}

function Column36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[343px]" data-name="Column">
      <Header36 />
      <DataCell72 />
      <DataCell73 />
      <DataCell74 />
      <DataCell75 />
    </div>
  );
}

function Header37() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token76() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell76() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token76 />
        </div>
      </div>
    </div>
  );
}

function Token77() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell77() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token77 />
        </div>
      </div>
    </div>
  );
}

function Token78() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell78() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token78 />
        </div>
      </div>
    </div>
  );
}

function Token79() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell79() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token79 />
        </div>
      </div>
    </div>
  );
}

function Column37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[304px]" data-name="Column">
      <Header37 />
      <DataCell76 />
      <DataCell77 />
      <DataCell78 />
      <DataCell79 />
    </div>
  );
}

function Header38() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token80() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-sm</p>
    </div>
  );
}

function DataCell80() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token80 />
        </div>
      </div>
    </div>
  );
}

function Token81() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-sm</p>
    </div>
  );
}

function DataCell81() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token81 />
        </div>
      </div>
    </div>
  );
}

function Token82() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-sm</p>
    </div>
  );
}

function DataCell82() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token82 />
        </div>
      </div>
    </div>
  );
}

function Token83() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-sm</p>
    </div>
  );
}

function DataCell83() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token83 />
        </div>
      </div>
    </div>
  );
}

function Column38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[228px]" data-name="Column">
      <Header38 />
      <DataCell80 />
      <DataCell81 />
      <DataCell82 />
      <DataCell83 />
    </div>
  );
}

function Header39() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token84() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-400</p>
    </div>
  );
}

function DataCell84() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token84 />
        </div>
      </div>
    </div>
  );
}

function Token85() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell85() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token85 />
        </div>
      </div>
    </div>
  );
}

function Token86() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-700</p>
    </div>
  );
}

function DataCell86() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token86 />
        </div>
      </div>
    </div>
  );
}

function Token87() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell87() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token87 />
        </div>
      </div>
    </div>
  );
}

function Column39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header39 />
      <DataCell84 />
      <DataCell85 />
      <DataCell86 />
      <DataCell87 />
    </div>
  );
}

function Header40() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token88() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-sm</p>
    </div>
  );
}

function DataCell88() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token88 />
        </div>
      </div>
    </div>
  );
}

function Token89() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-sm</p>
    </div>
  );
}

function DataCell89() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token89 />
        </div>
      </div>
    </div>
  );
}

function Token90() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-sm</p>
    </div>
  );
}

function DataCell90() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token90 />
        </div>
      </div>
    </div>
  );
}

function Token91() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-sm</p>
    </div>
  );
}

function DataCell91() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token91 />
        </div>
      </div>
    </div>
  );
}

function Column40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[304px]" data-name="Column">
      <Header40 />
      <DataCell88 />
      <DataCell89 />
      <DataCell90 />
      <DataCell91 />
    </div>
  );
}

function Header41() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token92() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell92() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token92 />
        </div>
      </div>
    </div>
  );
}

function Token93() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell93() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token93 />
        </div>
      </div>
    </div>
  );
}

function Token94() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell94() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token94 />
        </div>
      </div>
    </div>
  );
}

function Token95() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell95() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token95 />
        </div>
      </div>
    </div>
  );
}

function Column41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header41 />
      <DataCell92 />
      <DataCell93 />
      <DataCell94 />
      <DataCell95 />
    </div>
  );
}

function Header42() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Decoration
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell96() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            -
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell97() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            -
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell98() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            -
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell99() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Underline
          </p>
        </div>
      </div>
    </div>
  );
}

function Column42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[178px]" data-name="Column">
      <Header42 />
      <DataCell96 />
      <DataCell97 />
      <DataCell98 />
      <DataCell99 />
    </div>
  );
}

function DataTable6() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column36 />
        <Column37 />
        <Column38 />
        <Column39 />
        <Column40 />
        <Column41 />
        <Column42 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function LabelSm() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Label / sm">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Label / sm
      </p>
      <DataTable6 />
    </div>
  );
}

function Header43() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token96() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-md-regular</p>
    </div>
  );
}

function DataCell100() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token96 />
        </div>
      </div>
    </div>
  );
}

function Token97() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-md-semibold</p>
    </div>
  );
}

function DataCell101() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token97 />
        </div>
      </div>
    </div>
  );
}

function Token98() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-md-bold</p>
    </div>
  );
}

function DataCell102() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token98 />
        </div>
      </div>
    </div>
  );
}

function Token99() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-md-underline</p>
    </div>
  );
}

function DataCell103() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token99 />
        </div>
      </div>
    </div>
  );
}

function Column43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[343px]" data-name="Column">
      <Header43 />
      <DataCell100 />
      <DataCell101 />
      <DataCell102 />
      <DataCell103 />
    </div>
  );
}

function Header44() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token100() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell104() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token100 />
        </div>
      </div>
    </div>
  );
}

function Token101() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell105() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token101 />
        </div>
      </div>
    </div>
  );
}

function Token102() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell106() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token102 />
        </div>
      </div>
    </div>
  );
}

function Token103() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell107() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token103 />
        </div>
      </div>
    </div>
  );
}

function Column44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[304px]" data-name="Column">
      <Header44 />
      <DataCell104 />
      <DataCell105 />
      <DataCell106 />
      <DataCell107 />
    </div>
  );
}

function Header45() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token104() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-md</p>
    </div>
  );
}

function DataCell108() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token104 />
        </div>
      </div>
    </div>
  );
}

function Token105() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-md</p>
    </div>
  );
}

function DataCell109() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token105 />
        </div>
      </div>
    </div>
  );
}

function Token106() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-md</p>
    </div>
  );
}

function DataCell110() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token106 />
        </div>
      </div>
    </div>
  );
}

function Token107() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-md</p>
    </div>
  );
}

function DataCell111() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token107 />
        </div>
      </div>
    </div>
  );
}

function Column45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[228px]" data-name="Column">
      <Header45 />
      <DataCell108 />
      <DataCell109 />
      <DataCell110 />
      <DataCell111 />
    </div>
  );
}

function Header46() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token108() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-400</p>
    </div>
  );
}

function DataCell112() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token108 />
        </div>
      </div>
    </div>
  );
}

function Token109() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell113() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token109 />
        </div>
      </div>
    </div>
  );
}

function Token110() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-700</p>
    </div>
  );
}

function DataCell114() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token110 />
        </div>
      </div>
    </div>
  );
}

function Token111() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell115() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token111 />
        </div>
      </div>
    </div>
  );
}

function Column46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header46 />
      <DataCell112 />
      <DataCell113 />
      <DataCell114 />
      <DataCell115 />
    </div>
  );
}

function Header47() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token112() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-md</p>
    </div>
  );
}

function DataCell116() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token112 />
        </div>
      </div>
    </div>
  );
}

function Token113() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-md</p>
    </div>
  );
}

function DataCell117() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token113 />
        </div>
      </div>
    </div>
  );
}

function Token114() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-md</p>
    </div>
  );
}

function DataCell118() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token114 />
        </div>
      </div>
    </div>
  );
}

function Token115() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-md</p>
    </div>
  );
}

function DataCell119() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token115 />
        </div>
      </div>
    </div>
  );
}

function Column47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[304px]" data-name="Column">
      <Header47 />
      <DataCell116 />
      <DataCell117 />
      <DataCell118 />
      <DataCell119 />
    </div>
  );
}

function Header48() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token116() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell120() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token116 />
        </div>
      </div>
    </div>
  );
}

function Token117() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell121() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token117 />
        </div>
      </div>
    </div>
  );
}

function Token118() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell122() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token118 />
        </div>
      </div>
    </div>
  );
}

function Token119() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell123() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token119 />
        </div>
      </div>
    </div>
  );
}

function Column48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header48 />
      <DataCell120 />
      <DataCell121 />
      <DataCell122 />
      <DataCell123 />
    </div>
  );
}

function Header49() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Decoration
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell124() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            -
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell125() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            -
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell126() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            -
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell127() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Underline
          </p>
        </div>
      </div>
    </div>
  );
}

function Column49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[178px]" data-name="Column">
      <Header49 />
      <DataCell124 />
      <DataCell125 />
      <DataCell126 />
      <DataCell127 />
    </div>
  );
}

function DataTable7() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column43 />
        <Column44 />
        <Column45 />
        <Column46 />
        <Column47 />
        <Column48 />
        <Column49 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function LabelMd() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Label / md">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Label / md
      </p>
      <DataTable7 />
    </div>
  );
}

function Header50() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token120() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-lg-regular</p>
    </div>
  );
}

function DataCell128() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token120 />
        </div>
      </div>
    </div>
  );
}

function Token121() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-lg-semibold</p>
    </div>
  );
}

function DataCell129() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token121 />
        </div>
      </div>
    </div>
  );
}

function Token122() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-lg-bold</p>
    </div>
  );
}

function DataCell130() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token122 />
        </div>
      </div>
    </div>
  );
}

function Token123() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.label-lg-underline</p>
    </div>
  );
}

function DataCell131() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token123 />
        </div>
      </div>
    </div>
  );
}

function Column50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[343px]" data-name="Column">
      <Header50 />
      <DataCell128 />
      <DataCell129 />
      <DataCell130 />
      <DataCell131 />
    </div>
  );
}

function Header51() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token124() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell132() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token124 />
        </div>
      </div>
    </div>
  );
}

function Token125() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell133() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token125 />
        </div>
      </div>
    </div>
  );
}

function Token126() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell134() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token126 />
        </div>
      </div>
    </div>
  );
}

function Token127() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell135() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token127 />
        </div>
      </div>
    </div>
  );
}

function Column51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[304px]" data-name="Column">
      <Header51 />
      <DataCell132 />
      <DataCell133 />
      <DataCell134 />
      <DataCell135 />
    </div>
  );
}

function Header52() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token128() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-lg</p>
    </div>
  );
}

function DataCell136() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token128 />
        </div>
      </div>
    </div>
  );
}

function Token129() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-lg</p>
    </div>
  );
}

function DataCell137() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token129 />
        </div>
      </div>
    </div>
  );
}

function Token130() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-lg</p>
    </div>
  );
}

function DataCell138() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token130 />
        </div>
      </div>
    </div>
  );
}

function Token131() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-lg</p>
    </div>
  );
}

function DataCell139() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token131 />
        </div>
      </div>
    </div>
  );
}

function Column52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[228px]" data-name="Column">
      <Header52 />
      <DataCell136 />
      <DataCell137 />
      <DataCell138 />
      <DataCell139 />
    </div>
  );
}

function Header53() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token132() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-400</p>
    </div>
  );
}

function DataCell140() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token132 />
        </div>
      </div>
    </div>
  );
}

function Token133() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell141() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token133 />
        </div>
      </div>
    </div>
  );
}

function Token134() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-700</p>
    </div>
  );
}

function DataCell142() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token134 />
        </div>
      </div>
    </div>
  );
}

function Token135() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell143() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token135 />
        </div>
      </div>
    </div>
  );
}

function Column53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header53 />
      <DataCell140 />
      <DataCell141 />
      <DataCell142 />
      <DataCell143 />
    </div>
  );
}

function Header54() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token136() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-lg</p>
    </div>
  );
}

function DataCell144() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token136 />
        </div>
      </div>
    </div>
  );
}

function Token137() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-lg</p>
    </div>
  );
}

function DataCell145() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token137 />
        </div>
      </div>
    </div>
  );
}

function Token138() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-lg</p>
    </div>
  );
}

function DataCell146() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token138 />
        </div>
      </div>
    </div>
  );
}

function Token139() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-lg</p>
    </div>
  );
}

function DataCell147() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token139 />
        </div>
      </div>
    </div>
  );
}

function Column54() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[304px]" data-name="Column">
      <Header54 />
      <DataCell144 />
      <DataCell145 />
      <DataCell146 />
      <DataCell147 />
    </div>
  );
}

function Header55() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token140() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell148() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token140 />
        </div>
      </div>
    </div>
  );
}

function Token141() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell149() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token141 />
        </div>
      </div>
    </div>
  );
}

function Token142() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell150() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token142 />
        </div>
      </div>
    </div>
  );
}

function Token143() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell151() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token143 />
        </div>
      </div>
    </div>
  );
}

function Column55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header55 />
      <DataCell148 />
      <DataCell149 />
      <DataCell150 />
      <DataCell151 />
    </div>
  );
}

function Header56() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Decoration
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell152() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            -
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell153() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            -
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell154() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            -
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell155() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[16px] text-black text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Underline
          </p>
        </div>
      </div>
    </div>
  );
}

function Column56() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[178px]" data-name="Column">
      <Header56 />
      <DataCell152 />
      <DataCell153 />
      <DataCell154 />
      <DataCell155 />
    </div>
  );
}

function DataTable8() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column50 />
        <Column51 />
        <Column52 />
        <Column53 />
        <Column54 />
        <Column55 />
        <Column56 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function LabelLg() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Label / lg">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Label / lg
      </p>
      <DataTable8 />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start justify-center relative shrink-0" data-name="Label">
      <LabelSm />
      <LabelMd />
      <LabelLg />
    </div>
  );
}

function Header57() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token144() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.body-sm-regular</p>
    </div>
  );
}

function DataCell156() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token144 />
        </div>
      </div>
    </div>
  );
}

function Token145() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.body-sm-semibold</p>
    </div>
  );
}

function DataCell157() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token145 />
        </div>
      </div>
    </div>
  );
}

function Token146() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.body-sm-bold</p>
    </div>
  );
}

function DataCell158() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token146 />
        </div>
      </div>
    </div>
  );
}

function Column57() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[324px]" data-name="Column">
      <Header57 />
      <DataCell156 />
      <DataCell157 />
      <DataCell158 />
    </div>
  );
}

function Header58() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token147() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell159() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token147 />
        </div>
      </div>
    </div>
  );
}

function Token148() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell160() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token148 />
        </div>
      </div>
    </div>
  );
}

function Token149() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell161() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token149 />
        </div>
      </div>
    </div>
  );
}

function Column58() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[304px]" data-name="Column">
      <Header58 />
      <DataCell159 />
      <DataCell160 />
      <DataCell161 />
    </div>
  );
}

function Header59() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token150() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-sm</p>
    </div>
  );
}

function DataCell162() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token150 />
        </div>
      </div>
    </div>
  );
}

function Token151() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-sm</p>
    </div>
  );
}

function DataCell163() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token151 />
        </div>
      </div>
    </div>
  );
}

function Token152() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-sm</p>
    </div>
  );
}

function DataCell164() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token152 />
        </div>
      </div>
    </div>
  );
}

function Column59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[228px]" data-name="Column">
      <Header59 />
      <DataCell162 />
      <DataCell163 />
      <DataCell164 />
    </div>
  );
}

function Header60() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token153() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-400</p>
    </div>
  );
}

function DataCell165() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token153 />
        </div>
      </div>
    </div>
  );
}

function Token154() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell166() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token154 />
        </div>
      </div>
    </div>
  );
}

function Token155() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-700</p>
    </div>
  );
}

function DataCell167() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token155 />
        </div>
      </div>
    </div>
  );
}

function Column60() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header60 />
      <DataCell165 />
      <DataCell166 />
      <DataCell167 />
    </div>
  );
}

function Header61() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token156() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-sm</p>
    </div>
  );
}

function DataCell168() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token156 />
        </div>
      </div>
    </div>
  );
}

function Token157() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-sm</p>
    </div>
  );
}

function DataCell169() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token157 />
        </div>
      </div>
    </div>
  );
}

function Token158() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-sm</p>
    </div>
  );
}

function DataCell170() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token158 />
        </div>
      </div>
    </div>
  );
}

function Column61() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[295px]" data-name="Column">
      <Header61 />
      <DataCell168 />
      <DataCell169 />
      <DataCell170 />
    </div>
  );
}

function Header62() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token159() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell171() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token159 />
        </div>
      </div>
    </div>
  );
}

function Token160() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell172() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token160 />
        </div>
      </div>
    </div>
  );
}

function Token161() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell173() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token161 />
        </div>
      </div>
    </div>
  );
}

function Column62() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header62 />
      <DataCell171 />
      <DataCell172 />
      <DataCell173 />
    </div>
  );
}

function DataTable9() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column57 />
        <Column58 />
        <Column59 />
        <Column60 />
        <Column61 />
        <Column62 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function BodySm() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Body / sm">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Body / sm
      </p>
      <DataTable9 />
    </div>
  );
}

function Header63() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token162() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.body-md-regular</p>
    </div>
  );
}

function DataCell174() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token162 />
        </div>
      </div>
    </div>
  );
}

function Token163() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.body-md-semibold</p>
    </div>
  );
}

function DataCell175() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token163 />
        </div>
      </div>
    </div>
  );
}

function Token164() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.body-md-bold</p>
    </div>
  );
}

function DataCell176() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token164 />
        </div>
      </div>
    </div>
  );
}

function Column63() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[324px]" data-name="Column">
      <Header63 />
      <DataCell174 />
      <DataCell175 />
      <DataCell176 />
    </div>
  );
}

function Header64() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token165() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell177() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token165 />
        </div>
      </div>
    </div>
  );
}

function Token166() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell178() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token166 />
        </div>
      </div>
    </div>
  );
}

function Token167() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell179() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token167 />
        </div>
      </div>
    </div>
  );
}

function Column64() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[304px]" data-name="Column">
      <Header64 />
      <DataCell177 />
      <DataCell178 />
      <DataCell179 />
    </div>
  );
}

function Header65() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token168() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-md</p>
    </div>
  );
}

function DataCell180() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token168 />
        </div>
      </div>
    </div>
  );
}

function Token169() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-md</p>
    </div>
  );
}

function DataCell181() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token169 />
        </div>
      </div>
    </div>
  );
}

function Token170() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-md</p>
    </div>
  );
}

function DataCell182() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token170 />
        </div>
      </div>
    </div>
  );
}

function Column65() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[228px]" data-name="Column">
      <Header65 />
      <DataCell180 />
      <DataCell181 />
      <DataCell182 />
    </div>
  );
}

function Header66() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token171() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-400</p>
    </div>
  );
}

function DataCell183() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token171 />
        </div>
      </div>
    </div>
  );
}

function Token172() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell184() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token172 />
        </div>
      </div>
    </div>
  );
}

function Token173() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-700</p>
    </div>
  );
}

function DataCell185() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token173 />
        </div>
      </div>
    </div>
  );
}

function Column66() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header66 />
      <DataCell183 />
      <DataCell184 />
      <DataCell185 />
    </div>
  );
}

function Header67() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token174() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-md</p>
    </div>
  );
}

function DataCell186() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token174 />
        </div>
      </div>
    </div>
  );
}

function Token175() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-md</p>
    </div>
  );
}

function DataCell187() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token175 />
        </div>
      </div>
    </div>
  );
}

function Token176() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-md</p>
    </div>
  );
}

function DataCell188() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token176 />
        </div>
      </div>
    </div>
  );
}

function Column67() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[295px]" data-name="Column">
      <Header67 />
      <DataCell186 />
      <DataCell187 />
      <DataCell188 />
    </div>
  );
}

function Header68() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token177() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell189() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token177 />
        </div>
      </div>
    </div>
  );
}

function Token178() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell190() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token178 />
        </div>
      </div>
    </div>
  );
}

function Token179() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell191() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token179 />
        </div>
      </div>
    </div>
  );
}

function Column68() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header68 />
      <DataCell189 />
      <DataCell190 />
      <DataCell191 />
    </div>
  );
}

function DataTable10() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column63 />
        <Column64 />
        <Column65 />
        <Column66 />
        <Column67 />
        <Column68 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function BodyMd() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Body / md">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Body / md
      </p>
      <DataTable10 />
    </div>
  );
}

function Header69() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Token
          </p>
        </div>
      </div>
    </div>
  );
}

function Token180() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.body-lg-regular</p>
    </div>
  );
}

function DataCell192() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token180 />
        </div>
      </div>
    </div>
  );
}

function Token181() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.body-lg-semibold</p>
    </div>
  );
}

function DataCell193() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token181 />
        </div>
      </div>
    </div>
  );
}

function Token182() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$text.body-lg-bold</p>
    </div>
  );
}

function DataCell194() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token182 />
        </div>
      </div>
    </div>
  );
}

function Column69() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[324px]" data-name="Column">
      <Header69 />
      <DataCell192 />
      <DataCell193 />
      <DataCell194 />
    </div>
  );
}

function Header70() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Typeface
          </p>
        </div>
      </div>
    </div>
  );
}

function Token183() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell195() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token183 />
        </div>
      </div>
    </div>
  );
}

function Token184() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell196() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token184 />
        </div>
      </div>
    </div>
  );
}

function Token185() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typeface.nunitosans</p>
    </div>
  );
}

function DataCell197() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token185 />
        </div>
      </div>
    </div>
  );
}

function Column70() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[304px]" data-name="Column">
      <Header70 />
      <DataCell195 />
      <DataCell196 />
      <DataCell197 />
    </div>
  );
}

function Header71() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Font size
          </p>
        </div>
      </div>
    </div>
  );
}

function Token186() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-lg</p>
    </div>
  );
}

function DataCell198() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token186 />
        </div>
      </div>
    </div>
  );
}

function Token187() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-lg</p>
    </div>
  );
}

function DataCell199() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token187 />
        </div>
      </div>
    </div>
  );
}

function Token188() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-lg</p>
    </div>
  );
}

function DataCell200() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token188 />
        </div>
      </div>
    </div>
  );
}

function Column71() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[228px]" data-name="Column">
      <Header71 />
      <DataCell198 />
      <DataCell199 />
      <DataCell200 />
    </div>
  );
}

function Header72() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Weight
          </p>
        </div>
      </div>
    </div>
  );
}

function Token189() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-400</p>
    </div>
  );
}

function DataCell201() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token189 />
        </div>
      </div>
    </div>
  );
}

function Token190() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-600</p>
    </div>
  );
}

function DataCell202() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token190 />
        </div>
      </div>
    </div>
  );
}

function Token191() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.weight-700</p>
    </div>
  );
}

function DataCell203() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token191 />
        </div>
      </div>
    </div>
  );
}

function Column72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header72 />
      <DataCell201 />
      <DataCell202 />
      <DataCell203 />
    </div>
  );
}

function Header73() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Line height
          </p>
        </div>
      </div>
    </div>
  );
}

function Token192() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-lg</p>
    </div>
  );
}

function DataCell204() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token192 />
        </div>
      </div>
    </div>
  );
}

function Token193() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-lg</p>
    </div>
  );
}

function DataCell205() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token193 />
        </div>
      </div>
    </div>
  );
}

function Token194() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-lg</p>
    </div>
  );
}

function DataCell206() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token194 />
        </div>
      </div>
    </div>
  );
}

function Column73() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[295px]" data-name="Column">
      <Header73 />
      <DataCell204 />
      <DataCell205 />
      <DataCell206 />
    </div>
  );
}

function Header74() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Letter spacing
          </p>
        </div>
      </div>
    </div>
  );
}

function Token195() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell207() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token195 />
        </div>
      </div>
    </div>
  );
}

function Token196() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell208() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token196 />
        </div>
      </div>
    </div>
  );
}

function Token197() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell209() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token197 />
        </div>
      </div>
    </div>
  );
}

function Column74() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header74 />
      <DataCell207 />
      <DataCell208 />
      <DataCell209 />
    </div>
  );
}

function DataTable11() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column69 />
        <Column70 />
        <Column71 />
        <Column72 />
        <Column73 />
        <Column74 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function BodyLg() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Body / lg">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Body / lg
      </p>
      <DataTable11 />
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start justify-center relative shrink-0" data-name="Body">
      <BodySm />
      <BodyMd />
      <BodyLg />
    </div>
  );
}

export default function TextStyle() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex gap-[160px] items-start p-[80px] relative size-full" data-name="Text style">
      <Title />
      <Label />
      <Body />
    </div>
  );
}
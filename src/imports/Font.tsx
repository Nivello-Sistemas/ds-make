function Header() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-sm</p>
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-md</p>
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

function Token2() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-lg</p>
    </div>
  );
}

function DataCell2() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token2 />
        </div>
      </div>
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[228px]" data-name="Column">
      <Header />
      <DataCell />
      <DataCell1 />
      <DataCell2 />
    </div>
  );
}

function Header1() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Large
          </p>
        </div>
      </div>
    </div>
  );
}

function Token3() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-14</p>
    </div>
  );
}

function DataCell3() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token3 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#1e1e1f] text-[14px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token4() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-16</p>
    </div>
  );
}

function DataCell4() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token4 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token5() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-18</p>
    </div>
  );
}

function DataCell5() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token5 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#1e1e1f] text-[18px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header1 />
      <DataCell3 />
      <DataCell4 />
      <DataCell5 />
    </div>
  );
}

function Header2() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Medium
          </p>
        </div>
      </div>
    </div>
  );
}

function Token6() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-12</p>
    </div>
  );
}

function DataCell6() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token6 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[16px] relative shrink-0 text-[#1e1e1f] text-[12px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token7() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-14</p>
    </div>
  );
}

function DataCell7() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token7 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#1e1e1f] text-[14px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token8() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-16</p>
    </div>
  );
}

function DataCell8() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token8 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header2 />
      <DataCell6 />
      <DataCell7 />
      <DataCell8 />
    </div>
  );
}

function Header3() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Small
          </p>
        </div>
      </div>
    </div>
  );
}

function Token9() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-12</p>
    </div>
  );
}

function DataCell9() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token9 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[16px] relative shrink-0 text-[#1e1e1f] text-[12px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token10() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-14</p>
    </div>
  );
}

function DataCell10() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token10 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#1e1e1f] text-[14px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token11() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$fontsize-16</p>
    </div>
  );
}

function DataCell11() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token11 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Column3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header3 />
      <DataCell9 />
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
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function FontSize() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Font size">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Font size
      </p>
      <DataTable />
    </div>
  );
}

function Header4() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-sm</p>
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-md</p>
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

function Token14() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-label-lg</p>
    </div>
  );
}

function DataCell14() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token14 />
        </div>
      </div>
    </div>
  );
}

function Column4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[300px]" data-name="Column">
      <Header4 />
      <DataCell12 />
      <DataCell13 />
      <DataCell14 />
    </div>
  );
}

function Header5() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Large
          </p>
        </div>
      </div>
    </div>
  );
}

function Token15() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-18</p>
    </div>
  );
}

function DataCell15() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token15 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[18px] relative shrink-0 text-[#1e1e1f] text-[14px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token16() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-20</p>
    </div>
  );
}

function DataCell16() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token16 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token17() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-24</p>
    </div>
  );
}

function DataCell17() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token17 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#1e1e1f] text-[18px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Column5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header5 />
      <DataCell15 />
      <DataCell16 />
      <DataCell17 />
    </div>
  );
}

function Header6() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Medium
          </p>
        </div>
      </div>
    </div>
  );
}

function Token18() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-16</p>
    </div>
  );
}

function DataCell18() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token18 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[16px] relative shrink-0 text-[#1e1e1f] text-[12px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token19() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-20</p>
    </div>
  );
}

function DataCell19() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token19 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#1e1e1f] text-[14px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token20() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-24</p>
    </div>
  );
}

function DataCell20() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token20 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Column6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header6 />
      <DataCell18 />
      <DataCell19 />
      <DataCell20 />
    </div>
  );
}

function Header7() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Small
          </p>
        </div>
      </div>
    </div>
  );
}

function Token21() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-16</p>
    </div>
  );
}

function DataCell21() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token21 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[16px] relative shrink-0 text-[#1e1e1f] text-[12px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token22() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-20</p>
    </div>
  );
}

function DataCell22() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token22 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#1e1e1f] text-[14px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token23() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-24</p>
    </div>
  );
}

function DataCell23() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token23 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Column7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header7 />
      <DataCell21 />
      <DataCell22 />
      <DataCell23 />
    </div>
  );
}

function DataTable1() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column4 />
        <Column5 />
        <Column6 />
        <Column7 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Label">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Font line height / Label
      </p>
      <DataTable1 />
    </div>
  );
}

function Header8() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-sm</p>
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-md</p>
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

function Token26() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-body-lg</p>
    </div>
  );
}

function DataCell26() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token26 />
        </div>
      </div>
    </div>
  );
}

function Column8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[300px]" data-name="Column">
      <Header8 />
      <DataCell24 />
      <DataCell25 />
      <DataCell26 />
    </div>
  );
}

function Header9() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Large
          </p>
        </div>
      </div>
    </div>
  );
}

function Token27() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-20</p>
    </div>
  );
}

function DataCell27() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token27 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#1e1e1f] text-[14px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token28() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-24</p>
    </div>
  );
}

function DataCell28() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token28 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token29() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-32</p>
    </div>
  );
}

function DataCell29() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token29 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[32px] relative shrink-0 text-[#1e1e1f] text-[18px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Column9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header9 />
      <DataCell27 />
      <DataCell28 />
      <DataCell29 />
    </div>
  );
}

function Header10() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Medium
          </p>
        </div>
      </div>
    </div>
  );
}

function Token30() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-16</p>
    </div>
  );
}

function DataCell30() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token30 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[16px] relative shrink-0 text-[#1e1e1f] text-[12px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token31() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-20</p>
    </div>
  );
}

function DataCell31() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token31 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#1e1e1f] text-[14px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token32() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-24</p>
    </div>
  );
}

function DataCell32() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token32 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Column10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header10 />
      <DataCell30 />
      <DataCell31 />
      <DataCell32 />
    </div>
  );
}

function Header11() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Small
          </p>
        </div>
      </div>
    </div>
  );
}

function Token33() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-16</p>
    </div>
  );
}

function DataCell33() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token33 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[16px] relative shrink-0 text-[#1e1e1f] text-[12px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token34() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-20</p>
    </div>
  );
}

function DataCell34() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token34 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#1e1e1f] text-[14px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Token35() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$lineheight-24</p>
    </div>
  );
}

function DataCell35() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <Token35 />
          <p className="font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Column11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[340px]" data-name="Column">
      <Header11 />
      <DataCell33 />
      <DataCell34 />
      <DataCell35 />
    </div>
  );
}

function DataTable2() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column8 />
        <Column9 />
        <Column10 />
        <Column11 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Body">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Font line height / Body
      </p>
      <DataTable2 />
    </div>
  );
}

function FontLineHeight() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start justify-center relative shrink-0" data-name="Font line height">
      <Label />
      <Body />
    </div>
  );
}

export default function Font() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex gap-[160px] items-start p-[80px] relative size-full" data-name="Font">
      <FontSize />
      <FontLineHeight />
    </div>
  );
}
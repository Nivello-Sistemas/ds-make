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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.weight-400</p>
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.weight-500</p>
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.weight-600</p>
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

function Token3() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.weight-700</p>
    </div>
  );
}

function DataCell3() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token3 />
        </div>
      </div>
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[314px]" data-name="Column">
      <Header />
      <DataCell />
      <DataCell1 />
      <DataCell2 />
      <DataCell3 />
    </div>
  );
}

function Header1() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Valor
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell4() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            400
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell5() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            500
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell6() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            600
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell7() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            700
          </p>
        </div>
      </div>
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[138px]" data-name="Column">
      <Header1 />
      <DataCell4 />
      <DataCell5 />
      <DataCell6 />
      <DataCell7 />
    </div>
  );
}

function DataTable() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column />
        <Column1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Weight() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Weight">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Weight
      </p>
      <DataTable />
    </div>
  );
}

function Header2() {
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

function Token4() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.fontsize-12</p>
    </div>
  );
}

function DataCell8() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.fontsize-14</p>
    </div>
  );
}

function DataCell9() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token5 />
        </div>
      </div>
    </div>
  );
}

function Token6() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.fontsize-16</p>
    </div>
  );
}

function DataCell10() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.fontsize-18</p>
    </div>
  );
}

function DataCell11() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token7 />
        </div>
      </div>
    </div>
  );
}

function Token8() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.fontsize-24</p>
    </div>
  );
}

function DataCell12() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.fontsize-32</p>
    </div>
  );
}

function DataCell13() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token9 />
        </div>
      </div>
    </div>
  );
}

function Token10() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.fontsize-40</p>
    </div>
  );
}

function DataCell14() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token10 />
        </div>
      </div>
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[324px]" data-name="Column">
      <Header2 />
      <DataCell8 />
      <DataCell9 />
      <DataCell10 />
      <DataCell11 />
      <DataCell12 />
      <DataCell13 />
      <DataCell14 />
    </div>
  );
}

function Header3() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Valor
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell15() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            12
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell16() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            14
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell17() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            16
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell18() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            18
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell19() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            24
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell20() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            32
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell21() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            40
          </p>
        </div>
      </div>
    </div>
  );
}

function Column3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[138px]" data-name="Column">
      <Header3 />
      <DataCell15 />
      <DataCell16 />
      <DataCell17 />
      <DataCell18 />
      <DataCell19 />
      <DataCell20 />
      <DataCell21 />
    </div>
  );
}

function DataTable1() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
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
      <DataTable1 />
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

function Token11() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.lineheight-16</p>
    </div>
  );
}

function DataCell22() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token11 />
        </div>
      </div>
    </div>
  );
}

function Token12() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.lineheight-18</p>
    </div>
  );
}

function DataCell23() {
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.lineheight-20</p>
    </div>
  );
}

function DataCell24() {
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.lineheight-22</p>
    </div>
  );
}

function DataCell25() {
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

function Token15() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.lineheight-24</p>
    </div>
  );
}

function DataCell26() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token15 />
        </div>
      </div>
    </div>
  );
}

function Token16() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.lineheight-32</p>
    </div>
  );
}

function DataCell27() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.lineheight-40</p>
    </div>
  );
}

function DataCell28() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token17 />
        </div>
      </div>
    </div>
  );
}

function Token18() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.lineheight-48</p>
    </div>
  );
}

function DataCell29() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token18 />
        </div>
      </div>
    </div>
  );
}

function Column4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[343px]" data-name="Column">
      <Header4 />
      <DataCell22 />
      <DataCell23 />
      <DataCell24 />
      <DataCell25 />
      <DataCell26 />
      <DataCell27 />
      <DataCell28 />
      <DataCell29 />
    </div>
  );
}

function Header5() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Valor
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell30() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            16
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell31() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            18
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell32() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            20
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell33() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            22
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell34() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            24
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell35() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            32
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell36() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            40
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell37() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            48
          </p>
        </div>
      </div>
    </div>
  );
}

function Column5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[138px]" data-name="Column">
      <Header5 />
      <DataCell30 />
      <DataCell31 />
      <DataCell32 />
      <DataCell33 />
      <DataCell34 />
      <DataCell35 />
      <DataCell36 />
      <DataCell37 />
    </div>
  );
}

function DataTable2() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column4 />
        <Column5 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function LineHeight() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Line height">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Line height
      </p>
      <DataTable2 />
    </div>
  );
}

function Header6() {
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

function Token19() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$Typescale.letterspacing-0</p>
    </div>
  );
}

function DataCell38() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[80px] relative size-full">
          <Token19 />
        </div>
      </div>
    </div>
  );
}

function Column6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[362px]" data-name="Column">
      <Header6 />
      <DataCell38 />
    </div>
  );
}

function Header7() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Valor
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell39() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            0
          </p>
        </div>
      </div>
    </div>
  );
}

function Column7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[138px]" data-name="Column">
      <Header7 />
      <DataCell39 />
    </div>
  );
}

function DataTable3() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column6 />
        <Column7 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function LetterSpacing() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Letter spacing">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Letter spacing
      </p>
      <DataTable3 />
    </div>
  );
}

export default function Typescale() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex gap-[160px] items-start p-[80px] relative size-full" data-name="Typescale">
      <Weight />
      <FontSize />
      <LineHeight />
      <LetterSpacing />
    </div>
  );
}
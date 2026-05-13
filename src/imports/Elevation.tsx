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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$elevation-sm</p>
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

function Column() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[237px]" data-name="Column">
      <Header />
      <DataCell />
    </div>
  );
}

function Header1() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[40px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Cor
          </p>
        </div>
      </div>
    </div>
  );
}

function Token1() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$alfa-10</p>
    </div>
  );
}

function DataCell1() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[20px] pr-[40px] relative size-full">
          <Token1 />
        </div>
      </div>
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[149px]" data-name="Column">
      <Header1 />
      <DataCell1 />
    </div>
  );
}

function Header2() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[40px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Posição
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell2() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="content-stretch flex flex-col font-['Nunito_Sans:Regular',sans-serif] font-normal gap-[8px] items-end justify-center leading-[20px] pl-[40px] pr-[20px] relative size-full text-[#1e1e1f] text-[16px] text-center">
          <p className="relative shrink-0" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            X: 0
          </p>
          <p className="relative shrink-0" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Y: 0
          </p>
        </div>
      </div>
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[115px]" data-name="Column">
      <Header2 />
      <DataCell2 />
    </div>
  );
}

function Header3() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[40px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Blur
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell3() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col items-end justify-center size-full">
        <div className="content-stretch flex flex-col items-end justify-center pl-[40px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            8
          </p>
        </div>
      </div>
    </div>
  );
}

function Column3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[91px]" data-name="Column">
      <Header3 />
      <DataCell3 />
    </div>
  );
}

function Header4() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[40px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Spread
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
      <div className="flex flex-col items-end justify-center size-full">
        <div className="content-stretch flex flex-col items-end justify-center pl-[40px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            2
          </p>
        </div>
      </div>
    </div>
  );
}

function Column4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[112px]" data-name="Column">
      <Header4 />
      <DataCell4 />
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
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

export default function Elevation() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative size-full" data-name="Elevation">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Elevation
      </p>
      <DataTable />
    </div>
  );
}
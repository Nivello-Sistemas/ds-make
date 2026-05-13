import imgImage from "figma:asset/18bbbef5f55b8bddea5ddb8485e94e6186f2e3d8.png";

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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$background-blur-sm</p>
    </div>
  );
}

function DataCell() {
  return (
    <div className="bg-white h-[292px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex items-start pl-[20px] pr-[80px] pt-[20px] relative size-full">
        <Token />
      </div>
    </div>
  );
}

function Token1() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$background-blur-md</p>
    </div>
  );
}

function DataCell1() {
  return (
    <div className="bg-white h-[292px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex items-start pl-[20px] pr-[80px] pt-[20px] relative size-full">
        <Token1 />
      </div>
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[295px]" data-name="Column">
      <Header />
      <DataCell />
      <DataCell1 />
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

function DataCell2() {
  return (
    <div className="bg-white h-[292px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row justify-end size-full">
        <div className="content-stretch flex items-start justify-end pl-[80px] pr-[20px] pt-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            4
          </p>
        </div>
      </div>
    </div>
  );
}

function DataCell3() {
  return (
    <div className="bg-white h-[292px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row justify-end size-full">
        <div className="content-stretch flex items-start justify-end pl-[80px] pr-[20px] pt-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#1e1e1f] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            8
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
      <DataCell2 />
      <DataCell3 />
    </div>
  );
}

function Header2() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[80px] pr-[20px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Exemplo
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return <div className="backdrop-blur-[2px] bg-[rgba(5,5,5,0.7)] flex-[1_0_0] min-h-px min-w-px w-full" data-name="Frame" />;
}

function Image() {
  return (
    <div className="content-stretch flex flex-col h-[252px] items-center justify-center overflow-clip relative shrink-0 w-[400px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
      <Frame />
    </div>
  );
}

function DataCell4() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end p-[20px] relative w-full">
          <Image />
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return <div className="backdrop-blur-[4px] bg-[rgba(5,5,5,0.7)] flex-[1_0_0] min-h-px min-w-px w-full" data-name="Frame" />;
}

function Image1() {
  return (
    <div className="content-stretch flex flex-col h-[252px] items-center justify-center overflow-clip relative shrink-0 w-[400px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
      <Frame1 />
    </div>
  );
}

function DataCell5() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end p-[20px] relative w-full">
          <Image1 />
        </div>
      </div>
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[440px]" data-name="Column">
      <Header2 />
      <DataCell4 />
      <DataCell5 />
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
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

export default function BackgroundBlur() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative size-full" data-name="Background blur">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Background blur
      </p>
      <DataTable />
    </div>
  );
}
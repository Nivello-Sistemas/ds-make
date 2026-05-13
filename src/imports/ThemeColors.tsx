import imgEllipse from "figma:asset/bf688ffd9f70f51923069d4efed0d75d0599816f.png";
import imgEllipse1 from "figma:asset/bf688ffd9f70f51923069d4efed0d75d0599816f.png";
import imgEllipse2 from "figma:asset/bf688ffd9f70f51923069d4efed0d75d0599816f.png";
import imgEllipse3 from "figma:asset/fe2b930d69c383f35a3e27ee175c325f72c36b5c.png";
import imgEllipse4 from "figma:asset/c725667912915999d4489147b82fba4ea08ac30f.png";
import imgEllipse5 from "figma:asset/bf9d339939f3b01530fd213fcae3054f9c39b265.png";
import imgEllipse6 from "figma:asset/bf688ffd9f70f51923069d4efed0d75d0599816f.png";

function Header() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[64px] relative size-full">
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
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.background-primary</p>
    </div>
  );
}

function DataCell() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[64px] relative size-full">
          <Token />
        </div>
      </div>
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[336px]" data-name="Column">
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
        <div className="content-stretch flex items-center pl-[20px] pr-[64px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Group
          </p>
        </div>
      </div>
    </div>
  );
}

function Token1() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell1() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[20px] pr-[64px] relative size-full">
          <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
              <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
            </svg>
          </div>
          <Token1 />
        </div>
      </div>
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[320px]" data-name="Column">
      <Header1 />
      <DataCell1 />
    </div>
  );
}

function Header2() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[64px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Club
          </p>
        </div>
      </div>
    </div>
  );
}

function Token2() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell2() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[20px] pr-[64px] relative size-full">
          <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
              <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
            </svg>
          </div>
          <Token2 />
        </div>
      </div>
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[320px]" data-name="Column">
      <Header2 />
      <DataCell2 />
    </div>
  );
}

function Header3() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[20px] pr-[64px] relative size-full">
          <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Escritório
          </p>
        </div>
      </div>
    </div>
  );
}

function Token3() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell3() {
  return (
    <div className="bg-white h-[80px] relative shrink-0 w-full" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[20px] pr-[64px] relative size-full">
          <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
              <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
            </svg>
          </div>
          <Token3 />
        </div>
      </div>
    </div>
  );
}

function Column3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[320px]" data-name="Column">
      <Header3 />
      <DataCell3 />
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

function BackgroundColors() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Background colors">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Background colors
      </p>
      <DataTable />
    </div>
  );
}

function Header4() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token4() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-primary</p>
    </div>
  );
}

function DataCell4() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token4 />
    </div>
  );
}

function Token5() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-secondary</p>
    </div>
  );
}

function DataCell5() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token5 />
    </div>
  );
}

function Token6() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-tertiary</p>
    </div>
  );
}

function DataCell6() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token6 />
    </div>
  );
}

function Token7() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-neutral</p>
    </div>
  );
}

function DataCell7() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token7 />
    </div>
  );
}

function Token8() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-brand</p>
    </div>
  );
}

function DataCell8() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token8 />
    </div>
  );
}

function Column4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header4 />
      <DataCell4 />
      <DataCell5 />
      <DataCell6 />
      <DataCell7 />
      <DataCell8 />
    </div>
  );
}

function Header5() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token9() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell9() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token9 />
    </div>
  );
}

function Token10() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-99</p>
    </div>
  );
}

function DataCell10() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAF9FC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token10 />
    </div>
  );
}

function Token11() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell11() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token11 />
    </div>
  );
}

function Token12() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-50</p>
    </div>
  );
}

function DataCell12() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #6C6B6E)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token12 />
    </div>
  );
}

function Token13() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.group-20</p>
    </div>
  );
}

function DataCell13() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token13 />
    </div>
  );
}

function Column5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header5 />
      <DataCell9 />
      <DataCell10 />
      <DataCell11 />
      <DataCell12 />
      <DataCell13 />
    </div>
  );
}

function Header6() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token14() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell14() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token14 />
    </div>
  );
}

function Token15() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-99</p>
    </div>
  );
}

function DataCell15() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAF9FC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token15 />
    </div>
  );
}

function Token16() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell16() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token16 />
    </div>
  );
}

function Token17() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-50</p>
    </div>
  );
}

function DataCell17() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #6C6B6E)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token17 />
    </div>
  );
}

function Token18() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.club-60</p>
    </div>
  );
}

function DataCell18() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ED1A57)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token18 />
    </div>
  );
}

function Column6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header6 />
      <DataCell14 />
      <DataCell15 />
      <DataCell16 />
      <DataCell17 />
      <DataCell18 />
    </div>
  );
}

function Header7() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token19() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell19() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token19 />
    </div>
  );
}

function Token20() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-99</p>
    </div>
  );
}

function DataCell20() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAF9FC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token20 />
    </div>
  );
}

function Token21() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell21() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token21 />
    </div>
  );
}

function Token22() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-50</p>
    </div>
  );
}

function DataCell22() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #6C6B6E)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token22 />
    </div>
  );
}

function Token23() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.esc-20</p>
    </div>
  );
}

function DataCell23() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token23 />
    </div>
  );
}

function Column7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header7 />
      <DataCell19 />
      <DataCell20 />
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

function Surface() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Surface">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Surface colors
      </p>
      <DataTable1 />
    </div>
  );
}

function Header8() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token24() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-feedback-green-light</p>
    </div>
  );
}

function DataCell24() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token24 />
    </div>
  );
}

function Token25() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-feedback-red-light</p>
    </div>
  );
}

function DataCell25() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token25 />
    </div>
  );
}

function Token26() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-feedback-amber-light</p>
    </div>
  );
}

function DataCell26() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token26 />
    </div>
  );
}

function Token27() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-feedback-blue-light</p>
    </div>
  );
}

function DataCell27() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token27 />
    </div>
  );
}

function Token28() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-feedback-green-dark</p>
    </div>
  );
}

function DataCell28() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token28 />
    </div>
  );
}

function Token29() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-feedback-red-dark</p>
    </div>
  );
}

function DataCell29() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token29 />
    </div>
  );
}

function Token30() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-feedback-amber-dark</p>
    </div>
  );
}

function DataCell30() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token30 />
    </div>
  );
}

function Token31() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-feedback-blue-dark</p>
    </div>
  );
}

function DataCell31() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token31 />
    </div>
  );
}

function Column8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header8 />
      <DataCell24 />
      <DataCell25 />
      <DataCell26 />
      <DataCell27 />
      <DataCell28 />
      <DataCell29 />
      <DataCell30 />
      <DataCell31 />
    </div>
  );
}

function Header9() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token32() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-70</p>
    </div>
  );
}

function DataCell32() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #8DD586)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token32 />
    </div>
  );
}

function Token33() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-90</p>
    </div>
  );
}

function DataCell33() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FCCACA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token33 />
    </div>
  );
}

function Token34() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-90</p>
    </div>
  );
}

function DataCell34() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE68A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token34 />
    </div>
  );
}

function Token35() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-70</p>
    </div>
  );
}

function DataCell35() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #80A3EA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token35 />
    </div>
  );
}

function Token36() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-50</p>
    </div>
  );
}

function DataCell36() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #50AE47)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token36 />
    </div>
  );
}

function Token37() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell37() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token37 />
    </div>
  );
}

function Token38() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-50</p>
    </div>
  );
}

function DataCell38() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D97706)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token38 />
    </div>
  );
}

function Token39() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-50</p>
    </div>
  );
}

function DataCell39() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #2C60C9)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token39 />
    </div>
  );
}

function Column9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header9 />
      <DataCell32 />
      <DataCell33 />
      <DataCell34 />
      <DataCell35 />
      <DataCell36 />
      <DataCell37 />
      <DataCell38 />
      <DataCell39 />
    </div>
  );
}

function Header10() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token40() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-70</p>
    </div>
  );
}

function DataCell40() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #8DD586)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token40 />
    </div>
  );
}

function Token41() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-90</p>
    </div>
  );
}

function DataCell41() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FCCACA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token41 />
    </div>
  );
}

function Token42() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-90</p>
    </div>
  );
}

function DataCell42() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE68A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token42 />
    </div>
  );
}

function Token43() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-70</p>
    </div>
  );
}

function DataCell43() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #80A3EA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token43 />
    </div>
  );
}

function Token44() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-50</p>
    </div>
  );
}

function DataCell44() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #50AE47)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token44 />
    </div>
  );
}

function Token45() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell45() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token45 />
    </div>
  );
}

function Token46() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-50</p>
    </div>
  );
}

function DataCell46() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D97706)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token46 />
    </div>
  );
}

function Token47() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-50</p>
    </div>
  );
}

function DataCell47() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #2C60C9)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token47 />
    </div>
  );
}

function Column10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header10 />
      <DataCell40 />
      <DataCell41 />
      <DataCell42 />
      <DataCell43 />
      <DataCell44 />
      <DataCell45 />
      <DataCell46 />
      <DataCell47 />
    </div>
  );
}

function Header11() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token48() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-70</p>
    </div>
  );
}

function DataCell48() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #8DD586)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token48 />
    </div>
  );
}

function Token49() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-90</p>
    </div>
  );
}

function DataCell49() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FCCACA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token49 />
    </div>
  );
}

function Token50() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-90</p>
    </div>
  );
}

function DataCell50() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE68A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token50 />
    </div>
  );
}

function Token51() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-70</p>
    </div>
  );
}

function DataCell51() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #80A3EA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token51 />
    </div>
  );
}

function Token52() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-50</p>
    </div>
  );
}

function DataCell52() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #50AE47)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token52 />
    </div>
  );
}

function Token53() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell53() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token53 />
    </div>
  );
}

function Token54() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-50</p>
    </div>
  );
}

function DataCell54() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D97706)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token54 />
    </div>
  );
}

function Token55() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-50</p>
    </div>
  );
}

function DataCell55() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #2C60C9)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token55 />
    </div>
  );
}

function Column11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header11 />
      <DataCell48 />
      <DataCell49 />
      <DataCell50 />
      <DataCell51 />
      <DataCell52 />
      <DataCell53 />
      <DataCell54 />
      <DataCell55 />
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

function Feedback() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Feedback">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Surface colors / Feedback
      </p>
      <DataTable2 />
    </div>
  );
}

function Header12() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token56() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-action-enabled-light</p>
    </div>
  );
}

function DataCell56() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token56 />
    </div>
  );
}

function Token57() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-action-hovered-light</p>
    </div>
  );
}

function DataCell57() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token57 />
    </div>
  );
}

function Token58() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-action-selected-light</p>
    </div>
  );
}

function DataCell58() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token58 />
    </div>
  );
}

function Token59() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-action-disabled-light</p>
    </div>
  );
}

function DataCell59() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token59 />
    </div>
  );
}

function Token60() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-action-enabled-dark</p>
    </div>
  );
}

function DataCell60() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token60 />
    </div>
  );
}

function Token61() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-action-hovered-dark</p>
    </div>
  );
}

function DataCell61() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token61 />
    </div>
  );
}

function Token62() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-action-selected-dark</p>
    </div>
  );
}

function DataCell62() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token62 />
    </div>
  );
}

function Token63() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-action-disabled-dark</p>
    </div>
  );
}

function DataCell63() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token63 />
    </div>
  );
}

function Column12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header12 />
      <DataCell56 />
      <DataCell57 />
      <DataCell58 />
      <DataCell59 />
      <DataCell60 />
      <DataCell61 />
      <DataCell62 />
      <DataCell63 />
    </div>
  );
}

function Header13() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token64() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell64() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token64 />
    </div>
  );
}

function Token65() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell65() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token65 />
    </div>
  );
}

function Token66() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-99</p>
    </div>
  );
}

function DataCell66() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAF9FC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token66 />
    </div>
  );
}

function Token67() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-99</p>
    </div>
  );
}

function DataCell67() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAF9FC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token67 />
    </div>
  );
}

function Token68() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell68() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token68 />
    </div>
  );
}

function Token69() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell69() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token69 />
    </div>
  );
}

function Token70() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell70() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token70 />
    </div>
  );
}

function Token71() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell71() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token71 />
    </div>
  );
}

function Column13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header13 />
      <DataCell64 />
      <DataCell65 />
      <DataCell66 />
      <DataCell67 />
      <DataCell68 />
      <DataCell69 />
      <DataCell70 />
      <DataCell71 />
    </div>
  );
}

function Header14() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token72() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell72() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token72 />
    </div>
  );
}

function Token73() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell73() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token73 />
    </div>
  );
}

function Token74() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-99</p>
    </div>
  );
}

function DataCell74() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAF9FC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token74 />
    </div>
  );
}

function Token75() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-99</p>
    </div>
  );
}

function DataCell75() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAF9FC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token75 />
    </div>
  );
}

function Token76() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell76() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token76 />
    </div>
  );
}

function Token77() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell77() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token77 />
    </div>
  );
}

function Token78() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell78() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token78 />
    </div>
  );
}

function Token79() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell79() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token79 />
    </div>
  );
}

function Column14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header14 />
      <DataCell72 />
      <DataCell73 />
      <DataCell74 />
      <DataCell75 />
      <DataCell76 />
      <DataCell77 />
      <DataCell78 />
      <DataCell79 />
    </div>
  );
}

function Header15() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token80() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell80() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token80 />
    </div>
  );
}

function Token81() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell81() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token81 />
    </div>
  );
}

function Token82() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-99</p>
    </div>
  );
}

function DataCell82() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAF9FC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token82 />
    </div>
  );
}

function Token83() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-99</p>
    </div>
  );
}

function DataCell83() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAF9FC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token83 />
    </div>
  );
}

function Token84() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell84() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token84 />
    </div>
  );
}

function Token85() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell85() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token85 />
    </div>
  );
}

function Token86() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell86() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token86 />
    </div>
  );
}

function Token87() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell87() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token87 />
    </div>
  );
}

function Column15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header15 />
      <DataCell80 />
      <DataCell81 />
      <DataCell82 />
      <DataCell83 />
      <DataCell84 />
      <DataCell85 />
      <DataCell86 />
      <DataCell87 />
    </div>
  );
}

function DataTable3() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column12 />
        <Column13 />
        <Column14 />
        <Column15 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Action() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Action">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Surface colors / Action
      </p>
      <DataTable3 />
    </div>
  );
}

function Header16() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token88() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-button-enabled</p>
    </div>
  );
}

function DataCell88() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token88 />
    </div>
  );
}

function Token89() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-button-hovered</p>
    </div>
  );
}

function DataCell89() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token89 />
    </div>
  );
}

function Token90() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-button-selected</p>
    </div>
  );
}

function DataCell90() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token90 />
    </div>
  );
}

function Token91() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-button-disabled</p>
    </div>
  );
}

function DataCell91() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token91 />
    </div>
  );
}

function Column16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header16 />
      <DataCell88 />
      <DataCell89 />
      <DataCell90 />
      <DataCell91 />
    </div>
  );
}

function Header17() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token92() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell92() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token92 />
    </div>
  );
}

function Token93() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell93() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token93 />
    </div>
  );
}

function Token94() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell94() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token94 />
    </div>
  );
}

function Token95() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell95() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token95 />
    </div>
  );
}

function Column17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header17 />
      <DataCell92 />
      <DataCell93 />
      <DataCell94 />
      <DataCell95 />
    </div>
  );
}

function Header18() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token96() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell96() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token96 />
    </div>
  );
}

function Token97() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell97() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token97 />
    </div>
  );
}

function Token98() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell98() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token98 />
    </div>
  );
}

function Token99() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell99() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token99 />
    </div>
  );
}

function Column18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header18 />
      <DataCell96 />
      <DataCell97 />
      <DataCell98 />
      <DataCell99 />
    </div>
  );
}

function Header19() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token100() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell100() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token100 />
    </div>
  );
}

function Token101() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell101() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token101 />
    </div>
  );
}

function Token102() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell102() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token102 />
    </div>
  );
}

function Token103() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell103() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token103 />
    </div>
  );
}

function Column19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header19 />
      <DataCell100 />
      <DataCell101 />
      <DataCell102 />
      <DataCell103 />
    </div>
  );
}

function DataTable4() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column16 />
        <Column17 />
        <Column18 />
        <Column19 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Button">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Surface colors / Button
      </p>
      <DataTable4 />
    </div>
  );
}

function Header20() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token104() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-danger-enabled</p>
    </div>
  );
}

function DataCell104() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token104 />
    </div>
  );
}

function Token105() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-danger-hovered</p>
    </div>
  );
}

function DataCell105() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token105 />
    </div>
  );
}

function Token106() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-danger-selected</p>
    </div>
  );
}

function DataCell106() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token106 />
    </div>
  );
}

function Token107() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-danger-disabled</p>
    </div>
  );
}

function DataCell107() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token107 />
    </div>
  );
}

function Column20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header20 />
      <DataCell104 />
      <DataCell105 />
      <DataCell106 />
      <DataCell107 />
    </div>
  );
}

function Header21() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token108() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-50</p>
    </div>
  );
}

function DataCell108() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #CF3030)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token108 />
    </div>
  );
}

function Token109() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell109() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token109 />
    </div>
  );
}

function Token110() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-50</p>
    </div>
  );
}

function DataCell110() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #CF3030)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token110 />
    </div>
  );
}

function Token111() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-80</p>
    </div>
  );
}

function DataCell111() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAA3A3)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token111 />
    </div>
  );
}

function Column21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header21 />
      <DataCell108 />
      <DataCell109 />
      <DataCell110 />
      <DataCell111 />
    </div>
  );
}

function Header22() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token112() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-50</p>
    </div>
  );
}

function DataCell112() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #CF3030)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token112 />
    </div>
  );
}

function Token113() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell113() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token113 />
    </div>
  );
}

function Token114() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-50</p>
    </div>
  );
}

function DataCell114() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #CF3030)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token114 />
    </div>
  );
}

function Token115() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-80</p>
    </div>
  );
}

function DataCell115() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAA3A3)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token115 />
    </div>
  );
}

function Column22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header22 />
      <DataCell112 />
      <DataCell113 />
      <DataCell114 />
      <DataCell115 />
    </div>
  );
}

function Header23() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token116() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-50</p>
    </div>
  );
}

function DataCell116() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #CF3030)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token116 />
    </div>
  );
}

function Token117() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell117() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token117 />
    </div>
  );
}

function Token118() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-50</p>
    </div>
  );
}

function DataCell118() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #CF3030)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token118 />
    </div>
  );
}

function Token119() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-80</p>
    </div>
  );
}

function DataCell119() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FAA3A3)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token119 />
    </div>
  );
}

function Column23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header23 />
      <DataCell116 />
      <DataCell117 />
      <DataCell118 />
      <DataCell119 />
    </div>
  );
}

function DataTable5() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column20 />
        <Column21 />
        <Column22 />
        <Column23 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Danger() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Danger">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Surface colors / Danger
      </p>
      <DataTable5 />
    </div>
  );
}

function Header24() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token120() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-input</p>
    </div>
  );
}

function DataCell120() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token120 />
    </div>
  );
}

function Column24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header24 />
      <DataCell120 />
    </div>
  );
}

function Header25() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token121() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-30-light</p>
    </div>
  );
}

function DataCell121() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse} width="40" />
      </div>
      <Token121 />
    </div>
  );
}

function Column25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header25 />
      <DataCell121 />
    </div>
  );
}

function Header26() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token122() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-30-light</p>
    </div>
  );
}

function DataCell122() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse1} width="40" />
      </div>
      <Token122 />
    </div>
  );
}

function Column26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header26 />
      <DataCell122 />
    </div>
  );
}

function Header27() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token123() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-30-light</p>
    </div>
  );
}

function DataCell123() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse2} width="40" />
      </div>
      <Token123 />
    </div>
  );
}

function Column27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header27 />
      <DataCell123 />
    </div>
  );
}

function DataTable6() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column24 />
        <Column25 />
        <Column26 />
        <Column27 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Input">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Surface colors / Input
      </p>
      <DataTable6 />
    </div>
  );
}

function Header28() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token124() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-badge-brand</p>
    </div>
  );
}

function DataCell124() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token124 />
    </div>
  );
}

function Token125() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-badge-red</p>
    </div>
  );
}

function DataCell125() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token125 />
    </div>
  );
}

function Token126() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-badge-amber</p>
    </div>
  );
}

function DataCell126() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token126 />
    </div>
  );
}

function Token127() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-badge-green</p>
    </div>
  );
}

function DataCell127() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token127 />
    </div>
  );
}

function Token128() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-badge-blue</p>
    </div>
  );
}

function DataCell128() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token128 />
    </div>
  );
}

function Token129() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-badge-purple</p>
    </div>
  );
}

function DataCell129() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token129 />
    </div>
  );
}

function Token130() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-badge-neutral</p>
    </div>
  );
}

function DataCell130() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token130 />
    </div>
  );
}

function Token131() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.surface-badge-disabled</p>
    </div>
  );
}

function DataCell131() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[500px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token131 />
    </div>
  );
}

function Column28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header28 />
      <DataCell124 />
      <DataCell125 />
      <DataCell126 />
      <DataCell127 />
      <DataCell128 />
      <DataCell129 />
      <DataCell130 />
      <DataCell131 />
    </div>
  );
}

function Header29() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token132() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell132() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token132 />
    </div>
  );
}

function Token133() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-95</p>
    </div>
  );
}

function DataCell133() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE2E2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token133 />
    </div>
  );
}

function Token134() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-95</p>
    </div>
  );
}

function DataCell134() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FEF3C7)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token134 />
    </div>
  );
}

function Token135() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-95</p>
    </div>
  );
}

function DataCell135() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E6F6E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token135 />
    </div>
  );
}

function Token136() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-95</p>
    </div>
  );
}

function DataCell136() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E0E9FA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token136 />
    </div>
  );
}

function Token137() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-95</p>
    </div>
  );
}

function DataCell137() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #F3E8FF)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token137 />
    </div>
  );
}

function Token138() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell138() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token138 />
    </div>
  );
}

function Token139() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell139() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token139 />
    </div>
  );
}

function Column29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header29 />
      <DataCell132 />
      <DataCell133 />
      <DataCell134 />
      <DataCell135 />
      <DataCell136 />
      <DataCell137 />
      <DataCell138 />
      <DataCell139 />
    </div>
  );
}

function Header30() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token140() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell140() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token140 />
    </div>
  );
}

function Token141() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-95</p>
    </div>
  );
}

function DataCell141() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE2E2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token141 />
    </div>
  );
}

function Token142() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-95</p>
    </div>
  );
}

function DataCell142() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FEF3C7)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token142 />
    </div>
  );
}

function Token143() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-95</p>
    </div>
  );
}

function DataCell143() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E6F6E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token143 />
    </div>
  );
}

function Token144() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-95</p>
    </div>
  );
}

function DataCell144() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E0E9FA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token144 />
    </div>
  );
}

function Token145() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-95</p>
    </div>
  );
}

function DataCell145() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #F3E8FF)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token145 />
    </div>
  );
}

function Token146() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell146() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token146 />
    </div>
  );
}

function Token147() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell147() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token147 />
    </div>
  );
}

function Column30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header30 />
      <DataCell140 />
      <DataCell141 />
      <DataCell142 />
      <DataCell143 />
      <DataCell144 />
      <DataCell145 />
      <DataCell146 />
      <DataCell147 />
    </div>
  );
}

function Header31() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token148() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell148() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token148 />
    </div>
  );
}

function Token149() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-95</p>
    </div>
  );
}

function DataCell149() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE2E2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token149 />
    </div>
  );
}

function Token150() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-95</p>
    </div>
  );
}

function DataCell150() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FEF3C7)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token150 />
    </div>
  );
}

function Token151() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-95</p>
    </div>
  );
}

function DataCell151() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E6F6E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token151 />
    </div>
  );
}

function Token152() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-95</p>
    </div>
  );
}

function DataCell152() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E0E9FA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token152 />
    </div>
  );
}

function Token153() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-95</p>
    </div>
  );
}

function DataCell153() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #F3E8FF)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token153 />
    </div>
  );
}

function Token154() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell154() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token154 />
    </div>
  );
}

function Token155() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell155() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token155 />
    </div>
  );
}

function Column31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header31 />
      <DataCell148 />
      <DataCell149 />
      <DataCell150 />
      <DataCell151 />
      <DataCell152 />
      <DataCell153 />
      <DataCell154 />
      <DataCell155 />
    </div>
  );
}

function DataTable7() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column28 />
        <Column29 />
        <Column30 />
        <Column31 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Badge() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Badge">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Surface colors / Badge
      </p>
      <DataTable7 />
    </div>
  );
}

function SurfaceColors() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start justify-center relative shrink-0" data-name="Surface colors">
      <Surface />
      <Feedback />
      <Action />
      <Button />
      <Danger />
      <Input />
      <Badge />
    </div>
  );
}

function Header32() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token156() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-primary-light</p>
    </div>
  );
}

function DataCell156() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token156 />
    </div>
  );
}

function Token157() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-secondary-light</p>
    </div>
  );
}

function DataCell157() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token157 />
    </div>
  );
}

function Token158() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-tertiary-light</p>
    </div>
  );
}

function DataCell158() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token158 />
    </div>
  );
}

function Token159() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-primary-dark</p>
    </div>
  );
}

function DataCell159() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token159 />
    </div>
  );
}

function Token160() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-secondary-dark</p>
    </div>
  );
}

function DataCell160() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token160 />
    </div>
  );
}

function Token161() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-tertiary-dark</p>
    </div>
  );
}

function DataCell161() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token161 />
    </div>
  );
}

function Column32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header32 />
      <DataCell156 />
      <DataCell157 />
      <DataCell158 />
      <DataCell159 />
      <DataCell160 />
      <DataCell161 />
    </div>
  );
}

function Header33() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token162() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell162() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token162 />
    </div>
  );
}

function Token163() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell163() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token163 />
    </div>
  );
}

function Token164() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell164() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token164 />
    </div>
  );
}

function Token165() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell165() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token165 />
    </div>
  );
}

function Token166() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell166() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token166 />
    </div>
  );
}

function Token167() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell167() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token167 />
    </div>
  );
}

function Column33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header33 />
      <DataCell162 />
      <DataCell163 />
      <DataCell164 />
      <DataCell165 />
      <DataCell166 />
      <DataCell167 />
    </div>
  );
}

function Header34() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token168() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell168() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token168 />
    </div>
  );
}

function Token169() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell169() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token169 />
    </div>
  );
}

function Token170() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell170() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token170 />
    </div>
  );
}

function Token171() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell171() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token171 />
    </div>
  );
}

function Token172() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell172() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token172 />
    </div>
  );
}

function Token173() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell173() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token173 />
    </div>
  );
}

function Column34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header34 />
      <DataCell168 />
      <DataCell169 />
      <DataCell170 />
      <DataCell171 />
      <DataCell172 />
      <DataCell173 />
    </div>
  );
}

function Header35() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token174() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell174() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token174 />
    </div>
  );
}

function Token175() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell175() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token175 />
    </div>
  );
}

function Token176() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell176() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token176 />
    </div>
  );
}

function Token177() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell177() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token177 />
    </div>
  );
}

function Token178() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell178() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token178 />
    </div>
  );
}

function Token179() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell179() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token179 />
    </div>
  );
}

function Column35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header35 />
      <DataCell174 />
      <DataCell175 />
      <DataCell176 />
      <DataCell177 />
      <DataCell178 />
      <DataCell179 />
    </div>
  );
}

function DataTable8() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column32 />
        <Column33 />
        <Column34 />
        <Column35 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Text">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Text colors
      </p>
      <DataTable8 />
    </div>
  );
}

function Header36() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token180() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-feedback-green</p>
    </div>
  );
}

function DataCell180() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token180 />
    </div>
  );
}

function Token181() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-feedback-red</p>
    </div>
  );
}

function DataCell181() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token181 />
    </div>
  );
}

function Token182() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-feedback-amber</p>
    </div>
  );
}

function DataCell182() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token182 />
    </div>
  );
}

function Token183() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-feedback-blue</p>
    </div>
  );
}

function DataCell183() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token183 />
    </div>
  );
}

function Column36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header36 />
      <DataCell180 />
      <DataCell181 />
      <DataCell182 />
      <DataCell183 />
    </div>
  );
}

function Header37() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token184() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-50</p>
    </div>
  );
}

function DataCell184() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #50AE47)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token184 />
    </div>
  );
}

function Token185() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell185() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token185 />
    </div>
  );
}

function Token186() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-50</p>
    </div>
  );
}

function DataCell186() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D97706)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token186 />
    </div>
  );
}

function Token187() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-50</p>
    </div>
  );
}

function DataCell187() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #2C60C9)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token187 />
    </div>
  );
}

function Column37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header37 />
      <DataCell184 />
      <DataCell185 />
      <DataCell186 />
      <DataCell187 />
    </div>
  );
}

function Header38() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token188() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-50</p>
    </div>
  );
}

function DataCell188() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #50AE47)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token188 />
    </div>
  );
}

function Token189() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell189() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token189 />
    </div>
  );
}

function Token190() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-50</p>
    </div>
  );
}

function DataCell190() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D97706)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token190 />
    </div>
  );
}

function Token191() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-50</p>
    </div>
  );
}

function DataCell191() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #2C60C9)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token191 />
    </div>
  );
}

function Column38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header38 />
      <DataCell188 />
      <DataCell189 />
      <DataCell190 />
      <DataCell191 />
    </div>
  );
}

function Header39() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token192() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-50</p>
    </div>
  );
}

function DataCell192() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #50AE47)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token192 />
    </div>
  );
}

function Token193() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell193() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token193 />
    </div>
  );
}

function Token194() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-50</p>
    </div>
  );
}

function DataCell194() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D97706)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token194 />
    </div>
  );
}

function Token195() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-50</p>
    </div>
  );
}

function DataCell195() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #2C60C9)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token195 />
    </div>
  );
}

function Column39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header39 />
      <DataCell192 />
      <DataCell193 />
      <DataCell194 />
      <DataCell195 />
    </div>
  );
}

function DataTable9() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column36 />
        <Column37 />
        <Column38 />
        <Column39 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Feedback1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Feedback">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Text colors / Feedback
      </p>
      <DataTable9 />
    </div>
  );
}

function Header40() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token196() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-action-enabled-light</p>
    </div>
  );
}

function DataCell196() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token196 />
    </div>
  );
}

function Token197() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-action-disabled-light</p>
    </div>
  );
}

function DataCell197() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token197 />
    </div>
  );
}

function Token198() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-action-enabled-dark</p>
    </div>
  );
}

function DataCell198() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token198 />
    </div>
  );
}

function Token199() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-action-disabled-dark</p>
    </div>
  );
}

function DataCell199() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token199 />
    </div>
  );
}

function Column40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header40 />
      <DataCell196 />
      <DataCell197 />
      <DataCell198 />
      <DataCell199 />
    </div>
  );
}

function Header41() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token200() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell200() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token200 />
    </div>
  );
}

function Token201() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell201() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token201 />
    </div>
  );
}

function Token202() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell202() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token202 />
    </div>
  );
}

function Token203() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell203() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token203 />
    </div>
  );
}

function Column41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header41 />
      <DataCell200 />
      <DataCell201 />
      <DataCell202 />
      <DataCell203 />
    </div>
  );
}

function Header42() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token204() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell204() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token204 />
    </div>
  );
}

function Token205() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell205() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token205 />
    </div>
  );
}

function Token206() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell206() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token206 />
    </div>
  );
}

function Token207() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell207() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token207 />
    </div>
  );
}

function Column42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header42 />
      <DataCell204 />
      <DataCell205 />
      <DataCell206 />
      <DataCell207 />
    </div>
  );
}

function Header43() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token208() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell208() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token208 />
    </div>
  );
}

function Token209() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell209() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token209 />
    </div>
  );
}

function Token210() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell210() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token210 />
    </div>
  );
}

function Token211() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell211() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token211 />
    </div>
  );
}

function Column43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header43 />
      <DataCell208 />
      <DataCell209 />
      <DataCell210 />
      <DataCell211 />
    </div>
  );
}

function DataTable10() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column40 />
        <Column41 />
        <Column42 />
        <Column43 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Action1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Action">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Text colors / Action
      </p>
      <DataTable10 />
    </div>
  );
}

function Header44() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token212() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-button-enabled</p>
    </div>
  );
}

function DataCell212() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token212 />
    </div>
  );
}

function Token213() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-button-disabled</p>
    </div>
  );
}

function DataCell213() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token213 />
    </div>
  );
}

function Column44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header44 />
      <DataCell212 />
      <DataCell213 />
    </div>
  );
}

function Header45() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token214() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell214() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token214 />
    </div>
  );
}

function Token215() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell215() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token215 />
    </div>
  );
}

function Column45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header45 />
      <DataCell214 />
      <DataCell215 />
    </div>
  );
}

function Header46() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token216() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell216() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token216 />
    </div>
  );
}

function Token217() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell217() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token217 />
    </div>
  );
}

function Column46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header46 />
      <DataCell216 />
      <DataCell217 />
    </div>
  );
}

function Header47() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token218() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell218() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token218 />
    </div>
  );
}

function Token219() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell219() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token219 />
    </div>
  );
}

function Column47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header47 />
      <DataCell218 />
      <DataCell219 />
    </div>
  );
}

function DataTable11() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column44 />
        <Column45 />
        <Column46 />
        <Column47 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Button">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Text colors / Button
      </p>
      <DataTable11 />
    </div>
  );
}

function Header48() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token220() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-danger-enabled</p>
    </div>
  );
}

function DataCell220() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token220 />
    </div>
  );
}

function Token221() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-danger-disabled</p>
    </div>
  );
}

function DataCell221() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token221 />
    </div>
  );
}

function Column48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header48 />
      <DataCell220 />
      <DataCell221 />
    </div>
  );
}

function Header49() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token222() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-100</p>
    </div>
  );
}

function DataCell222() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token222 />
    </div>
  );
}

function Token223() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-95</p>
    </div>
  );
}

function DataCell223() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE2E2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token223 />
    </div>
  );
}

function Column49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header49 />
      <DataCell222 />
      <DataCell223 />
    </div>
  );
}

function Header50() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token224() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-100</p>
    </div>
  );
}

function DataCell224() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token224 />
    </div>
  );
}

function Token225() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-95</p>
    </div>
  );
}

function DataCell225() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE2E2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token225 />
    </div>
  );
}

function Column50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header50 />
      <DataCell224 />
      <DataCell225 />
    </div>
  );
}

function Header51() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token226() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-100</p>
    </div>
  );
}

function DataCell226() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token226 />
    </div>
  );
}

function Token227() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-95</p>
    </div>
  );
}

function DataCell227() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE2E2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token227 />
    </div>
  );
}

function Column51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header51 />
      <DataCell226 />
      <DataCell227 />
    </div>
  );
}

function DataTable12() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column48 />
        <Column49 />
        <Column50 />
        <Column51 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Danger1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Danger">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Text colors / Danger
      </p>
      <DataTable12 />
    </div>
  );
}

function Header52() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token228() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-ghost-enabled-dark</p>
    </div>
  );
}

function DataCell228() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token228 />
    </div>
  );
}

function Token229() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-ghost-hovered-dark</p>
    </div>
  );
}

function DataCell229() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token229 />
    </div>
  );
}

function Token230() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-ghost-selected-dark</p>
    </div>
  );
}

function DataCell230() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token230 />
    </div>
  );
}

function Token231() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-ghost-disabled-dark</p>
    </div>
  );
}

function DataCell231() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token231 />
    </div>
  );
}

function Token232() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-ghost-enabled-light</p>
    </div>
  );
}

function DataCell232() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token232 />
    </div>
  );
}

function Token233() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-ghost-hovered-light</p>
    </div>
  );
}

function DataCell233() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token233 />
    </div>
  );
}

function Token234() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-ghost-selected-light</p>
    </div>
  );
}

function DataCell234() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token234 />
    </div>
  );
}

function Token235() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-ghost-disabled-light</p>
    </div>
  );
}

function DataCell235() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token235 />
    </div>
  );
}

function Column52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header52 />
      <DataCell228 />
      <DataCell229 />
      <DataCell230 />
      <DataCell231 />
      <DataCell232 />
      <DataCell233 />
      <DataCell234 />
      <DataCell235 />
    </div>
  );
}

function Header53() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token236() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell236() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token236 />
    </div>
  );
}

function Token237() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell237() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token237 />
    </div>
  );
}

function Token238() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell238() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token238 />
    </div>
  );
}

function Token239() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell239() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token239 />
    </div>
  );
}

function Token240() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell240() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token240 />
    </div>
  );
}

function Token241() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell241() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token241 />
    </div>
  );
}

function Token242() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell242() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token242 />
    </div>
  );
}

function Token243() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell243() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token243 />
    </div>
  );
}

function Column53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header53 />
      <DataCell236 />
      <DataCell237 />
      <DataCell238 />
      <DataCell239 />
      <DataCell240 />
      <DataCell241 />
      <DataCell242 />
      <DataCell243 />
    </div>
  );
}

function Header54() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token244() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell244() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token244 />
    </div>
  );
}

function Token245() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell245() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token245 />
    </div>
  );
}

function Token246() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell246() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token246 />
    </div>
  );
}

function Token247() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell247() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token247 />
    </div>
  );
}

function Token248() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell248() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token248 />
    </div>
  );
}

function Token249() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell249() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token249 />
    </div>
  );
}

function Token250() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell250() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token250 />
    </div>
  );
}

function Token251() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell251() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token251 />
    </div>
  );
}

function Column54() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header54 />
      <DataCell244 />
      <DataCell245 />
      <DataCell246 />
      <DataCell247 />
      <DataCell248 />
      <DataCell249 />
      <DataCell250 />
      <DataCell251 />
    </div>
  );
}

function Header55() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token252() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell252() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token252 />
    </div>
  );
}

function Token253() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell253() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token253 />
    </div>
  );
}

function Token254() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell254() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token254 />
    </div>
  );
}

function Token255() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell255() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token255 />
    </div>
  );
}

function Token256() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell256() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token256 />
    </div>
  );
}

function Token257() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell257() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token257 />
    </div>
  );
}

function Token258() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell258() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token258 />
    </div>
  );
}

function Token259() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell259() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token259 />
    </div>
  );
}

function Column55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header55 />
      <DataCell252 />
      <DataCell253 />
      <DataCell254 />
      <DataCell255 />
      <DataCell256 />
      <DataCell257 />
      <DataCell258 />
      <DataCell259 />
    </div>
  );
}

function DataTable13() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column52 />
        <Column53 />
        <Column54 />
        <Column55 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Ghost() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Ghost">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Text colors / Ghost
      </p>
      <DataTable13 />
    </div>
  );
}

function Header56() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token260() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-input-enabled</p>
    </div>
  );
}

function DataCell260() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token260 />
    </div>
  );
}

function Token261() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-input-disabled</p>
    </div>
  );
}

function DataCell261() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token261 />
    </div>
  );
}

function Token262() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-input-placeholder</p>
    </div>
  );
}

function DataCell262() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token262 />
    </div>
  );
}

function Column56() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header56 />
      <DataCell260 />
      <DataCell261 />
      <DataCell262 />
    </div>
  );
}

function Header57() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token263() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell263() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token263 />
    </div>
  );
}

function Token264() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell264() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token264 />
    </div>
  );
}

function Token265() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell265() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token265 />
    </div>
  );
}

function Column57() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header57 />
      <DataCell263 />
      <DataCell264 />
      <DataCell265 />
    </div>
  );
}

function Header58() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token266() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell266() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token266 />
    </div>
  );
}

function Token267() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell267() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token267 />
    </div>
  );
}

function Token268() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell268() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token268 />
    </div>
  );
}

function Column58() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header58 />
      <DataCell266 />
      <DataCell267 />
      <DataCell268 />
    </div>
  );
}

function Header59() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token269() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell269() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token269 />
    </div>
  );
}

function Token270() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell270() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token270 />
    </div>
  );
}

function Token271() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell271() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token271 />
    </div>
  );
}

function Column59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header59 />
      <DataCell269 />
      <DataCell270 />
      <DataCell271 />
    </div>
  );
}

function DataTable14() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column56 />
        <Column57 />
        <Column58 />
        <Column59 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Input1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Input">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Text colors / Input
      </p>
      <DataTable14 />
    </div>
  );
}

function Header60() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token272() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-badge-brand</p>
    </div>
  );
}

function DataCell272() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token272 />
    </div>
  );
}

function Token273() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-badge-red</p>
    </div>
  );
}

function DataCell273() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token273 />
    </div>
  );
}

function Token274() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-badge-amber</p>
    </div>
  );
}

function DataCell274() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token274 />
    </div>
  );
}

function Token275() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-badge-green</p>
    </div>
  );
}

function DataCell275() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token275 />
    </div>
  );
}

function Token276() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-badge-blue</p>
    </div>
  );
}

function DataCell276() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token276 />
    </div>
  );
}

function Token277() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-badge-purple</p>
    </div>
  );
}

function DataCell277() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token277 />
    </div>
  );
}

function Token278() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-badge-neutral</p>
    </div>
  );
}

function DataCell278() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token278 />
    </div>
  );
}

function Token279() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.text-badge-disabled</p>
    </div>
  );
}

function DataCell279() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token279 />
    </div>
  );
}

function Column60() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header60 />
      <DataCell272 />
      <DataCell273 />
      <DataCell274 />
      <DataCell275 />
      <DataCell276 />
      <DataCell277 />
      <DataCell278 />
      <DataCell279 />
    </div>
  );
}

function Header61() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token280() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell280() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token280 />
    </div>
  );
}

function Token281() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-40</p>
    </div>
  );
}

function DataCell281() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #A31F1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token281 />
    </div>
  );
}

function Token282() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-40</p>
    </div>
  );
}

function DataCell282() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B45309)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token282 />
    </div>
  );
}

function Token283() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-40</p>
    </div>
  );
}

function DataCell283() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #33922A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token283 />
    </div>
  );
}

function Token284() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-40</p>
    </div>
  );
}

function DataCell284() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1F4BA3)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token284 />
    </div>
  );
}

function Token285() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-40</p>
    </div>
  );
}

function DataCell285() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #7E22CE)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token285 />
    </div>
  );
}

function Token286() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell286() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token286 />
    </div>
  );
}

function Token287() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell287() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token287 />
    </div>
  );
}

function Column61() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header61 />
      <DataCell280 />
      <DataCell281 />
      <DataCell282 />
      <DataCell283 />
      <DataCell284 />
      <DataCell285 />
      <DataCell286 />
      <DataCell287 />
    </div>
  );
}

function Header62() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token288() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell288() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token288 />
    </div>
  );
}

function Token289() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-40</p>
    </div>
  );
}

function DataCell289() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #A31F1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token289 />
    </div>
  );
}

function Token290() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-40</p>
    </div>
  );
}

function DataCell290() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B45309)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token290 />
    </div>
  );
}

function Token291() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-40</p>
    </div>
  );
}

function DataCell291() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #33922A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token291 />
    </div>
  );
}

function Token292() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-40</p>
    </div>
  );
}

function DataCell292() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1F4BA3)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token292 />
    </div>
  );
}

function Token293() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-40</p>
    </div>
  );
}

function DataCell293() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #7E22CE)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token293 />
    </div>
  );
}

function Token294() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell294() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token294 />
    </div>
  );
}

function Token295() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell295() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token295 />
    </div>
  );
}

function Column62() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header62 />
      <DataCell288 />
      <DataCell289 />
      <DataCell290 />
      <DataCell291 />
      <DataCell292 />
      <DataCell293 />
      <DataCell294 />
      <DataCell295 />
    </div>
  );
}

function Header63() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token296() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell296() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token296 />
    </div>
  );
}

function Token297() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-40</p>
    </div>
  );
}

function DataCell297() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #A31F1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token297 />
    </div>
  );
}

function Token298() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-40</p>
    </div>
  );
}

function DataCell298() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B45309)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token298 />
    </div>
  );
}

function Token299() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-40</p>
    </div>
  );
}

function DataCell299() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #33922A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token299 />
    </div>
  );
}

function Token300() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-40</p>
    </div>
  );
}

function DataCell300() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1F4BA3)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token300 />
    </div>
  );
}

function Token301() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-40</p>
    </div>
  );
}

function DataCell301() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #7E22CE)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token301 />
    </div>
  );
}

function Token302() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell302() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token302 />
    </div>
  );
}

function Token303() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell303() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token303 />
    </div>
  );
}

function Column63() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header63 />
      <DataCell296 />
      <DataCell297 />
      <DataCell298 />
      <DataCell299 />
      <DataCell300 />
      <DataCell301 />
      <DataCell302 />
      <DataCell303 />
    </div>
  );
}

function DataTable15() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column60 />
        <Column61 />
        <Column62 />
        <Column63 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Badge1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Badge">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Text colors / Badge
      </p>
      <DataTable15 />
    </div>
  );
}

function TextColors() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start justify-center relative shrink-0" data-name="Text colors">
      <Text />
      <Feedback1 />
      <Action1 />
      <Button1 />
      <Danger1 />
      <Ghost />
      <Input1 />
      <Badge1 />
    </div>
  );
}

function Header64() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token304() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-primary-light</p>
    </div>
  );
}

function DataCell304() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token304 />
    </div>
  );
}

function Token305() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-secondary-light</p>
    </div>
  );
}

function DataCell305() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token305 />
    </div>
  );
}

function Token306() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-tertiary-light</p>
    </div>
  );
}

function DataCell306() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token306 />
    </div>
  );
}

function Token307() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-primary-dark</p>
    </div>
  );
}

function DataCell307() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token307 />
    </div>
  );
}

function Token308() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-secondary-dark</p>
    </div>
  );
}

function DataCell308() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token308 />
    </div>
  );
}

function Token309() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-tertiary-dark</p>
    </div>
  );
}

function DataCell309() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token309 />
    </div>
  );
}

function Token310() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-brand</p>
    </div>
  );
}

function DataCell310() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token310 />
    </div>
  );
}

function Column64() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header64 />
      <DataCell304 />
      <DataCell305 />
      <DataCell306 />
      <DataCell307 />
      <DataCell308 />
      <DataCell309 />
      <DataCell310 />
    </div>
  );
}

function Header65() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token311() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell311() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token311 />
    </div>
  );
}

function Token312() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell312() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token312 />
    </div>
  );
}

function Token313() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell313() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token313 />
    </div>
  );
}

function Token314() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell314() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token314 />
    </div>
  );
}

function Token315() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell315() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token315 />
    </div>
  );
}

function Token316() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell316() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token316 />
    </div>
  );
}

function Token317() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.group-20</p>
    </div>
  );
}

function DataCell317() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token317 />
    </div>
  );
}

function Column65() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header65 />
      <DataCell311 />
      <DataCell312 />
      <DataCell313 />
      <DataCell314 />
      <DataCell315 />
      <DataCell316 />
      <DataCell317 />
    </div>
  );
}

function Header66() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token318() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell318() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token318 />
    </div>
  );
}

function Token319() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell319() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token319 />
    </div>
  );
}

function Token320() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell320() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token320 />
    </div>
  );
}

function Token321() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell321() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token321 />
    </div>
  );
}

function Token322() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell322() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token322 />
    </div>
  );
}

function Token323() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell323() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token323 />
    </div>
  );
}

function Token324() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.club-60</p>
    </div>
  );
}

function DataCell324() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ED1A57)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token324 />
    </div>
  );
}

function Column66() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header66 />
      <DataCell318 />
      <DataCell319 />
      <DataCell320 />
      <DataCell321 />
      <DataCell322 />
      <DataCell323 />
      <DataCell324 />
    </div>
  );
}

function Header67() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token325() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell325() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token325 />
    </div>
  );
}

function Token326() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell326() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token326 />
    </div>
  );
}

function Token327() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell327() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token327 />
    </div>
  );
}

function Token328() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell328() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token328 />
    </div>
  );
}

function Token329() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell329() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token329 />
    </div>
  );
}

function Token330() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell330() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token330 />
    </div>
  );
}

function Token331() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.esc-20</p>
    </div>
  );
}

function DataCell331() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token331 />
    </div>
  );
}

function Column67() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header67 />
      <DataCell325 />
      <DataCell326 />
      <DataCell327 />
      <DataCell328 />
      <DataCell329 />
      <DataCell330 />
      <DataCell331 />
    </div>
  );
}

function DataTable16() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column64 />
        <Column65 />
        <Column66 />
        <Column67 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Text">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Icon colors
      </p>
      <DataTable16 />
    </div>
  );
}

function Header68() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token332() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-feedback-green</p>
    </div>
  );
}

function DataCell332() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token332 />
    </div>
  );
}

function Token333() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-feedback-red</p>
    </div>
  );
}

function DataCell333() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token333 />
    </div>
  );
}

function Token334() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-feedback-amber</p>
    </div>
  );
}

function DataCell334() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token334 />
    </div>
  );
}

function Token335() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-feedback-blue</p>
    </div>
  );
}

function DataCell335() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token335 />
    </div>
  );
}

function Column68() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header68 />
      <DataCell332 />
      <DataCell333 />
      <DataCell334 />
      <DataCell335 />
    </div>
  );
}

function Header69() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token336() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-50</p>
    </div>
  );
}

function DataCell336() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #50AE47)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token336 />
    </div>
  );
}

function Token337() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell337() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token337 />
    </div>
  );
}

function Token338() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-50</p>
    </div>
  );
}

function DataCell338() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D97706)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token338 />
    </div>
  );
}

function Token339() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-50</p>
    </div>
  );
}

function DataCell339() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #2C60C9)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token339 />
    </div>
  );
}

function Column69() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header69 />
      <DataCell336 />
      <DataCell337 />
      <DataCell338 />
      <DataCell339 />
    </div>
  );
}

function Header70() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token340() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-50</p>
    </div>
  );
}

function DataCell340() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #50AE47)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token340 />
    </div>
  );
}

function Token341() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell341() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token341 />
    </div>
  );
}

function Token342() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-50</p>
    </div>
  );
}

function DataCell342() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D97706)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token342 />
    </div>
  );
}

function Token343() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-50</p>
    </div>
  );
}

function DataCell343() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #2C60C9)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token343 />
    </div>
  );
}

function Column70() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header70 />
      <DataCell340 />
      <DataCell341 />
      <DataCell342 />
      <DataCell343 />
    </div>
  );
}

function Header71() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token344() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-50</p>
    </div>
  );
}

function DataCell344() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #50AE47)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token344 />
    </div>
  );
}

function Token345() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-60</p>
    </div>
  );
}

function DataCell345() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #EA5757)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token345 />
    </div>
  );
}

function Token346() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-50</p>
    </div>
  );
}

function DataCell346() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D97706)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token346 />
    </div>
  );
}

function Token347() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-50</p>
    </div>
  );
}

function DataCell347() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #2C60C9)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token347 />
    </div>
  );
}

function Column71() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header71 />
      <DataCell344 />
      <DataCell345 />
      <DataCell346 />
      <DataCell347 />
    </div>
  );
}

function DataTable17() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column68 />
        <Column69 />
        <Column70 />
        <Column71 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Feedback2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Feedback">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Icon colors / Feedback
      </p>
      <DataTable17 />
    </div>
  );
}

function Header72() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token348() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-action-enabled-light</p>
    </div>
  );
}

function DataCell348() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token348 />
    </div>
  );
}

function Token349() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-action-disabled-light</p>
    </div>
  );
}

function DataCell349() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token349 />
    </div>
  );
}

function Token350() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-action-enabled-dark</p>
    </div>
  );
}

function DataCell350() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token350 />
    </div>
  );
}

function Token351() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-action-disabled-dark</p>
    </div>
  );
}

function DataCell351() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token351 />
    </div>
  );
}

function Column72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header72 />
      <DataCell348 />
      <DataCell349 />
      <DataCell350 />
      <DataCell351 />
    </div>
  );
}

function Header73() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token352() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell352() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token352 />
    </div>
  );
}

function Token353() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell353() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token353 />
    </div>
  );
}

function Token354() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell354() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token354 />
    </div>
  );
}

function Token355() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell355() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token355 />
    </div>
  );
}

function Column73() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header73 />
      <DataCell352 />
      <DataCell353 />
      <DataCell354 />
      <DataCell355 />
    </div>
  );
}

function Header74() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token356() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell356() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token356 />
    </div>
  );
}

function Token357() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell357() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token357 />
    </div>
  );
}

function Token358() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell358() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token358 />
    </div>
  );
}

function Token359() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell359() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token359 />
    </div>
  );
}

function Column74() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header74 />
      <DataCell356 />
      <DataCell357 />
      <DataCell358 />
      <DataCell359 />
    </div>
  );
}

function Header75() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token360() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell360() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token360 />
    </div>
  );
}

function Token361() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell361() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token361 />
    </div>
  );
}

function Token362() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell362() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token362 />
    </div>
  );
}

function Token363() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-40</p>
    </div>
  );
}

function DataCell363() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #505052)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token363 />
    </div>
  );
}

function Column75() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header75 />
      <DataCell360 />
      <DataCell361 />
      <DataCell362 />
      <DataCell363 />
    </div>
  );
}

function DataTable18() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column72 />
        <Column73 />
        <Column74 />
        <Column75 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Action2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Action">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Icon colors / Action
      </p>
      <DataTable18 />
    </div>
  );
}

function Header76() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token364() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-button-enabled</p>
    </div>
  );
}

function DataCell364() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token364 />
    </div>
  );
}

function Token365() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-button-disabled</p>
    </div>
  );
}

function DataCell365() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token365 />
    </div>
  );
}

function Column76() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header76 />
      <DataCell364 />
      <DataCell365 />
    </div>
  );
}

function Header77() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token366() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell366() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token366 />
    </div>
  );
}

function Token367() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell367() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token367 />
    </div>
  );
}

function Column77() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header77 />
      <DataCell366 />
      <DataCell367 />
    </div>
  );
}

function Header78() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token368() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell368() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token368 />
    </div>
  );
}

function Token369() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell369() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token369 />
    </div>
  );
}

function Column78() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header78 />
      <DataCell368 />
      <DataCell369 />
    </div>
  );
}

function Header79() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token370() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell370() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token370 />
    </div>
  );
}

function Token371() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell371() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token371 />
    </div>
  );
}

function Column79() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header79 />
      <DataCell370 />
      <DataCell371 />
    </div>
  );
}

function DataTable19() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column76 />
        <Column77 />
        <Column78 />
        <Column79 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Button">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Icon colors / Button
      </p>
      <DataTable19 />
    </div>
  );
}

function Header80() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token372() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-danger-enabled</p>
    </div>
  );
}

function DataCell372() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token372 />
    </div>
  );
}

function Token373() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-danger-disabled</p>
    </div>
  );
}

function DataCell373() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token373 />
    </div>
  );
}

function Column80() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header80 />
      <DataCell372 />
      <DataCell373 />
    </div>
  );
}

function Header81() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token374() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-100</p>
    </div>
  );
}

function DataCell374() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token374 />
    </div>
  );
}

function Token375() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-95</p>
    </div>
  );
}

function DataCell375() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE2E2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token375 />
    </div>
  );
}

function Column81() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header81 />
      <DataCell374 />
      <DataCell375 />
    </div>
  );
}

function Header82() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token376() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-100</p>
    </div>
  );
}

function DataCell376() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token376 />
    </div>
  );
}

function Token377() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-95</p>
    </div>
  );
}

function DataCell377() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE2E2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token377 />
    </div>
  );
}

function Column82() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header82 />
      <DataCell376 />
      <DataCell377 />
    </div>
  );
}

function Header83() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token378() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-100</p>
    </div>
  );
}

function DataCell378() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token378 />
    </div>
  );
}

function Token379() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-95</p>
    </div>
  );
}

function DataCell379() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE2E2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token379 />
    </div>
  );
}

function Column83() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header83 />
      <DataCell378 />
      <DataCell379 />
    </div>
  );
}

function DataTable20() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column80 />
        <Column81 />
        <Column82 />
        <Column83 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Danger2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Danger">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Icon colors / Danger
      </p>
      <DataTable20 />
    </div>
  );
}

function Header84() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token380() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-ghost-enabled-dark</p>
    </div>
  );
}

function DataCell380() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token380 />
    </div>
  );
}

function Token381() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-ghost-hovered-dark</p>
    </div>
  );
}

function DataCell381() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token381 />
    </div>
  );
}

function Token382() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-ghost-selected-dark</p>
    </div>
  );
}

function DataCell382() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token382 />
    </div>
  );
}

function Token383() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-ghost-disabled-dark</p>
    </div>
  );
}

function DataCell383() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token383 />
    </div>
  );
}

function Token384() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-ghost-enabled-light</p>
    </div>
  );
}

function DataCell384() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token384 />
    </div>
  );
}

function Token385() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-ghost-hovered-light</p>
    </div>
  );
}

function DataCell385() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token385 />
    </div>
  );
}

function Token386() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-ghost-selected-light</p>
    </div>
  );
}

function DataCell386() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token386 />
    </div>
  );
}

function Token387() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-ghost-disabled-light</p>
    </div>
  );
}

function DataCell387() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token387 />
    </div>
  );
}

function Column84() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header84 />
      <DataCell380 />
      <DataCell381 />
      <DataCell382 />
      <DataCell383 />
      <DataCell384 />
      <DataCell385 />
      <DataCell386 />
      <DataCell387 />
    </div>
  );
}

function Header85() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token388() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell388() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token388 />
    </div>
  );
}

function Token389() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell389() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token389 />
    </div>
  );
}

function Token390() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell390() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token390 />
    </div>
  );
}

function Token391() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell391() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token391 />
    </div>
  );
}

function Token392() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell392() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token392 />
    </div>
  );
}

function Token393() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell393() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token393 />
    </div>
  );
}

function Token394() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell394() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token394 />
    </div>
  );
}

function Token395() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell395() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token395 />
    </div>
  );
}

function Column85() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header85 />
      <DataCell388 />
      <DataCell389 />
      <DataCell390 />
      <DataCell391 />
      <DataCell392 />
      <DataCell393 />
      <DataCell394 />
      <DataCell395 />
    </div>
  );
}

function Header86() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token396() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell396() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token396 />
    </div>
  );
}

function Token397() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell397() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token397 />
    </div>
  );
}

function Token398() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell398() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token398 />
    </div>
  );
}

function Token399() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell399() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token399 />
    </div>
  );
}

function Token400() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell400() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token400 />
    </div>
  );
}

function Token401() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell401() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token401 />
    </div>
  );
}

function Token402() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell402() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token402 />
    </div>
  );
}

function Token403() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell403() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token403 />
    </div>
  );
}

function Column86() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header86 />
      <DataCell396 />
      <DataCell397 />
      <DataCell398 />
      <DataCell399 />
      <DataCell400 />
      <DataCell401 />
      <DataCell402 />
      <DataCell403 />
    </div>
  );
}

function Header87() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token404() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell404() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token404 />
    </div>
  );
}

function Token405() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell405() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token405 />
    </div>
  );
}

function Token406() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell406() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token406 />
    </div>
  );
}

function Token407() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell407() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token407 />
    </div>
  );
}

function Token408() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell408() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token408 />
    </div>
  );
}

function Token409() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-95</p>
    </div>
  );
}

function DataCell409() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ECEBF0)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token409 />
    </div>
  );
}

function Token410() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell410() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token410 />
    </div>
  );
}

function Token411() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell411() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token411 />
    </div>
  );
}

function Column87() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header87 />
      <DataCell404 />
      <DataCell405 />
      <DataCell406 />
      <DataCell407 />
      <DataCell408 />
      <DataCell409 />
      <DataCell410 />
      <DataCell411 />
    </div>
  );
}

function DataTable21() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column84 />
        <Column85 />
        <Column86 />
        <Column87 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Ghost1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Ghost">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Icon colors / Ghost
      </p>
      <DataTable21 />
    </div>
  );
}

function Header88() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token412() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-input-enabled</p>
    </div>
  );
}

function DataCell412() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token412 />
    </div>
  );
}

function Token413() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-input-disabled</p>
    </div>
  );
}

function DataCell413() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token413 />
    </div>
  );
}

function Column88() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header88 />
      <DataCell412 />
      <DataCell413 />
    </div>
  );
}

function Header89() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token414() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell414() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token414 />
    </div>
  );
}

function Token415() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell415() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token415 />
    </div>
  );
}

function Column89() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header89 />
      <DataCell414 />
      <DataCell415 />
    </div>
  );
}

function Header90() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token416() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell416() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token416 />
    </div>
  );
}

function Token417() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell417() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token417 />
    </div>
  );
}

function Column90() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header90 />
      <DataCell416 />
      <DataCell417 />
    </div>
  );
}

function Header91() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token418() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell418() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token418 />
    </div>
  );
}

function Token419() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell419() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token419 />
    </div>
  );
}

function Column91() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header91 />
      <DataCell418 />
      <DataCell419 />
    </div>
  );
}

function DataTable22() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column88 />
        <Column89 />
        <Column90 />
        <Column91 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Input2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Input">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Icon colors / Input
      </p>
      <DataTable22 />
    </div>
  );
}

function Header92() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token420() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-badge-brand</p>
    </div>
  );
}

function DataCell420() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token420 />
    </div>
  );
}

function Token421() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-badge-red</p>
    </div>
  );
}

function DataCell421() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token421 />
    </div>
  );
}

function Token422() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-badge-amber</p>
    </div>
  );
}

function DataCell422() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token422 />
    </div>
  );
}

function Token423() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-badge-green</p>
    </div>
  );
}

function DataCell423() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token423 />
    </div>
  );
}

function Token424() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-badge-blue</p>
    </div>
  );
}

function DataCell424() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token424 />
    </div>
  );
}

function Token425() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-badge-purple</p>
    </div>
  );
}

function DataCell425() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token425 />
    </div>
  );
}

function Token426() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-badge-neutral</p>
    </div>
  );
}

function DataCell426() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token426 />
    </div>
  );
}

function Token427() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.icon-badge-disabled</p>
    </div>
  );
}

function DataCell427() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token427 />
    </div>
  );
}

function Column92() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header92 />
      <DataCell420 />
      <DataCell421 />
      <DataCell422 />
      <DataCell423 />
      <DataCell424 />
      <DataCell425 />
      <DataCell426 />
      <DataCell427 />
    </div>
  );
}

function Header93() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token428() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell428() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token428 />
    </div>
  );
}

function Token429() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-40</p>
    </div>
  );
}

function DataCell429() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #A31F1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token429 />
    </div>
  );
}

function Token430() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-40</p>
    </div>
  );
}

function DataCell430() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B45309)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token430 />
    </div>
  );
}

function Token431() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-40</p>
    </div>
  );
}

function DataCell431() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #33922A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token431 />
    </div>
  );
}

function Token432() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-40</p>
    </div>
  );
}

function DataCell432() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1F4BA3)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token432 />
    </div>
  );
}

function Token433() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-40</p>
    </div>
  );
}

function DataCell433() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #7E22CE)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token433 />
    </div>
  );
}

function Token434() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell434() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token434 />
    </div>
  );
}

function Token435() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell435() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token435 />
    </div>
  );
}

function Column93() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header93 />
      <DataCell428 />
      <DataCell429 />
      <DataCell430 />
      <DataCell431 />
      <DataCell432 />
      <DataCell433 />
      <DataCell434 />
      <DataCell435 />
    </div>
  );
}

function Header94() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token436() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell436() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token436 />
    </div>
  );
}

function Token437() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-40</p>
    </div>
  );
}

function DataCell437() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #A31F1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token437 />
    </div>
  );
}

function Token438() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-40</p>
    </div>
  );
}

function DataCell438() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B45309)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token438 />
    </div>
  );
}

function Token439() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-40</p>
    </div>
  );
}

function DataCell439() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #33922A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token439 />
    </div>
  );
}

function Token440() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-40</p>
    </div>
  );
}

function DataCell440() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1F4BA3)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token440 />
    </div>
  );
}

function Token441() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-40</p>
    </div>
  );
}

function DataCell441() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #7E22CE)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token441 />
    </div>
  );
}

function Token442() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell442() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token442 />
    </div>
  );
}

function Token443() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell443() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token443 />
    </div>
  );
}

function Column94() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header94 />
      <DataCell436 />
      <DataCell437 />
      <DataCell438 />
      <DataCell439 />
      <DataCell440 />
      <DataCell441 />
      <DataCell442 />
      <DataCell443 />
    </div>
  );
}

function Header95() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token444() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-100</p>
    </div>
  );
}

function DataCell444() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, white)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token444 />
    </div>
  );
}

function Token445() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-40</p>
    </div>
  );
}

function DataCell445() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #A31F1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token445 />
    </div>
  );
}

function Token446() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-40</p>
    </div>
  );
}

function DataCell446() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B45309)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token446 />
    </div>
  );
}

function Token447() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-40</p>
    </div>
  );
}

function DataCell447() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #33922A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token447 />
    </div>
  );
}

function Token448() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-40</p>
    </div>
  );
}

function DataCell448() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1F4BA3)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token448 />
    </div>
  );
}

function Token449() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-40</p>
    </div>
  );
}

function DataCell449() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #7E22CE)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token449 />
    </div>
  );
}

function Token450() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-20</p>
    </div>
  );
}

function DataCell450() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token450 />
    </div>
  );
}

function Token451() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell451() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token451 />
    </div>
  );
}

function Column95() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header95 />
      <DataCell444 />
      <DataCell445 />
      <DataCell446 />
      <DataCell447 />
      <DataCell448 />
      <DataCell449 />
      <DataCell450 />
      <DataCell451 />
    </div>
  );
}

function DataTable23() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column92 />
        <Column93 />
        <Column94 />
        <Column95 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Badge2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Badge">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Icon colors / Badge
      </p>
      <DataTable23 />
    </div>
  );
}

function IconColors() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start justify-center relative shrink-0" data-name="Icon colors">
      <Text1 />
      <Feedback2 />
      <Action2 />
      <Button2 />
      <Danger2 />
      <Ghost1 />
      <Input2 />
      <Badge2 />
    </div>
  );
}

function Header96() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token452() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-primary</p>
    </div>
  );
}

function DataCell452() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token452 />
    </div>
  );
}

function Token453() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-secondary</p>
    </div>
  );
}

function DataCell453() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token453 />
    </div>
  );
}

function Token454() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-tertiary</p>
    </div>
  );
}

function DataCell454() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token454 />
    </div>
  );
}

function Token455() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-brand</p>
    </div>
  );
}

function DataCell455() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token455 />
    </div>
  );
}

function Column96() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header96 />
      <DataCell452 />
      <DataCell453 />
      <DataCell454 />
      <DataCell455 />
    </div>
  );
}

function Header97() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token456() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell456() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token456 />
    </div>
  );
}

function Token457() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell457() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token457 />
    </div>
  );
}

function Token458() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell458() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token458 />
    </div>
  );
}

function Token459() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.group-20</p>
    </div>
  );
}

function DataCell459() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token459 />
    </div>
  );
}

function Column97() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header97 />
      <DataCell456 />
      <DataCell457 />
      <DataCell458 />
      <DataCell459 />
    </div>
  );
}

function Header98() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token460() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell460() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token460 />
    </div>
  );
}

function Token461() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell461() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token461 />
    </div>
  );
}

function Token462() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell462() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token462 />
    </div>
  );
}

function Token463() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.club-60</p>
    </div>
  );
}

function DataCell463() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #ED1A57)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token463 />
    </div>
  );
}

function Column98() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header98 />
      <DataCell460 />
      <DataCell461 />
      <DataCell462 />
      <DataCell463 />
    </div>
  );
}

function Header99() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token464() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell464() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token464 />
    </div>
  );
}

function Token465() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell465() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token465 />
    </div>
  );
}

function Token466() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell466() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token466 />
    </div>
  );
}

function Token467() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.esc-20</p>
    </div>
  );
}

function DataCell467() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #1E1E1F)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token467 />
    </div>
  );
}

function Column99() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header99 />
      <DataCell464 />
      <DataCell465 />
      <DataCell466 />
      <DataCell467 />
    </div>
  );
}

function DataTable24() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column96 />
        <Column97 />
        <Column98 />
        <Column99 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Border() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Border">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Border colors
      </p>
      <DataTable24 />
    </div>
  );
}

function Header100() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token468() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-action-enabled</p>
    </div>
  );
}

function DataCell468() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token468 />
    </div>
  );
}

function Token469() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-action-hovered</p>
    </div>
  );
}

function DataCell469() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token469 />
    </div>
  );
}

function Token470() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-action-selected</p>
    </div>
  );
}

function DataCell470() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token470 />
    </div>
  );
}

function Token471() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-action-disabled</p>
    </div>
  );
}

function DataCell471() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token471 />
    </div>
  );
}

function Column100() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header100 />
      <DataCell468 />
      <DataCell469 />
      <DataCell470 />
      <DataCell471 />
    </div>
  );
}

function Header101() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token472() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell472() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token472 />
    </div>
  );
}

function Token473() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-50</p>
    </div>
  );
}

function DataCell473() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #6C6B6E)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token473 />
    </div>
  );
}

function Token474() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-50</p>
    </div>
  );
}

function DataCell474() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #6C6B6E)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token474 />
    </div>
  );
}

function Token475() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell475() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token475 />
    </div>
  );
}

function Column101() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header101 />
      <DataCell472 />
      <DataCell473 />
      <DataCell474 />
      <DataCell475 />
    </div>
  );
}

function Header102() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token476() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell476() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token476 />
    </div>
  );
}

function Token477() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-50</p>
    </div>
  );
}

function DataCell477() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #6C6B6E)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token477 />
    </div>
  );
}

function Token478() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-50</p>
    </div>
  );
}

function DataCell478() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #6C6B6E)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token478 />
    </div>
  );
}

function Token479() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell479() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token479 />
    </div>
  );
}

function Column102() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header102 />
      <DataCell476 />
      <DataCell477 />
      <DataCell478 />
      <DataCell479 />
    </div>
  );
}

function Header103() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token480() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-60</p>
    </div>
  );
}

function DataCell480() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #929194)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token480 />
    </div>
  );
}

function Token481() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-50</p>
    </div>
  );
}

function DataCell481() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #6C6B6E)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token481 />
    </div>
  );
}

function Token482() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-50</p>
    </div>
  );
}

function DataCell482() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #6C6B6E)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token482 />
    </div>
  );
}

function Token483() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell483() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token483 />
    </div>
  );
}

function Column103() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header103 />
      <DataCell480 />
      <DataCell481 />
      <DataCell482 />
      <DataCell483 />
    </div>
  );
}

function DataTable25() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column100 />
        <Column101 />
        <Column102 />
        <Column103 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Action3() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Action">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Border colors / Action
      </p>
      <DataTable25 />
    </div>
  );
}

function Header104() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token484() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-input-enabled</p>
    </div>
  );
}

function DataCell484() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token484 />
    </div>
  );
}

function Token485() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-input-hovered</p>
    </div>
  );
}

function DataCell485() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token485 />
    </div>
  );
}

function Token486() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-input-selected</p>
    </div>
  );
}

function DataCell486() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token486 />
    </div>
  );
}

function Token487() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-input-error</p>
    </div>
  );
}

function DataCell487() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token487 />
    </div>
  );
}

function Token488() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-input-disabled</p>
    </div>
  );
}

function DataCell488() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token488 />
    </div>
  );
}

function Column104() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header104 />
      <DataCell484 />
      <DataCell485 />
      <DataCell486 />
      <DataCell487 />
      <DataCell488 />
    </div>
  );
}

function Header105() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token489() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell489() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token489 />
    </div>
  );
}

function Token490() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell490() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token490 />
    </div>
  );
}

function Token491() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell491() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token491 />
    </div>
  );
}

function Token492() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-50</p>
    </div>
  );
}

function DataCell492() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #CF3030)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token492 />
    </div>
  );
}

function Token493() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell493() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token493 />
    </div>
  );
}

function Column105() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header105 />
      <DataCell489 />
      <DataCell490 />
      <DataCell491 />
      <DataCell492 />
      <DataCell493 />
    </div>
  );
}

function Header106() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token494() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell494() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token494 />
    </div>
  );
}

function Token495() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell495() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token495 />
    </div>
  );
}

function Token496() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell496() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token496 />
    </div>
  );
}

function Token497() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-50</p>
    </div>
  );
}

function DataCell497() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #CF3030)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token497 />
    </div>
  );
}

function Token498() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell498() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token498 />
    </div>
  );
}

function Column106() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header106 />
      <DataCell494 />
      <DataCell495 />
      <DataCell496 />
      <DataCell497 />
      <DataCell498 />
    </div>
  );
}

function Header107() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token499() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell499() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token499 />
    </div>
  );
}

function Token500() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell500() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token500 />
    </div>
  );
}

function Token501() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-70</p>
    </div>
  );
}

function DataCell501() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #B0AFB2)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token501 />
    </div>
  );
}

function Token502() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-50</p>
    </div>
  );
}

function DataCell502() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #CF3030)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token502 />
    </div>
  );
}

function Token503() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-90</p>
    </div>
  );
}

function DataCell503() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E2E1E5)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token503 />
    </div>
  );
}

function Column107() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header107 />
      <DataCell499 />
      <DataCell500 />
      <DataCell501 />
      <DataCell502 />
      <DataCell503 />
    </div>
  );
}

function DataTable26() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column104 />
        <Column105 />
        <Column106 />
        <Column107 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Input3() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Input">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Border colors / Input
      </p>
      <DataTable26 />
    </div>
  );
}

function Header108() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token504() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-badge-brand</p>
    </div>
  );
}

function DataCell504() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token504 />
    </div>
  );
}

function Token505() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-badge-red</p>
    </div>
  );
}

function DataCell505() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token505 />
    </div>
  );
}

function Token506() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-badge-amber</p>
    </div>
  );
}

function DataCell506() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token506 />
    </div>
  );
}

function Token507() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-badge-green</p>
    </div>
  );
}

function DataCell507() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token507 />
    </div>
  );
}

function Token508() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-badge-blue</p>
    </div>
  );
}

function DataCell508() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token508 />
    </div>
  );
}

function Token509() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-badge-purple</p>
    </div>
  );
}

function DataCell509() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token509 />
    </div>
  );
}

function Token510() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-badge-neutral</p>
    </div>
  );
}

function DataCell510() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token510 />
    </div>
  );
}

function Token511() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.border-badge-disabled</p>
    </div>
  );
}

function DataCell511() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center px-[20px] relative shrink-0 w-[440px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token511 />
    </div>
  );
}

function Column108() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header108 />
      <DataCell504 />
      <DataCell505 />
      <DataCell506 />
      <DataCell507 />
      <DataCell508 />
      <DataCell509 />
      <DataCell510 />
      <DataCell511 />
    </div>
  );
}

function Header109() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token512() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell512() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token512 />
    </div>
  );
}

function Token513() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-90</p>
    </div>
  );
}

function DataCell513() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FCCACA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token513 />
    </div>
  );
}

function Token514() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-90</p>
    </div>
  );
}

function DataCell514() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE68A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token514 />
    </div>
  );
}

function Token515() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-90</p>
    </div>
  );
}

function DataCell515() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D1EECE)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token515 />
    </div>
  );
}

function Token516() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-90</p>
    </div>
  );
}

function DataCell516() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C6D6F6)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token516 />
    </div>
  );
}

function Token517() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-90</p>
    </div>
  );
}

function DataCell517() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E9D5FF)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token517 />
    </div>
  );
}

function Token518() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell518() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token518 />
    </div>
  );
}

function Token519() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell519() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token519 />
    </div>
  );
}

function Column109() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header109 />
      <DataCell512 />
      <DataCell513 />
      <DataCell514 />
      <DataCell515 />
      <DataCell516 />
      <DataCell517 />
      <DataCell518 />
      <DataCell519 />
    </div>
  );
}

function Header110() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token520() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell520() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token520 />
    </div>
  );
}

function Token521() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-90</p>
    </div>
  );
}

function DataCell521() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FCCACA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token521 />
    </div>
  );
}

function Token522() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-90</p>
    </div>
  );
}

function DataCell522() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE68A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token522 />
    </div>
  );
}

function Token523() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-90</p>
    </div>
  );
}

function DataCell523() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D1EECE)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token523 />
    </div>
  );
}

function Token524() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-90</p>
    </div>
  );
}

function DataCell524() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C6D6F6)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token524 />
    </div>
  );
}

function Token525() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-90</p>
    </div>
  );
}

function DataCell525() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E9D5FF)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token525 />
    </div>
  );
}

function Token526() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell526() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token526 />
    </div>
  );
}

function Token527() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell527() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token527 />
    </div>
  );
}

function Column110() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header110 />
      <DataCell520 />
      <DataCell521 />
      <DataCell522 />
      <DataCell523 />
      <DataCell524 />
      <DataCell525 />
      <DataCell526 />
      <DataCell527 />
    </div>
  );
}

function Header111() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token528() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-30</p>
    </div>
  );
}

function DataCell528() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #373738)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token528 />
    </div>
  );
}

function Token529() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.red-90</p>
    </div>
  );
}

function DataCell529() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FCCACA)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token529 />
    </div>
  );
}

function Token530() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.amber-90</p>
    </div>
  );
}

function DataCell530() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #FDE68A)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token530 />
    </div>
  );
}

function Token531() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.green-90</p>
    </div>
  );
}

function DataCell531() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #D1EECE)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token531 />
    </div>
  );
}

function Token532() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.blue-90</p>
    </div>
  );
}

function DataCell532() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C6D6F6)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token532 />
    </div>
  );
}

function Token533() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.purple-90</p>
    </div>
  );
}

function DataCell533() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #E9D5FF)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token533 />
    </div>
  );
}

function Token534() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell534() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token534 />
    </div>
  );
}

function Token535() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.neutral-80</p>
    </div>
  );
}

function DataCell535() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center px-[20px] relative shrink-0 w-[340px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
          <circle cx="20" cy="20" fill="var(--fill-0, #C9C8CC)" id="Ellipse" r="19.5" stroke="var(--stroke-0, #E2E1E5)" />
        </svg>
      </div>
      <Token535 />
    </div>
  );
}

function Column111() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header111 />
      <DataCell528 />
      <DataCell529 />
      <DataCell530 />
      <DataCell531 />
      <DataCell532 />
      <DataCell533 />
      <DataCell534 />
      <DataCell535 />
    </div>
  );
}

function DataTable27() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column108 />
        <Column109 />
        <Column110 />
        <Column111 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Badge3() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Badge">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Border colors / Badge
      </p>
      <DataTable27 />
    </div>
  );
}

function BorderColors() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start justify-center relative shrink-0" data-name="Border colors">
      <Border />
      <Action3 />
      <Input3 />
      <Badge3 />
    </div>
  );
}

function Header112() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Token
      </p>
    </div>
  );
}

function Token536() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-primary-dark</p>
    </div>
  );
}

function DataCell536() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token536 />
    </div>
  );
}

function Token537() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-secondary-dark</p>
    </div>
  );
}

function DataCell537() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token537 />
    </div>
  );
}

function Token538() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-primary-light</p>
    </div>
  );
}

function DataCell538() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token538 />
    </div>
  );
}

function Token539() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-secondary-light</p>
    </div>
  );
}

function DataCell539() {
  return (
    <div className="bg-white content-stretch flex h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-solid inset-0 pointer-events-none" />
      <Token539 />
    </div>
  );
}

function Column112() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header112 />
      <DataCell536 />
      <DataCell537 />
      <DataCell538 />
      <DataCell539 />
    </div>
  );
}

function Header113() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid border-t inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Group
      </p>
    </div>
  );
}

function Token540() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-70-dark</p>
    </div>
  );
}

function DataCell540() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse3} width="40" />
      </div>
      <Token540 />
    </div>
  );
}

function Token541() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-50-dark</p>
    </div>
  );
}

function DataCell541() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse4} width="40" />
      </div>
      <Token541 />
    </div>
  );
}

function Token542() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-70-light</p>
    </div>
  );
}

function DataCell542() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse5} width="40" />
      </div>
      <Token542 />
    </div>
  );
}

function Token543() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-30-light</p>
    </div>
  );
}

function DataCell543() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse6} width="40" />
      </div>
      <Token543 />
    </div>
  );
}

function Column113() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header113 />
      <DataCell540 />
      <DataCell541 />
      <DataCell542 />
      <DataCell543 />
    </div>
  );
}

function Header114() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Club
      </p>
    </div>
  );
}

function Token544() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-70-dark</p>
    </div>
  );
}

function DataCell544() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse3} width="40" />
      </div>
      <Token544 />
    </div>
  );
}

function Token545() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-50-dark</p>
    </div>
  );
}

function DataCell545() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse4} width="40" />
      </div>
      <Token545 />
    </div>
  );
}

function Token546() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-70-light</p>
    </div>
  );
}

function DataCell546() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse5} width="40" />
      </div>
      <Token546 />
    </div>
  );
}

function Token547() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-30-light</p>
    </div>
  );
}

function DataCell547() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse6} width="40" />
      </div>
      <Token547 />
    </div>
  );
}

function Column114() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header114 />
      <DataCell544 />
      <DataCell545 />
      <DataCell546 />
      <DataCell547 />
    </div>
  );
}

function Header115() {
  return (
    <div className="bg-white content-stretch flex h-[56px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
      <p className="font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#505052] text-[16px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        Escritório
      </p>
    </div>
  );
}

function Token548() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-70-dark</p>
    </div>
  );
}

function DataCell548() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse3} width="40" />
      </div>
      <Token548 />
    </div>
  );
}

function Token549() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-50-dark</p>
    </div>
  );
}

function DataCell549() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse4} width="40" />
      </div>
      <Token549 />
    </div>
  );
}

function Token550() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-70-light</p>
    </div>
  );
}

function DataCell550() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse5} width="40" />
      </div>
      <Token550 />
    </div>
  );
}

function Token551() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Token">
      <p className="font-['DM_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1e1e1f] text-[16px]">$color.alfa-30-light</p>
    </div>
  );
}

function DataCell551() {
  return (
    <div className="bg-white content-stretch flex gap-[20px] h-[80px] items-center pl-[20px] pr-[64px] relative shrink-0 w-[400px]" data-name="Data cell">
      <div aria-hidden="true" className="absolute border-[#e2e1e5] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 size-[40px]" data-name="Ellipse">
        <img alt="" className="absolute block max-w-none size-full" height="40" src={imgEllipse6} width="40" />
      </div>
      <Token551 />
    </div>
  );
}

function Column115() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Column">
      <Header115 />
      <DataCell548 />
      <DataCell549 />
      <DataCell550 />
      <DataCell551 />
    </div>
  );
}

function DataTable28() {
  return (
    <div className="relative shrink-0" data-name="Data table">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit]">
        <Column112 />
        <Column113 />
        <Column114 />
        <Column115 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e1e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function AlfaColors() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Alfa colors">
      <p className="font-['Syne:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#1e1e1f] text-[24px] text-center" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        Alfa colors
      </p>
      <DataTable28 />
    </div>
  );
}

export default function ThemeColors() {
  return (
    <div className="bg-[#ecebf0] content-stretch flex gap-[160px] items-start p-[160px] relative size-full" data-name="Theme colors">
      <BackgroundColors />
      <SurfaceColors />
      <TextColors />
      <IconColors />
      <BorderColors />
      <AlfaColors />
    </div>
  );
}
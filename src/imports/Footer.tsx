import svgPaths from "./svg-gghreiwikk";

function YberaPass() {
  return (
    <div className="h-[14px] relative shrink-0 w-[120px]" data-name="ybera pass">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 14">
        <g id="ybera pass">
          <g id="Logo Ybera Club">
            <path d={svgPaths.p1b760af0} fill="var(--fill-0, #1E1E1F)" />
            <path clipRule="evenodd" d={svgPaths.p28ef2780} fill="var(--fill-0, #1E1E1F)" fillRule="evenodd" />
            <path d={svgPaths.p12195100} fill="var(--fill-0, #1E1E1F)" />
            <path d={svgPaths.p108ad500} fill="var(--fill-0, #1E1E1F)" />
            <path d={svgPaths.p16eb570} fill="var(--fill-0, #1E1E1F)" />
          </g>
          <g id="Pass">
            <path d={svgPaths.p918f400} fill="var(--fill-0, #ED1A57)" id="Vector" />
            <path d={svgPaths.p2be83800} fill="var(--fill-0, #ED1A57)" id="Vector_2" />
            <path d={svgPaths.p22681200} fill="var(--fill-0, #ED1A57)" id="Vector_3" />
            <path d={svgPaths.p1bfdfa00} fill="var(--fill-0, #ED1A57)" id="Vector_4" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return <div className="bg-[#c9c8cc] h-[16px] shrink-0 w-px" data-name="Container" />;
}

function Paragraph() {
  return (
    <div className="h-[18px] relative shrink-0 w-[260px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[18px] left-0 text-[#b0afb2] text-[12px] top-0" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
          © 2026 Club Pass. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[20px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <YberaPass />
        <Container2 />
        <Paragraph />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="flex-[1_0_0] h-[15px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[15px] left-0 text-[#b0afb2] text-[10px] top-[-0.5px]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
          Versão:
        </p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[15px] relative shrink-0 w-[27.953px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Nunito_Sans:SemiBold',sans-serif] font-semibold leading-[15px] left-0 text-[#1e1e1f] text-[10px] top-[-0.5px]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
          v2.1.0
        </p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="bg-[#ecebf0] h-[19px] relative rounded-[9999px] shrink-0 w-[82.719px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center px-[8px] relative size-full">
        <Text />
        <Text1 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[19px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center relative">
        <Container4 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[58px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[24px] pr-[24.008px] relative size-full">
          <Container1 />
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function Text2() {
  return <div className="bg-[#50ae47] opacity-51 rounded-[9999px] shrink-0 size-[6px]" data-name="Text" />;
}

function Text3() {
  return (
    <div className="flex-[1_0_0] h-[15px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Nunito_Sans:Regular',sans-serif] font-normal leading-[15px] left-0 text-[#b0afb2] text-[10px] top-[-0.5px]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
          Todos os sistemas operacionais
        </p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[15px] relative shrink-0 w-[160.359px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-center relative size-full">
        <Text2 />
        <Text3 />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#c9c8cc] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pt-px px-[24px] relative size-full">
          <Container6 />
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pt-px relative size-full" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[#c9c8cc] border-solid border-t inset-0 pointer-events-none" />
      <Container />
      <Container5 />
    </div>
  );
}
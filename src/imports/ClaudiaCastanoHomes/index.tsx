import svgPaths from "./svg-e9alea8r11";
import Vector from "@/imports/Vector/index";
import imgHeroRightPortrait from "./2faf526c1ed489f23760fb82e339932c0e36eca2.png";
import imgRectangle13 from "./de76defce65c6032331885f8890662b03d158690.png";
import imgVideoPreviewCard from "./101eec2bc95666ef0641a6bf3d20ab23aa383384.png";

function HousePlus() {
  return (
    <div className="h-[40px] relative shrink-0 w-[48px]" data-name="house-plus">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 40">
        <g id="house-plus">
          <path d={svgPaths.p19b47780} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function LogoIconWrap() {
  return (
    <div className="relative shrink-0 h-[48px] w-[87px]" data-name="logo-icon-wrap">
      <Vector />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full" data-name="Frame">
      <div className="h-0 relative shrink-0 w-[40px] md:w-[60px]" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 1">
            <line id="Line" stroke="var(--stroke-0, #B58E4F)" x2="60" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['DM_Sans:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#00204a] text-[13px] md:text-[16px] tracking-[6px] uppercase whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        Homes
      </p>
      <div className="h-0 relative shrink-0 w-[40px] md:w-[60px]" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 1">
            <line id="Line" stroke="var(--stroke-0, #B58E4F)" x2="60" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function BrandNames() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center relative shrink-0 w-full" data-name="brand-names">
      <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold leading-[1.1] relative shrink-0 text-[#00204a] text-[48px] md:text-[74px] text-center tracking-[4px] uppercase w-full">
        <span className="leading-[normal]">{`Claudia `}</span>
        <span className="leading-[normal] text-[#b48452]">Castaño</span>
      </p>
      <Frame />
    </div>
  );
}

function BrandGroup() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-name="brand-group">
      <LogoIconWrap />
      <BrandNames />
    </div>
  );
}

function CircleX() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="circle-x">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_220)" id="circle-x">
          <path d={svgPaths.p30a06080} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_1_220">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['DM_Sans:Bold',sans-serif] font-bold gap-[2px] items-start leading-[normal] relative shrink-0 uppercase whitespace-nowrap" data-name="Frame">
      <p className="relative shrink-0 text-[#b58e4f] text-[11px] tracking-[1px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Escríbeme
      </p>
      <p className="relative shrink-0 text-[13px] text-white" style={{ fontVariationSettings: '"opsz" 14' }}>
        Por Whatsapp
      </p>
    </div>
  );
}

function WhatsappCta() {
  return (
    <div className="bg-[#00204a] content-stretch flex gap-[12px] items-center px-[20px] py-[12px] relative rounded-[12px] shrink-0" data-name="whatsapp-cta">
      <div aria-hidden className="absolute border border-[#b58e4f] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <CircleX />
      <Frame1 />
    </div>
  );
}

function Calendar() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="calendar">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="calendar">
          <path d={svgPaths.p376ce800} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['DM_Sans:Bold',sans-serif] font-bold gap-[2px] items-start leading-[normal] relative shrink-0 uppercase whitespace-nowrap" data-name="Frame">
      <p className="relative shrink-0 text-[#00204a] text-[11px] tracking-[1px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Agenda una
      </p>
      <p className="relative shrink-0 text-[13px] text-white" style={{ fontVariationSettings: '"opsz" 14' }}>
        Llamada
      </p>
    </div>
  );
}

function ScheduleCta() {
  return (
    <div className="bg-[#b58e4f] content-stretch flex gap-[12px] items-center px-[20px] py-[12px] relative rounded-[12px] shrink-0" data-name="schedule-cta">
      <Calendar />
      <Frame2 />
    </div>
  );
}

function CtaButtonsRow() {
  return (
    <div className="content-stretch flex flex-wrap gap-[12px] md:gap-[16px] items-center justify-center relative shrink-0 w-full" data-name="cta-buttons-row">
      <WhatsappCta />
      <ScheduleCta />
    </div>
  );
}

function HeroLeftContent() {
  return (
    <div className="relative shrink-0 w-full md:w-[600px] md:h-full" data-name="hero-left-content">
      <div className="flex flex-col items-center justify-center h-full">
        <div className="content-stretch flex flex-col gap-[20px] md:gap-[24px] items-center justify-center py-10 md:pb-[60px] relative w-full">
          <BrandGroup />
          <p className="[word-break:break-word] font-['Parisienne:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#00204a] text-[32px] md:text-[40px] text-center w-full">Tu aliada en Florida</p>
          <p className="[word-break:break-word] font-['DM_Sans:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#1e293b] text-[16px] md:text-[18px] text-center w-full max-w-[394px] px-4 md:px-0" style={{ fontVariationSettings: '"opsz" 14' }}>
            <span className="leading-[1.6]">{`Especialista en `}</span>
            <span className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[1.6] text-[#b58e4f]" style={{ fontVariationSettings: '"opsz" 14' }}>
              nuevas construcciones
            </span>
            <span className="leading-[1.6]">{`, primeros compradores e `}</span>
            <span className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[1.6] text-[#b58e4f]" style={{ fontVariationSettings: '"opsz" 14' }}>
              inversionistas
            </span>
            <span className="leading-[1.6]">.</span>
          </p>
          <CtaButtonsRow />
        </div>
      </div>
    </div>
  );
}

function HeroRightPortrait() {
  return (
    <div className="h-[320px] md:h-[680px] relative shrink-0 w-full md:w-[736px]" data-name="hero-right-portrait">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute inset-0 w-full h-full object-cover object-top" src={imgHeroRightPortrait} />
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="h-auto md:h-[680px] relative shrink-0 w-full overflow-hidden" data-name="hero-section">
      <div className="flex flex-col-reverse md:flex-row md:items-end w-full h-full">
        <div className="content-stretch flex flex-col md:flex-row md:items-end md:justify-between pt-0 md:pt-[40px] pl-4 md:pl-[80px] pr-0 relative w-full">
          <HeroLeftContent />
          <HeroRightPortrait />
          <div className="hidden md:block absolute bg-gradient-to-l from-[rgba(245,240,230,0)] h-full left-[796px] to-[#f5f0e6] to-[87.085%] top-0 w-[253px]" />
        </div>
      </div>
    </div>
  );
}

function CircleX1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="circle-x">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_223)" id="circle-x">
          <path d={svgPaths.p30a06080} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_1_223">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SocialWhatsApp() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[80px] md:w-[140px]" data-name="social-WhatsApp">
      <CircleX1 />
      <p className="[word-break:break-word] font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[10px] md:text-[12px] text-center text-white tracking-[1px] uppercase w-[min-content]" style={{ fontVariationSettings: '"opsz" 14' }}>
        WhatsApp
      </p>
    </div>
  );
}

function Mail() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mail">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="mail">
          <path d={svgPaths.p32e4b800} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function SocialEmail() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[80px] md:w-[140px]" data-name="social-Email">
      <Mail />
      <p className="[word-break:break-word] font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[10px] md:text-[12px] text-center text-white tracking-[1px] uppercase w-[min-content]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Email
      </p>
    </div>
  );
}

function Instagram() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="instagram">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_208)" id="instagram">
          <path d={svgPaths.p39e97e00} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_1_208">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SocialInstagram() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[80px] md:w-[140px]" data-name="social-Instagram">
      <Instagram />
      <p className="[word-break:break-word] font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[10px] md:text-[12px] text-center text-white tracking-[1px] uppercase w-[min-content]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Instagram
      </p>
    </div>
  );
}

function Youtube() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="youtube">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="youtube">
          <path d={svgPaths.p2a83ba00} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function SocialYouTube() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[80px] md:w-[140px]" data-name="social-YouTube">
      <Youtube />
      <p className="[word-break:break-word] font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[10px] md:text-[12px] text-center text-white tracking-[1px] uppercase w-[min-content]" style={{ fontVariationSettings: '"opsz" 14' }}>
        YouTube
      </p>
    </div>
  );
}

function Facebook() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="facebook">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="facebook">
          <path d={svgPaths.p3e6b5500} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function SocialFacebook() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[80px] md:w-[140px]" data-name="social-Facebook">
      <Facebook />
      <p className="[word-break:break-word] font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[10px] md:text-[12px] text-center text-white tracking-[1px] uppercase w-[min-content]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Facebook
      </p>
    </div>
  );
}

function CircleX2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="circle-x">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_223)" id="circle-x">
          <path d={svgPaths.p30a06080} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_1_223">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function SocialVerPropiedades() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[80px] md:w-[140px]" data-name="social-Ver Propiedades">
      <CircleX2 />
      <p className="[word-break:break-word] font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[10px] md:text-[12px] text-center text-white tracking-[1px] uppercase w-[min-content]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Ver Propiedades
      </p>
    </div>
  );
}

function CalendarCheck() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="calendar-check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="calendar-check">
          <path d={svgPaths.p1c404440} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function SocialAgendaUnaAsesoria() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[80px] md:w-[140px]" data-name="social-Agenda una Asesoría">
      <CalendarCheck />
      <p className="[word-break:break-word] font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[10px] md:text-[12px] text-center text-white tracking-[1px] uppercase w-[min-content]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Agenda una Asesoría
      </p>
    </div>
  );
}

function SocialNavigationBar() {
  return (
    <div className="bg-[#00204a] relative shrink-0 w-full" data-name="social-navigation-bar">
      <div className="flex flex-row items-center w-full overflow-x-auto">
        <div className="content-stretch flex flex-wrap md:flex-nowrap items-center justify-center md:justify-between px-4 md:px-[80px] py-[16px] relative w-full gap-y-[16px] md:gap-y-0">
          <SocialWhatsApp />
          <SocialEmail />
          <SocialInstagram />
          <SocialYouTube />
          <SocialFacebook />
          <SocialVerPropiedades />
          <SocialAgendaUnaAsesoria />
        </div>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="home">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="home">
          <path d={svgPaths.p2b741c00} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconCircle() {
  return (
    <div className="bg-[#00204a] content-stretch flex flex-col items-center justify-center relative rounded-[28px] shrink-0 size-[56px]" data-name="icon-circle">
      <Home />
    </div>
  );
}

function ServiceCard() {
  return (
    <div className="bg-white drop-shadow-[0px_8px_12px_rgba(0,0,0,0.05)] relative rounded-[16px]" data-name="service-card">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center p-[32px] relative size-full">
          <IconCircle />
          <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[#00204a] text-[18px] text-center tracking-[1px] uppercase w-[min-content]">Primeros Compradores</p>
          <p className="[word-break:break-word] font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#576575] text-[14px] text-center w-[min-content]" style={{ fontVariationSettings: '"opsz" 14' }}>
            Te guiamos en cada paso hacia tu nuevo hogar. Programas de ayuda disponibles.
          </p>
        </div>
      </div>
    </div>
  );
}

function CircleX3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="circle-x">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="circle-x">
          <path d={svgPaths.p1a5d0500} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconCircle1() {
  return (
    <div className="bg-[#00204a] content-stretch flex flex-col items-center justify-center relative rounded-[28px] shrink-0 size-[56px]" data-name="icon-circle">
      <CircleX3 />
    </div>
  );
}

function ServiceCard1() {
  return (
    <div className="bg-white drop-shadow-[0px_8px_12px_rgba(0,0,0,0.05)] relative rounded-[16px]" data-name="service-card">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center p-[32px] relative size-full">
          <IconCircle1 />
          <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[#00204a] text-[18px] text-center tracking-[1px] uppercase w-[min-content]">Nuevas Construcciones</p>
          <p className="[word-break:break-word] font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#576575] text-[14px] text-center w-[min-content]" style={{ fontVariationSettings: '"opsz" 14' }}>
            Acceso a las mejores comunidades y precios exclusivos con constructores.
          </p>
        </div>
      </div>
    </div>
  );
}

function ChartLine() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="chart-line">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="chart-line">
          <path d={svgPaths.p24e5f700} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconCircle2() {
  return (
    <div className="bg-[#00204a] content-stretch flex flex-col items-center justify-center relative rounded-[28px] shrink-0 size-[56px]" data-name="icon-circle">
      <ChartLine />
    </div>
  );
}

function ServiceCard2() {
  return (
    <div className="bg-white drop-shadow-[0px_8px_12px_rgba(0,0,0,0.05)] relative rounded-[16px]" data-name="service-card">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center p-[32px] relative size-full">
          <IconCircle2 />
          <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[#00204a] text-[18px] text-center tracking-[1px] uppercase w-[min-content]">Inversión Inmobiliaria</p>
          <p className="[word-break:break-word] font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#576575] text-[14px] text-center w-[min-content]" style={{ fontVariationSettings: '"opsz" 14' }}>
            Estrategias inteligentes para hacer crecer y proteger tu patrimonio en Florida.
          </p>
        </div>
      </div>
    </div>
  );
}

function Globe() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="globe">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="globe">
          <path d={svgPaths.p163a41e0} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconCircle3() {
  return (
    <div className="bg-[#00204a] content-stretch flex flex-col items-center justify-center relative rounded-[28px] shrink-0 size-[56px]" data-name="icon-circle">
      <Globe />
    </div>
  );
}

function ServiceCard3() {
  return (
    <div className="bg-white drop-shadow-[0px_8px_12px_rgba(0,0,0,0.05)] relative rounded-[16px]" data-name="service-card">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center p-[32px] relative size-full">
          <IconCircle3 />
          <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[#00204a] text-[18px] text-center tracking-[1px] uppercase w-[min-content]">Compra desde cualquier país</p>
          <p className="[word-break:break-word] font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#576575] text-[14px] text-center w-[min-content]" style={{ fontVariationSettings: '"opsz" 14' }}>
            Te asesoramos 100% en español e inglés, estés donde estés.
          </p>
        </div>
      </div>
    </div>
  );
}

function ServicesCardsRow() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px] w-full" data-name="services-cards-row">
      <ServiceCard />
      <ServiceCard1 />
      <ServiceCard2 />
      <ServiceCard3 />
    </div>
  );
}

function ServicesSection() {
  return (
    <div className="relative shrink-0 w-full" data-name="services-section">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[48px] items-center px-4 md:px-[60px] lg:px-[100px] py-[60px] md:py-[80px] relative size-full">
          <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#b58e4f] text-[24px] md:text-[32px] tracking-[3px] uppercase text-center">¿Cómo puedo ayudarte?</p>
          <ServicesCardsRow />
        </div>
      </div>
    </div>
  );
}

function Check() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d={svgPaths.p2a580400} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function CheckmarkIcon() {
  return (
    <div className="bg-[rgba(255,255,255,0.07)] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-name="checkmark-icon">
      <Check />
    </div>
  );
}

function Frame3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-name="Frame">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[15px] text-white tracking-[0.5px] uppercase w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Más de 12 años de experiencia
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#576575] text-[14px] w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        En bienes raíces ayudando a familias e inversionistas.
      </p>
    </div>
  );
}

function CredentialRow() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="credential-row">
      <CheckmarkIcon />
      <Frame3 />
    </div>
  );
}

function Check1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d={svgPaths.p2a580400} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function CheckmarkIcon1() {
  return (
    <div className="bg-[rgba(255,255,255,0.07)] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-name="checkmark-icon">
      <Check1 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-name="Frame">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[15px] text-white tracking-[0.5px] uppercase w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        REALTOR® Licenciada en Florida
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#576575] text-[14px] w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Miembro de NAR y MLS.
      </p>
    </div>
  );
}

function CredentialRow1() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="credential-row">
      <CheckmarkIcon1 />
      <Frame4 />
    </div>
  );
}

function Check2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d={svgPaths.p2a580400} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function CheckmarkIcon2() {
  return (
    <div className="bg-[rgba(255,255,255,0.07)] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-name="checkmark-icon">
      <Check2 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-name="Frame">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[15px] text-white tracking-[0.5px] uppercase w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Atención en español e inglés
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#576575] text-[14px] w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Comunicación clara y personalizada.
      </p>
    </div>
  );
}

function CredentialRow2() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="credential-row">
      <CheckmarkIcon2 />
      <Frame5 />
    </div>
  );
}

function Check3() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d={svgPaths.p2a580400} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function CheckmarkIcon3() {
  return (
    <div className="bg-[rgba(255,255,255,0.07)] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-name="checkmark-icon">
      <Check3 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-name="Frame">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[15px] text-white tracking-[0.5px] uppercase w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Inversionista junto a mi esposo constructor
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#576575] text-[14px] w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Compramos lotes, construimos casas y entendemos el mercado desde otra perspectiva.
      </p>
    </div>
  );
}

function CredentialRow3() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="credential-row">
      <CheckmarkIcon3 />
      <Frame6 />
    </div>
  );
}

function Check4() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="check">
          <path d={svgPaths.p2a580400} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function CheckmarkIcon4() {
  return (
    <div className="bg-[rgba(255,255,255,0.07)] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-name="checkmark-icon">
      <Check4 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-name="Frame">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[15px] text-white tracking-[0.5px] uppercase w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Te acompaño de principio a fin
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#576575] text-[14px] w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Desde la búsqueda hasta el cierre y más allá.
      </p>
    </div>
  );
}

function CredentialRow4() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="credential-row">
      <CheckmarkIcon4 />
      <Frame7 />
    </div>
  );
}

function CredentialsList() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="credentials-list">
      <CredentialRow />
      <CredentialRow1 />
      <CredentialRow2 />
      <CredentialRow3 />
      <CredentialRow4 />
    </div>
  );
}

function CredentialsColumn() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative flex-1 min-w-0 px-6 py-10 md:px-[60px] md:py-[60px]" data-name="credentials-column">
      <p className="[word-break:break-word] font-['Cormorant_Garamond:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#b58e4f] text-[22px] md:text-[28px] tracking-[2px] uppercase">¿Por qué trabajar conmigo?</p>
      <CredentialsList />
      <p className="[word-break:break-word] font-['Parisienne:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#b58e4f] text-[26px] md:text-[32px] text-right w-full">Honestidad, compromiso y resultados.</p>
    </div>
  );
}

function WhyMeSection() {
  return (
    <div className="bg-[#00204a] content-stretch flex flex-col md:flex-row md:items-center relative shrink-0 w-full" data-name="why-me-section">
      <div className="h-[280px] md:h-[602px] relative w-full md:w-[45%] md:min-w-[300px] shrink-0">
        <img alt="" className="absolute block inset-0 max-w-none size-full object-cover" src={imgRectangle13} />
      </div>
      <CredentialsColumn />
    </div>
  );
}

function PlayCircle() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="play-circle">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_191)" id="play-circle">
          <path d={svgPaths.p289e15f0} id="Vector" stroke="var(--stroke-0, #00204A)" strokeLinecap="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_1_191">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function PlayButton() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(255,255,255,0.8)] content-stretch flex flex-col items-center justify-center left-1/2 rounded-[32px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.25)] size-[64px] top-1/2" data-name="play-button">
      <PlayCircle />
    </div>
  );
}

function ConocemeButton() {
  return (
    <div className="bg-[#00204a] content-stretch flex items-center justify-center px-[24px] py-[12px] relative rounded-[100px] shrink-0" data-name="conoceme-button">
      <p className="[word-break:break-word] font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[14px] text-white tracking-[1px] uppercase whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        Conóceme un poco más
      </p>
    </div>
  );
}

function VideoPreviewCard() {
  return (
    <div className="content-stretch flex h-[260px] md:h-[360px] items-end justify-center p-[24px] relative rounded-[20px] shrink-0 w-full md:w-[560px]" data-name="video-preview-card">
      <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[20px]">
        <img alt="" className="absolute max-w-none object-cover rounded-[20px] size-full" src={imgVideoPreviewCard} />
        <div className="absolute bg-[rgba(0,0,0,0.3)] inset-0 rounded-[20px]" />
      </div>
      <PlayButton />
      <ConocemeButton />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start leading-[normal] relative shrink-0 w-full" data-name="Frame">
      <p className="font-['Cormorant_Garamond:Bold',sans-serif] font-bold relative shrink-0 text-[#00204a] text-[26px] md:text-[32px] uppercase w-full">Hola, soy Claudia Castaño</p>
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium relative shrink-0 text-[#b58e4f] text-[16px] md:text-[18px] w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Realtor® e Inversionista en Bienes Raíces
      </p>
    </div>
  );
}

function BioCopy() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full md:w-[560px]" data-name="bio-copy">
      <Frame8 />
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.7] relative shrink-0 text-[#1e293b] text-[16px] w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Mi misión es ayudarte a comprar, invertir y construir en Florida con estrategia, para que tomes decisiones seguras y construyas el futuro que siempre has soñado.
      </p>
      <p className="font-['Parisienne:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#b58e4f] text-[32px] md:text-[40px] w-full">Estoy aquí para servirte.</p>
    </div>
  );
}

function BioSection() {
  return (
    <div className="relative shrink-0 w-full" data-name="bio-section">
      <div className="flex flex-col md:flex-row items-center justify-center w-full">
        <div className="content-stretch flex flex-col md:flex-row gap-10 md:gap-[80px] items-center px-4 py-12 md:p-[80px] lg: relative w-full max-w-[1280px]">
          <VideoPreviewCard />
          <BioCopy />
        </div>
      </div>
    </div>
  );
}

function Locations() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-wrap gap-x-[16px] gap-y-[8px] items-center justify-center leading-[normal] relative shrink-0 w-full" data-name="locations">
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[13px] text-white tracking-[1.5px] uppercase" style={{ fontVariationSettings: '"opsz" 14' }}>
        Naples
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[#b58e4f] text-[14px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        •
      </p>
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[13px] text-white tracking-[1.5px] uppercase" style={{ fontVariationSettings: '"opsz" 14' }}>
        Fort Myers
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[#b58e4f] text-[14px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        •
      </p>
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[13px] text-white tracking-[1.5px] uppercase" style={{ fontVariationSettings: '"opsz" 14' }}>
        Miami
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[#b58e4f] text-[14px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        •
      </p>
      <p className="font-['DM_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[13px] text-white tracking-[1.5px] uppercase" style={{ fontVariationSettings: '"opsz" 14' }}>
        Orlando
      </p>
    </div>
  );
}

function HousePlus1() {
  return (
    <div className="h-[28px] relative shrink-0 w-[32px]" data-name="house-plus">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 28">
        <g id="house-plus">
          <path d={svgPaths.p32670817} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-px items-start leading-[normal] relative shrink-0 uppercase whitespace-nowrap" data-name="Frame">
      <p className="font-['Cormorant_Garamond:Bold',sans-serif] font-bold relative shrink-0 text-[18px] text-white tracking-[1px]">Claudia Castaño</p>
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium relative shrink-0 text-[#b58e4f] text-[11px] tracking-[3px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Homes
      </p>
    </div>
  );
}

function FooterBrand() {
  return (
    <div className="content-stretch flex gap-[12px] h-[37px] items-center relative shrink-0" data-name="footer-brand">
      <div className="relative shrink-0 h-[32px] w-[57px]">
        <Vector />
      </div>
      <Frame9 />
    </div>
  );
}

function Phone() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="phone">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_1_229)" id="phone">
          <path d={svgPaths.p88faa00} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_1_229">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Frame">
      <Phone />
      <p className="[word-break:break-word] font-['DM_Sans:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        +1 239 290 4862
      </p>
    </div>
  );
}

function Mail1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="mail">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="mail">
          <path d={svgPaths.p29e77b00} id="Vector" stroke="var(--stroke-0, #B58E4F)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Frame">
      <Mail1 />
      <p className="[word-break:break-word] font-['DM_Sans:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] md:text-[14px] text-white" style={{ fontVariationSettings: '"opsz" 14' }}>
        ClaudiaCastanoRealEstate@gmail.com
      </p>
    </div>
  );
}

function FooterContact() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0" data-name="footer-contact">
      <Frame10 />
      <Frame11 />
    </div>
  );
}

function FooterBroker() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-center md:items-end leading-[normal] relative shrink-0" data-name="footer-broker">
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[#576575] text-[9px] tracking-[1px] uppercase" style={{ fontVariationSettings: '"opsz" 14' }}>
        Brokerage
      </p>
      <p className="font-['Cormorant_Garamond:Bold',sans-serif] font-bold relative shrink-0 text-[16px] text-white">{`Key & Lead Realty`}</p>
    </div>
  );
}

function FooterInfoRow() {
  return (
    <div className="content-stretch flex flex-col md:flex-row items-center gap-8 md:gap-0 md:justify-between relative shrink-0 w-full" data-name="footer-info-row">
      <FooterBrand />
      <FooterContact />
      <FooterBroker />
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-[#00204a] relative shrink-0 w-full" data-name="footer">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[40px] items-center pb-[40px] pt-[60px] px-4 md:px-[80px] relative size-full">
          <p className="[word-break:break-word] font-['Parisienne:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#b58e4f] text-[30px] md:text-[36px] text-center w-full">Sirviendo toda Florida</p>
          <Locations />
          <FooterInfoRow />
          <p className="[word-break:break-word] font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#576575] text-[11px] text-center w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
            La información proporcionada es solo para fines informativos y no constituye asesoramiento legal, fiscal o financiero. Consulta con profesionales antes de invertir.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ClaudiaCastanoHomes() {
  return (
    <div className="bg-[#f5f0e6] content-stretch flex flex-col items-start relative w-full" data-name="claudia-castano-homes">
      <HeroSection />
      <SocialNavigationBar />
      <ServicesSection />
      <WhyMeSection />
      <BioSection />
      <Footer />
    </div>
  );
}

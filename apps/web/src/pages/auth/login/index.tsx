import ElectricLogo from "@/components/ui/ElectricLogo";

export const LoginPage = () => {
  return (
    <div style={{ width: "100%", height: "480px", position: "relative" }}>
      <ElectricLogo
        src="/favicon.svg"
        color="#3b82f6"
        glowColor="#ffde42"
        scale={0.6}
        strands={4}
        bend={0.6}
        crackle={1.5}
        arcs={1}
        speed={2.5}
        interactive
        intensity={1}
        glow={1.15}
        thickness={1.5}
        flicker={0.6}
        fill={0.4}
        cursorIntensity={0.15}
        cursorRadius={40}
      />
      {/* import Lanyard from './Lanyard';

<div style={{ width: '100%', height: '600px' }}>
  <Lanyard frontImage="/card-front.png" backImage="/card-back.png" strapImage="/band.png"
  imageFit="cover"
  cardColor="#ffde42"
  orientation="portrait"
  finish="matte"
  cornerRadius={0.3}
  size={0.6}
  anchor="right"
  strapLength={0.5}
  strapColor="#111111"
  strapWidth={0.65}
  metal="silver"
  gravity={1.8}
  damping={0.5}
  elasticity={0.5}
  breeze={0.5}
  interactive
  intro
/>
</div> */}
    </div>
  );
};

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
    </div>
  );
};

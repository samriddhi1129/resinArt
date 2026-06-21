import logo from "@/assets/logo.png";

export function Logo({ size = 44, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative shrink-0">
        <div className="absolute inset-0 rounded-full blur-xl opacity-60 bg-gradient-honey" />
        <img
          src={logo}
          alt="ResinBee logo"
          width={size}
          height={size}
          className="relative drop-shadow-[0_4px_10px_rgba(184,115,31,0.35)]"
          style={{ width: size, height: size, objectFit: "contain" }}
        />
      </div>
      {withText && (
        <div className="leading-tight">
          <div className="font-display text-xl font-bold text-gradient-honey">ResinBee</div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Handcrafted</div>
        </div>
      )}
    </div>
  );
}

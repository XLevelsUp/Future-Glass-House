// Small pill label shown above each section heading.
export default function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${
        dark ? "bg-white/10 text-ice" : "bg-ice/60 text-ocean"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
      {children}
    </p>
  );
}

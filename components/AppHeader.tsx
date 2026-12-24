import Image from "next/image";

export function AppHeader({ onReset }: { onReset: () => void }) {
  return (
    <header className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-3 py-1.5">
      <Image src="/lagoleta.webp" alt="La Goleta" width={1164} height={874} priority className="h-14 w-auto md:h-16 short:h-11" />
      <button
        type="button"
        onClick={onReset}
        className="h-12 short:h-11 rounded-xl border-2 border-red-700 px-4 font-bold text-red-700 active:bg-red-100"
      >
        REINICIAR
      </button>
    </header>
  );
}

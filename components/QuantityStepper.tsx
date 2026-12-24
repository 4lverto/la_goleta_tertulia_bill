interface QuantityStepperProps {
  /** Nombre del producto, para lectores de pantalla. */
  label: string;
  quantity: number;
  onChange: (delta: 1 | -1) => void;
}

const BUTTON = "flex size-12 shrink-0 items-center justify-center rounded-xl md:size-14";

export function QuantityStepper({ label, quantity, onChange }: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => onChange(-1)}
        disabled={quantity === 0}
        aria-label={`Quitar ${label}`}
        className={`${BUTTON} bg-slate-200 text-slate-900 active:bg-slate-300 disabled:opacity-35`}
      >
        <Icon path="M5 12h14" />
      </button>
      <output
        aria-label={`Cantidad de ${label}`}
        className="min-w-9 text-center text-2xl font-extrabold tabular-nums md:min-w-12 md:text-3xl"
      >
        {quantity}
      </output>
      <button
        type="button"
        onClick={() => onChange(1)}
        aria-label={`Añadir ${label}`}
        className={`${BUTTON} bg-brand text-white active:bg-brand-dark`}
      >
        <Icon path="M5 12h14M12 5v14" />
      </button>
    </div>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d={path} />
    </svg>
  );
}

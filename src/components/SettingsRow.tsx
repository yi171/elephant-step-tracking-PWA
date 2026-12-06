"use client";

/** Rounded card holding a group of rows, with dividers between them. */
export function SettingsGroup({
  title,
  note,
  children,
}: {
  title?: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-label={title} className="mb-5">
      {title && <h2 className="mb-1.5 px-1 text-xs font-bold uppercase tracking-wide text-muted">{title}</h2>}
      <div className="overflow-hidden rounded-xl border border-line bg-bg [&>*+*]:border-t [&>*+*]:border-line">
        {children}
      </div>
      {note && <p className="mt-1.5 px-1 text-[13px] leading-snug text-muted">{note}</p>}
    </section>
  );
}

const ROW = "flex min-h-12 w-full items-center gap-3 px-3.5 py-2 text-left text-[15px]";

function Text({ label, value }: { label: string; value?: string }) {
  return (
    <span className="flex min-w-0 flex-1 items-center justify-between gap-3">
      <span>{label}</span>
      {value && <span className="text-right text-sm text-muted">{value}</span>}
    </span>
  );
}

type ValueProps = {
  variant?: "value";
  label: string;
  value?: string;
  onPress: () => void;
};

type ToggleProps = {
  variant: "toggle";
  label: string;
  value?: string;
  checked: boolean;
  onToggle: (next: boolean) => void;
  /** If set, tapping the label/value opens something (e.g. a threshold sheet). */
  onPress?: () => void;
};

/**
 * Settings row. Value variant: label, value and chevron, whole row tappable.
 * Toggle variant: label, value and a `role="switch"`.
 */
export function SettingsRow(props: ValueProps | ToggleProps) {
  if (props.variant !== "toggle") {
    return (
      <button type="button" onClick={props.onPress} className={ROW}>
        <Text label={props.label} value={props.value} />
        <span aria-hidden className="text-lg text-line-strong">›</span>
      </button>
    );
  }
  const { label, value, checked, onToggle, onPress } = props;
  return (
    <div className="flex min-h-12 items-center">
      {onPress ? (
        <button type="button" onClick={onPress} className={`${ROW} flex-1`}>
          <Text label={label} value={value} />
        </button>
      ) : (
        <div className={`${ROW} flex-1`}>
          <Text label={label} value={value} />
        </div>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onToggle(!checked)}
        className="flex min-h-12 min-w-14 flex-none items-center justify-center pr-3"
      >
        <span
          aria-hidden
          className={`relative block h-[26px] w-[44px] rounded-full transition-colors ${
            checked ? "bg-active" : "bg-line"
          }`}
        >
          <span
            className={`absolute top-[3px] size-5 rounded-full bg-bg shadow transition-[left] ${
              checked ? "left-[21px]" : "left-[3px]"
            }`}
          />
        </span>
      </button>
    </div>
  );
}

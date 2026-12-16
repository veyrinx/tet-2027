"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

type ConfirmSubmitProps = {
  action: (formData: FormData) => void | Promise<void>;
  fields?: Record<string, string>;
  confirmMessage?: string;
  children: ReactNode;
  className?: string;
  pendingLabel?: string;
  title?: string;
  "aria-label"?: string;
};

function PendingButton({
  children,
  className,
  pendingLabel,
  title,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  pendingLabel?: string;
  title?: string;
  ariaLabel?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      title={title}
      aria-label={ariaLabel}
      className={`${className ?? ""} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {pending ? (pendingLabel ?? "Đang xử lý...") : children}
    </button>
  );
}

export function ConfirmSubmit({
  action,
  fields = {},
  confirmMessage,
  children,
  className,
  pendingLabel,
  title,
  "aria-label": ariaLabel,
}: ConfirmSubmitProps) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (
          confirmMessage &&
          !window.confirm(confirmMessage)
        ) {
          event.preventDefault();
        }
      }}
    >
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <PendingButton
        className={className}
        pendingLabel={pendingLabel}
        title={title}
        ariaLabel={ariaLabel}
      >
        {children}
      </PendingButton>
    </form>
  );
}

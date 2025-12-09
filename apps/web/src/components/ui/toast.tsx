import { Toaster as Sonner, toast } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-[var(--color-surface)] group-[.toaster]:text-[var(--color-text-primary)] group-[.toaster]:border-[var(--color-border)] group-[.toaster]:shadow-lg group-[.toaster]:font-mono",
          description: "group-[.toast]:text-[var(--color-text-muted)]",
          actionButton:
            "group-[.toast]:bg-[var(--color-amber)] group-[.toast]:text-[var(--color-background)]",
          cancelButton:
            "group-[.toast]:bg-[var(--color-surface-elevated)] group-[.toast]:text-[var(--color-text-secondary)]",
          success:
            "group-[.toaster]:border-l-2 group-[.toaster]:border-l-[var(--color-green)]",
          error:
            "group-[.toaster]:border-l-2 group-[.toaster]:border-l-[var(--color-red)]",
          warning:
            "group-[.toaster]:border-l-2 group-[.toaster]:border-l-[var(--color-amber)]",
          info:
            "group-[.toaster]:border-l-2 group-[.toaster]:border-l-[var(--color-cyan)]",
        },
      }}
      {...props}
    />
  )
}

export { Toaster, toast }


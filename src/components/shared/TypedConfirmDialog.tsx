import { useState, useEffect, useRef, useId, type ReactNode } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { TYPED_CONFIRM, phraseMatches, type TypedConfirmKey } from '@/config/typedConfirm'
import { CheckCircle2, AlertCircle } from 'lucide-react'

export interface TypedConfirmDialogProps {
  actionKey: TypedConfirmKey
  title: string
  summary: ReactNode
  consequences: string[]
  confirmLabel: string
  onConfirm: () => void | Promise<void>
  isPending?: boolean
  tone?: 'default' | 'danger'
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function TypedConfirmDialog({
  actionKey,
  title,
  summary,
  consequences,
  confirmLabel,
  onConfirm,
  isPending = false,
  tone = 'default',
  open,
  onOpenChange,
}: TypedConfirmDialogProps) {
  const config = TYPED_CONFIRM[actionKey]
  const [input, setInput] = useState('')
  const [touched, setTouched] = useState(false)
  const [pasteBlocked, setPasteBlocked] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const phraseDescId = useId()
  const inputId = useId()

  const matches = phraseMatches(input, config.phrase)

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        inputRef.current?.focus()
      }, 50)
      return () => clearTimeout(timer)
    }
    return undefined
  }, [open])

  const handleClose = () => {
    if (isPending) return
    setInput('')
    setTouched(false)
    setPasteBlocked(false)
    onOpenChange(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!matches || isPending) return
    await onConfirm()
  }

  return (
    <Modal isOpen={open} onClose={handleClose} title={title} maxWidth="md">
      <form onSubmit={handleSubmit} className="space-y-4 pt-1">
        {/* Ringkasan yang diterima */}
        <div className="p-3.5 rounded-card bg-paper-sunken border border-line text-xs space-y-1.5">
          {summary}
        </div>

        {/* Konsekuensi */}
        {consequences.length > 0 && (
          <div
            className={`rounded-field border px-3.5 py-2.5 text-xs space-y-1.5 ${
              tone === 'danger'
                ? 'border-danger-fg/25 bg-danger-bg/40 text-ink'
                : 'border-line bg-paper text-ink-soft'
            }`}
          >
            <p className="font-semibold text-ink">Setelah ini:</p>
            <ul className="list-disc pl-4 space-y-1">
              {consequences.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Kolom ketik kalimat */}
        <div className="space-y-2 pt-1">
          <label htmlFor={inputId} id={phraseDescId} className="block text-xs text-ink">
            Ketik{' '}
            <strong className="font-mono font-bold text-ink bg-paper-sunken px-1.5 py-0.5 rounded border border-line select-all">
              {config.phrase}
            </strong>{' '}
            untuk melanjutkan
          </label>

          <div className="relative">
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                if (pasteBlocked) setPasteBlocked(false)
              }}
              onBlur={() => setTouched(true)}
              onPaste={(e) => {
                if (config.blockPaste) {
                  e.preventDefault()
                  setPasteBlocked(true)
                }
              }}
              autoComplete="off"
              spellCheck={false}
              disabled={isPending}
              aria-describedby={phraseDescId}
              placeholder="Ketik manual kalimat di atas..."
              className={`w-full text-xs p-2.5 pr-20 rounded-field border bg-paper text-ink focus:outline-none focus:ring-2 transition-colors ${
                matches
                  ? 'border-accent focus:ring-accent/20'
                  : touched && input.length > 0
                  ? 'border-danger-fg focus:ring-danger-fg/20'
                  : 'border-line focus:ring-accent/25'
              }`}
            />
            {matches && (
              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 text-[11px] font-semibold text-accent">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Sesuai
              </span>
            )}
          </div>

          <div aria-live="polite" className="min-h-[16px] text-[11px]">
            {pasteBlocked ? (
              <p className="text-amber-700 font-medium flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                Tempel dinonaktifkan. Ketik manual kalimat di atas.
              </p>
            ) : !matches && touched && input.length > 0 ? (
              <p className="text-danger-fg font-medium">
                Kalimat belum sesuai. Ketik persis seperti di atas.
              </p>
            ) : config.blockPaste ? (
              <p className="text-ink-soft">Ketik manual (tempel dinonaktifkan).</p>
            ) : null}
          </div>
        </div>

        {/* Aksi */}
        <div className="flex justify-end items-center gap-2.5 pt-2 border-t border-line">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={handleClose}
            disabled={isPending}
          >
            Batal
          </Button>
          <Button
            type="submit"
            variant={tone === 'danger' ? 'danger' : 'primary'}
            size="md"
            disabled={!matches || isPending}
            isLoading={isPending}
          >
            {confirmLabel}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

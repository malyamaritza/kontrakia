import React, { useRef, useState } from 'react'
import { Upload, X, FileText, Image as ImageIcon, AlertCircle } from 'lucide-react'
import { MAX_FILE_MB, ALLOWED_FILE_TYPES } from '@/config/constants'
import { cn } from '@/lib/cn'

export interface FileUploadProps {
  value?: File | null
  onChange: (file: File | null) => void
  label?: string
  hint?: string
  error?: string
  className?: string
}

export function FileUpload({
  value,
  onChange,
  label,
  hint = 'PDF, JPG, PNG — maks 5 MB',
  error,
  className,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [internalError, setInternalError] = useState<string | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const handleFile = (file: File | undefined) => {
    setInternalError(null)
    if (!file) {
      onChange(null)
      setPreviewUrl(null)
      return
    }

    if (!ALLOWED_FILE_TYPES.includes(file.type as (typeof ALLOWED_FILE_TYPES)[number])) {
      setInternalError('Format file tidak didukung. Harap unggah PDF, JPG, JPEG, atau PNG.')
      return
    }

    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setInternalError(`Ukuran file melebihi batas maksimal ${MAX_FILE_MB} MB.`)
      return
    }

    onChange(file)

    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    } else {
      setPreviewUrl(null)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation()
    onChange(null)
    setPreviewUrl(null)
    setInternalError(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  const displayError = error || internalError

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && <label className="text-sm font-semibold text-ink">{label}</label>}

      {!value ? (
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className={cn(
            'flex flex-col items-center justify-center p-6 border-2 border-dashed border-line rounded-field bg-surface hover:bg-paper/50 cursor-pointer transition-colors',
            displayError && 'border-danger-fg bg-danger-bg/10'
          )}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mb-2">
            <Upload className="w-5 h-5" />
          </div>
          <p className="text-sm font-semibold text-ink">Klik untuk unggah atau seret file ke sini</p>
          <p className="text-xs text-ink-soft mt-1">{hint}</p>
        </div>
      ) : (
        <div className="flex items-center justify-between p-3 border border-line rounded-field bg-surface">
          <div className="flex items-center gap-3 overflow-hidden">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Preview"
                className="w-10 h-10 rounded-chip object-cover border border-line shrink-0"
              />
            ) : value.type === 'application/pdf' ? (
              <div className="w-10 h-10 rounded-chip bg-danger-bg text-danger-fg flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-chip bg-neutral-bg text-ink flex items-center justify-center shrink-0">
                <ImageIcon className="w-5 h-5" />
              </div>
            )}
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-ink truncate">{value.name}</p>
              <p className="text-xs text-ink-soft">{(value.size / (1024 * 1024)).toFixed(2)} MB</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="p-1.5 rounded-full hover:bg-neutral-bg text-ink-soft hover:text-danger-fg transition-colors"
            aria-label="Hapus file"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {displayError ? (
        <p className="flex items-center gap-1.5 text-xs text-danger-fg font-medium mt-0.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{displayError}</span>
        </p>
      ) : null}
    </div>
  )
}

import { useToast } from '@/contexts/ToastContext'
import { CheckCircle2, XCircle, AlertCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Toaster() {
  const { toasts, dismiss } = useToast()

  return (
    <div className="fixed bottom-0 right-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all mb-2',
            toast.variant === 'destructive' && 'border-destructive bg-destructive text-destructive-foreground',
            toast.variant === 'success' && 'border-green-500 bg-green-50 text-green-900 dark:bg-green-900 dark:text-green-50',
            toast.variant === 'default' && 'border bg-background text-foreground'
          )}
        >
          <div className="flex gap-3 items-start">
            {toast.variant === 'success' && <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />}
            {toast.variant === 'destructive' && <XCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />}
            {toast.variant === 'default' && <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />}
            
            <div className="grid gap-1 flex-1">
              {toast.title && <div className="text-sm font-semibold">{toast.title}</div>}
              {toast.description && <div className="text-sm opacity-90">{toast.description}</div>}
            </div>
          </div>
          
          <button
            onClick={() => dismiss(toast.id)}
            className="absolute right-2 top-2 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  )
}

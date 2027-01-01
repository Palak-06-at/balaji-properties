import { MessageCircle } from 'lucide-react'
import { ButtonAnchor, Button, type ButtonSize, type ButtonVariant } from '@/components/ui/Button'
import { whatsappHref } from '@/lib/site'
import { useLeadModal } from '@/components/leads/LeadModalProvider'
import type { Interest } from '@/lib/leads'

type WhatsAppButtonProps = {
  message: string
  label?: string
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  /** Used when no WhatsApp number is configured yet, so the button still does something. */
  fallback?: { source: string; interest?: Interest; locality?: string; propertySlug?: string; propertyTitle?: string }
}

/**
 * Opens WhatsApp with the message already typed. The visitor still has to press
 * send inside WhatsApp: this never sends on their behalf.
 */
export function WhatsAppButton({
  message,
  label = 'WhatsApp us',
  variant = 'outline',
  size = 'sm',
  className,
  fallback,
}: WhatsAppButtonProps) {
  const { openLeadModal } = useLeadModal()
  const href = whatsappHref(message)

  if (href) {
    return (
      <ButtonAnchor href={href} target="_blank" rel="noreferrer" variant={variant} size={size} className={className}>
        <MessageCircle size={14} strokeWidth={1.7} aria-hidden="true" />
        {label}
      </ButtonAnchor>
    )
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => openLeadModal(fallback ?? { source: 'whatsapp-fallback' })}
      title="The WhatsApp number is not set yet, so this opens the enquiry form"
    >
      <MessageCircle size={14} strokeWidth={1.7} aria-hidden="true" />
      {label}
    </Button>
  )
}

import { useState } from 'react'
import iconArrowLeft from '../assets/icon-arrow-left.svg'
import iconEye from '../assets/icon-eye.svg'
import iconWarning from '../assets/icon-warning.svg'

/** Button: Primary (ink), Disabled (grey) and Brand (purple) variants from the Figma "Button" component. */
export function Button({ children, disabled, variant = 'primary', font = 'geist', className = '', ...props }) {
  const look = disabled
    ? 'bg-disabled-bg text-disabled-text cursor-not-allowed'
    : variant === 'brand'
      ? 'bg-brand text-text-inverse hover:bg-brand-hover'
      : 'bg-ink text-text-inverse hover:bg-ink-hover'
  const weight = font === 'inter' ? 'font-inter font-medium' : 'font-geist font-semibold'
  return (
    <button
      type="submit"
      disabled={disabled}
      className={`flex h-12 w-full shrink-0 items-center justify-center rounded-sm px-6 py-2 text-base leading-6 whitespace-nowrap transition-colors ${weight} ${look} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

/** Textfield: 56px tall, 16px horizontal padding, 8px radius. Error state uses a 1.5px red border. */
export function TextField({ error, font = 'geist', trailing, className = '', inputClassName = '', ...props }) {
  const border = error
    ? 'border-[1.5px] border-error'
    : 'border border-border-default focus-within:border-text-secondary'
  return (
    <div
      className={`relative flex h-14 w-full shrink-0 items-center rounded-sm bg-surface-raised px-4 ${border} ${className}`}
    >
      <input
        className={`min-w-0 flex-1 bg-transparent text-base leading-6 font-normal text-text-primary outline-none ${
          font === 'inter' ? 'font-inter' : 'font-geist'
        } ${inputClassName}`}
        {...props}
      />
      {trailing}
    </div>
  )
}

export function PasswordField({ error, ...props }) {
  const [visible, setVisible] = useState(false)
  return (
    <TextField
      type={visible ? 'text' : 'password'}
      error={error}
      inputClassName="pr-8"
      trailing={
        <button
          type="button"
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible((v) => !v)}
          className="absolute top-[18px] right-[17px] size-5 cursor-pointer"
        >
          <img src={iconEye} alt="" className="block size-full" />
        </button>
      }
      {...props}
    />
  )
}

/** Red helper text with the 14px warning icon. */
export function FieldError({ children }) {
  return (
    <div className="flex w-full items-center gap-1.5">
      <img src={iconWarning} alt="" className="size-3.5 shrink-0" />
      <p className="font-inter text-xs leading-normal whitespace-nowrap text-error">{children}</p>
    </div>
  )
}

export function BackButton({ onClick }) {
  return (
    <div className="flex items-center">
      <button type="button" aria-label="Back" onClick={onClick} className="size-4 cursor-pointer">
        <img src={iconArrowLeft} alt="" className="block size-full" />
      </button>
    </div>
  )
}

/** Grey chip that shows the email being used, with an "Edit" action. */
export function EmailChip({ email, onEdit }) {
  return (
    <div className="flex h-14 w-full shrink-0 items-center justify-between rounded-[8px] bg-surface-base px-4 whitespace-nowrap">
      <p className="text-base leading-6 font-normal text-text-primary">{email}</p>
      <button type="button" onClick={onEdit} className="cursor-pointer text-base leading-6 font-semibold text-ink">
        Edit
      </button>
    </div>
  )
}

/** Subheading (18 Medium) + body (16 Regular) group used at the top of the step cards. */
export function StepHeading({ title, children }) {
  return (
    <div className="flex w-full flex-col items-start gap-1">
      <p className="w-full text-lg leading-7 font-medium text-text-primary">{title}</p>
      <p className="w-full text-base leading-6 font-normal text-text-secondary">{children}</p>
    </div>
  )
}

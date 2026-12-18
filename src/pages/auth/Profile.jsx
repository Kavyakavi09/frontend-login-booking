import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { Button, FieldError, TextField } from '../../components/ui'
import CropPhotoModal from '../../components/CropPhotoModal'
import { useSession } from '../../state/sessionContext'
import { TAKEN_USERNAMES } from '../../state/demoAccount'
import iconUser from '../../assets/icon-user-lg.svg'
import Icon from '../../components/Icon'

const ACCEPTED = ['image/png', 'image/jpeg']
const MAX_BYTES = 5 * 1024 * 1024
const TOO_LARGE = 'This file is too large. Please use a PNG or JPG under 5MB.'
const REQUIRED = 'A profile photo is required'

/** 3f — Profile Completion (Creator): PRO-001 / Filled / Crop Photo / PRO-002 / errors. */
export default function Profile() {
  const navigate = useNavigate()
  const { session, update } = useSession()
  const fileInput = useRef(null)
  const [firstName, setFirstName] = useState(session.firstName)
  const [lastName, setLastName] = useState(session.lastName)
  const [username, setUsername] = useState(session.username)
  const [usernameError, setUsernameError] = useState(false)
  const [photo, setPhoto] = useState(session.photo)
  const [cropSrc, setCropSrc] = useState(null)
  const [uploadError, setUploadError] = useState(null)
  const [uploadFailed, setUploadFailed] = useState(false)

  const handle = username.trim().toLowerCase()
  const complete = firstName.trim() && lastName.trim() && handle

  function pickFile() {
    fileInput.current?.click()
  }

  function onFile(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!ACCEPTED.includes(file.type) || file.size > MAX_BYTES) {
      setUploadError(TOO_LARGE)
      return
    }
    setUploadError(null)
    setUploadFailed(false)
    const reader = new FileReader()
    reader.onload = () => setCropSrc(reader.result)
    reader.onerror = () => setUploadFailed(true)
    reader.readAsDataURL(file)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!complete) return
    if (!photo) {
      setUploadError(REQUIRED)
      return
    }
    if (TAKEN_USERNAMES.includes(handle)) {
      setUsernameError(true)
      return
    }
    update({ firstName: firstName.trim(), lastName: lastName.trim(), username: handle, photo })
    navigate('/website')
  }

  return (
    <AuthLayout>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex w-[440px] max-w-full flex-col items-center gap-6 overflow-clip rounded-[16px] border border-border-default bg-surface-raised px-10 py-12 shadow-card"
      >
        <h1 className="text-center font-inter text-[28px] leading-normal font-bold whitespace-nowrap text-text-primary">
          Complete your profile
        </h1>
        <p className="text-center font-inter text-sm leading-normal font-normal whitespace-nowrap text-text-secondary">
          This is how fans will see you.
        </p>

        <input ref={fileInput} type="file" accept="image/png,image/jpeg" className="hidden" onChange={onFile} />

        {photo ? (
          <div className="flex flex-col items-center gap-1.5">
            <button type="button" onClick={pickFile} className="relative size-[90px] cursor-pointer overflow-clip">
              <img src={photo} alt="Profile" className="size-[84.706px] rounded-full object-cover" />
            </button>
            <button
              type="button"
              onClick={pickFile}
              className="cursor-pointer font-inter text-[13px] leading-normal font-medium whitespace-nowrap text-text-secondary underline decoration-solid"
            >
              Replace Photo
            </button>
          </div>
        ) : (
          <button
            type="button"
            aria-label="Upload photo"
            onClick={pickFile}
            className="relative size-[90px] shrink-0 cursor-pointer overflow-clip"
          >
            <span
              className={`absolute top-0 left-0 flex size-[90px] items-center justify-center overflow-clip rounded-full bg-placeholder ${
                uploadError ? 'border-2 border-danger' : ''
              }`}
            >
              <img src={iconUser} alt="" className="size-[45px]" />
            </span>
            <span className="absolute top-[68px] left-[calc(50%+34px)] flex size-[22px] -translate-x-1/2 items-center justify-center rounded-[11px] bg-text-primary font-inter text-sm leading-none font-bold text-text-inverse">
              +
            </span>
          </button>
        )}

        {uploadError && (
          <p role="alert" className="flex items-center gap-1.5 font-inter text-xs leading-[14.5px] text-error-strong">
            <Icon name="Warning" size={16} className="text-error-strong" />
            {uploadError}
          </p>
        )}

        <div className="flex w-full items-start gap-3">
          <Field label="First Name" id="firstName">
            <TextField
              id="firstName"
              font="inter"
              autoComplete="given-name"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </Field>
          <Field label="Last Name" id="lastName">
            <TextField
              id="lastName"
              font="inter"
              autoComplete="family-name"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </Field>
        </div>

        <Field label="Username" id="username">
          <TextField
            id="username"
            font="inter"
            autoComplete="username"
            placeholder="Choose a username"
            value={username}
            error={usernameError}
            onChange={(e) => {
              setUsername(e.target.value.replace(/\s/g, ''))
              setUsernameError(false)
            }}
          />
          {usernameError && (
            <>
              <FieldError>This username is already taken.</FieldError>
              <div className="flex items-start gap-2">
                <span className="font-inter text-xs leading-[14.5px] text-text-hint">Try:</span>
                {suggestions(handle, lastName).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setUsername(s)
                      setUsernameError(false)
                    }}
                    className="-mt-1 cursor-pointer rounded-full bg-suggestion px-2.5 py-1 font-inter text-xs leading-[14.5px] text-ink-digit hover:bg-suggestion-hover"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}
        </Field>

        <p className="font-inter text-xs leading-normal font-normal whitespace-nowrap text-text-tertiary">
          creators.app/{handle || 'username'}
        </p>

        <Button
          font="inter"
          disabled={!complete}
          variant={photo ? 'brand' : 'primary'}
          className={uploadError && !photo ? '!bg-button-muted' : ''}
        >
          Continue
        </Button>
      </form>

      {(cropSrc || uploadFailed) && (
        <CropPhotoModal
          src={cropSrc}
          failed={uploadFailed}
          onRetry={() => {
            setCropSrc(null)
            setUploadFailed(false)
            pickFile()
          }}
          onCancel={() => {
            setCropSrc(null)
            setUploadFailed(false)
          }}
          onSave={(dataUrl) => {
            setPhoto(dataUrl)
            setUploadError(null)
            setCropSrc(null)
          }}
        />
      )}
    </AuthLayout>
  )
}

function Field({ label, id, children }) {
  return (
    <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-1.5">
      <label htmlFor={id} className="font-inter text-[13px] leading-normal font-medium whitespace-nowrap text-text-secondary">
        {label}
      </label>
      {children}
    </div>
  )
}

/** "Try:" chips under a taken username (Figma: aanya.kapoor · aanya_k · itsaanya). */
function suggestions(handle, lastName) {
  const base = handle.replace(/[^a-z0-9._]/g, '') || 'creator'
  const last = lastName.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
  return last ? [`${base}.${last}`, `${base}_${last[0]}`, `its${base}`] : [`${base}.official`, `${base}_`, `its${base}`]
}

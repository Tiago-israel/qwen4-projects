const S = ({ size = 20, children, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
)

export const IconMenu = (p) => (
  <S {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </S>
)
export const IconClose = (p) => (
  <S {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </S>
)
export const IconCart = (p) => (
  <S {...p}>
    <circle cx="9.5" cy="19.5" r="1.4" />
    <circle cx="16.5" cy="19.5" r="1.4" />
    <path d="M3 4h2l2.4 11.5h9.8L20 8H6.1" />
  </S>
)
export const IconStar = (p) => (
  <S {...p} fill="currentColor" stroke="none">
    <path d="M12 2.8 14.8 8.6l6.4.9-4.6 4.5 1.1 6.3L12 17.4l-5.7 3 1.1-6.4L2.8 9.5l6.4-.9z" />
  </S>
)
export const IconClock = (p) => (
  <S {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </S>
)
export const IconUser = (p) => (
  <S {...p}>
    <circle cx="12" cy="8.2" r="3.4" />
    <path d="M5.2 20c1.4-3.4 3.8-5 6.8-5s5.4 1.6 6.8 5" />
  </S>
)
export const IconCalendar = (p) => (
  <S {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M8 3v4M16 3v4M3.5 10.2h17" />
  </S>
)
export const IconCheck = (p) => (
  <S {...p}>
    <path d="m4.5 12.6 5 5L19.5 6.5" />
  </S>
)
export const IconPlus = (p) => (
  <S {...p}>
    <path d="M12 5v14M5 12h14" />
  </S>
)
export const IconArrowRight = (p) => (
  <S {...p}>
    <path d="M4 12h15M13.5 6l6 6-6 6" />
  </S>
)
export const IconChevronL = (p) => (
  <S {...p}>
    <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />
  </S>
)
export const IconChevronR = (p) => (
  <S {...p}>
    <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />
  </S>
)
export const IconMapPin = (p) => (
  <S {...p}>
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.6" />
  </S>
)
export const IconPhone = (p) => (
  <S {...p}>
    <path d="M5 4h4l1.5 4-2.3 1.6a12.5 12.5 0 0 0 6.2 6.2l1.6-2.3 4 1.5v4a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 6.2 2 2 0 0 1 5 4z" />
  </S>
)
export const IconMail = (p) => (
  <S {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </S>
)
export const IconFacebook = (p) => (
  <S {...p} fill="currentColor" stroke="none">
    <path d="M13.4 21v-6.9h2.3l.4-2.7h-2.7V9.7c0-.8.3-1.4 1.5-1.4h1.3V5.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v2h-2.3v2.7h2.3V21h2.6z" />
  </S>
)
export const IconInstagram = (p) => (
  <S {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="3.7" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
  </S>
)
export const IconXSocial = (p) => (
  <S {...p} fill="currentColor" stroke="none">
    <path d="M17.6 3h3l-6.6 7.6L21.7 21h-6.1l-4.8-6.2L5.3 21h-3l7-8.1L2.5 3h6.2l4.3 5.7L17.6 3zm-1.1 16.1h1.7L7.4 4.8H5.6l10.9 14.3z" />
  </S>
)
export const IconYoutube = (p) => (
  <S {...p}>
    <rect x="2.5" y="6" width="19" height="12" rx="3.5" />
    <path d="M10.3 9.6v4.8l4.4-2.4z" fill="currentColor" stroke="none" />
  </S>
)
export const IconApple = (p) => (
  <S {...p} fill="currentColor" stroke="none">
    <path d="M16.7 12.9c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.86-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3.1 2.46 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.78c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.03 0-2.6-1-2.7-3.9zM14.4 5.7c.7-.8 1.1-2 1-3.1-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.9-1 3.05 1.1.1 2.2-.6 2.8-1.45z" />
  </S>
)
export const IconPlay = (p) => (
  <S {...p} fill="currentColor" stroke="none">
    <path d="M4.5 3.7v16.6c0 .62.68 1 1.2.68l14-8.3c.5-.3.5-1.04 0-1.34l-14-8.3c-.52-.3-1.2.06-1.2.68z" />
  </S>
)
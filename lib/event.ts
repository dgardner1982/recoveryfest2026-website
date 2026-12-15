export const EVENT = {
  name: 'Recovery Fest 2026',
  dateISO: '2026-09-09T15:00:00-04:00',
  dateLong: 'Wednesday, September 9, 2026',
  dateShort: 'Sept 9',
  time: '3:00 – 6:00 PM',
  venue: 'The Salvation Army',
  street: '104 Clover St',
  city: 'Holland, MI 49423',
  phone: '(616) 494-5545',
  phoneHref: 'tel:6164945545',
  email: 'RecoveryFestMI@Gmail.com',
  facebook: 'https://www.facebook.com/RFLakeshore',
  donateUrl: 'https://zeffy.com/en-US/donation-form/recovery-fest',
} as const

export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${EVENT.street}, ${EVENT.city}`,
)}`

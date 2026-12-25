import type { BranchEvent } from '../types'

function toIcsDate(isoDate: string, time24: string): string {
  const cleanDate = isoDate.replaceAll('-', '')
  const [hh = '09', mm = '00'] = time24.split(':')
  return `${cleanDate}T${hh.padStart(2, '0')}${mm.padStart(2, '0')}00`
}

function escapeIcsText(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,')
    .replaceAll('\n', '\\n')
}

export function downloadEventIcs(event: BranchEvent): void {
  const dtStart = toIcsDate(event.date, event.startTime)
  const dtEnd = toIcsDate(event.date, event.endTime)
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//IEEE SDBC Student Branch//STB02821A//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}@stb02821a.ieee-sdbc.local`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Asia/Kolkata:${dtStart}`,
    `DTEND;TZID=Asia/Kolkata:${dtEnd}`,
    `SUMMARY:${escapeIcsText(`${event.title} — IEEE SDBC`)}`,
    `LOCATION:${escapeIcsText(`${event.venue}, SDBC Indore, MP 453331`)}`,
    `DESCRIPTION:${escapeIcsText(`${event.summary}\n\nBranch Code: STB02821A\nFacilitator: ${event.facilitator}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `ieee-sdbc-${event.id}.ics`
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

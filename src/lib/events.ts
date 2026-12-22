/**
 * Every published event, oldest first, with what its card needs already worked out: where it
 * sorts, when it is over, and its date and time as Dallas reads them. `EventList.astro` splits the
 * list into upcoming and past, and `EventCard.astro` draws one event.
 *
 * Every date and time here is rendered in Dallas time, deliberately and explicitly. `formatDate`
 * defaults to UTC, which is right for date-only values (`2026-08-27` is midnight UTC, and
 * formatting it in Chicago would show the day before). An event is a moment, not a date: 7 PM in
 * Dallas is already tomorrow in UTC, so formatting an evening event's date in UTC would print the
 * next day beside the correct time, and someone would turn up a day late. An event with a `date`
 * and no `start` yet is a date-only value, and is formatted in UTC like any other.
 */
import { getCollection } from 'astro:content'
import { formatDate, useTranslations } from '../i18n/ui'
import type { Locale } from '../i18n/routes'

/** Where every event happens. See the note above on why this is passed explicitly. */
const TZ = 'America/Chicago'
const HOUR = 3_600_000

export async function loadEvents(locale: Locale) {
  const t = useTranslations(locale)
  const intlLocale = locale === 'es' ? 'es-US' : 'en-US'

  function timeLabel(start: Date, end?: Date): string {
    const fmt = (d: Date) =>
      new Intl.DateTimeFormat(intlLocale, { hour: 'numeric', minute: '2-digit', timeZone: TZ }).format(d)
    return end ? `${fmt(start)}–${fmt(end)}` : fmt(start)
  }

  return (await getCollection('events', ({ data }) => !data.draft))
    .map(({ id, data }) => {
      // A timed event is placed in Dallas time. One with only a `date` is that calendar day, read as
      // midnight UTC and so formatted in UTC. It sorts from 06:00 UTC on the day, and is over at
      // 06:00 UTC the next morning: midnight in Dallas in winter, 1 AM in summer.
      const timed = data.start !== undefined
      const at = (data.start ?? data.date)!
      const zone = timed ? TZ : 'UTC'
      const part = (opts: Intl.DateTimeFormatOptions) =>
        new Intl.DateTimeFormat(intlLocale, { ...opts, timeZone: zone }).format(at)
      // `en-CA` is the locale whose dates come out as `YYYY-MM-DD`.
      const day = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: zone }).format(at)

      return {
        id,
        data,
        /** Whether it has a clock time. A past event without one shows no time at all. */
        timed,
        sortsAt: timed ? at.getTime() : at.getTime() + 6 * HOUR,
        ends: timed ? (data.end ?? at) : new Date(at.getTime() + 30 * HOUR),
        /** The event's day in Dallas, for the countdown. */
        day,
        datetime: timed ? at.toISOString() : day,
        // Spanish short months can end in a full stop ("nov."), which looks like a typo in capitals.
        month: part({ month: 'short' }).replace(/\.$/, ''),
        dayOfMonth: part({ day: 'numeric' }),
        year: part({ year: 'numeric' }),
        pastDate: formatDate(at, locale, { month: 'short', day: 'numeric', timeZone: zone }),
        time: timed ? timeLabel(at, data.end) : t('events.timeTbd'),
      }
    })
    .sort((a, b) => a.sortsAt - b.sortsAt)
}

export type EventItem = Awaited<ReturnType<typeof loadEvents>>[number]

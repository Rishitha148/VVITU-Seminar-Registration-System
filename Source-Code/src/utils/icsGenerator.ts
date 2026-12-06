/**
 * Calendar .ics file generator for seminar events
 */

export function downloadIcsFile(
  title: string,
  description: string,
  venue: string,
  dateStr: string, // YYYY-MM-DD
  startTimeStr: string, // e.g. 10:00 AM
  endTimeStr: string // e.g. 01:00 PM
) {
  // Format date and times into standard iCal DTSTART/DTEND format
  // Example: 20261215T100000Z
  const cleanDate = dateStr.replace(/-/g, '');
  
  // Basic time parser
  const parseTime = (timeStr: string) => {
    const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!match) return '100000';
    let hours = parseInt(match[1], 10);
    const mins = match[2];
    const isPm = match[3].toUpperCase() === 'PM';
    if (isPm && hours < 12) hours += 12;
    if (!isPm && hours === 12) hours = 0;
    return `${hours.toString().padStart(2, '0')}${mins}00`;
  };

  const startFormatted = `${cleanDate}T${parseTime(startTimeStr)}`;
  const endFormatted = `${cleanDate}T${parseTime(endTimeStr)}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//VVITU//Seminar Registration System//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:SEMINAR-${Date.now()}@vvitu.edu.in`,
    `DTSTAMP:${cleanDate}T000000Z`,
    `DTSTART:${startFormatted}`,
    `DTEND:${endFormatted}`,
    `SUMMARY:${title.replace(/[,;]/g, ' ')}`,
    `DESCRIPTION:${description.replace(/\n/g, ' ').slice(0, 200)}...`,
    `LOCATION:${venue.replace(/[,;]/g, ' ')}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${title.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 30)}_event.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

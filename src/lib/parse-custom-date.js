export const parseCustomDate = (dateString) => {
  // Example format: "Nov 21, 2024, 04:00 UTC+07:00 Jakarta"
  const regex =
    /([a-zA-Z]+)\s(\d{1,2}),\s(\d{4}),\s(\d{2}):(\d{2})\sUTC([+-]?\d{2}):(\d{2})\s(.*)/;
  const match = dateString.match(regex);

  if (match) {
    const [, month, day, year, hour, minute, utcOffsetHours, utcOffsetMinutes] =
      match;
    const date = new Date(
      `${month} ${day}, ${year} ${hour}:${minute}:00 UTC${utcOffsetHours}:${utcOffsetMinutes}`
    );
    return date;
  }

  return new Date(dateString); // Fallback to default Date parsing if format doesn't match
};

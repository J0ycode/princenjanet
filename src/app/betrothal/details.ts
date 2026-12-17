// Every value wrapped in [square brackets] is not yet known and must be replaced
// with the real detail before the site is shared. Names, church and map link come
// from the Prince & Janat wedding site.

export const couple = {
  groom: "Prince",
  bride: "Janat",
};

export const quote = {
  text: "Set me as a seal upon your heart, as a seal upon your arm; for love is strong as death.",
  source: "Song of Songs 8:6",
};

export const families = {
  groom: {
    role: "The Groom",
    name: "Prince",
    parentsLabel: "Son of",
    parents: "[Groom's father] & [Groom's mother]",
    house: "[House name], [Place]",
  },
  bride: {
    role: "The Bride",
    name: "Janat",
    parentsLabel: "Daughter of",
    parents: "[Bride's father] & [Bride's mother]",
    house: "[House name], [Place]",
  },
};

export const event = {
  title: "The Betrothal",
  blessing: "Joined in grace and holy promise",
  date: "[Day], [Date] [Month] [Year]",
  time: "[Time]",
  // Ceremony start as an ISO date-time with timezone, e.g. "2027-01-10T10:30:00+05:30". Leave empty to hide the countdown.
  iso: "",
  venue: "Holy Family Church",
  place: "Avittathur, Thrissur",
  mapUrl: "https://maps.app.goo.gl/BGK6ykncc6yJRbpQ8",
  note: "[Reception or lunch details]",
};

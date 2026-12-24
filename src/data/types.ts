/** A calendar date with no time or time zone, written YYYY-MM-DD. */
export type CalendarDate = string;

/** The moment on the day at which the tithi decides the festival. */
export type RiteTime = 'sunrise' | 'noon' | 'sunset' | 'midnight';

export type LunarDay = {
  /** Lunar month in the amanta reckoning used in Karnataka. */
  month: string;
  /** 1 to 15 is the bright half, 16 to 30 the dark half. 15 is full moon, 30 is new moon. */
  tithi: number;
  observedAt: RiteTime;
};

export type SourceId =
  | 'karnatakaHolidays'
  | 'hindupad'
  | 'hinduBlog'
  | 'panchangamDaily'
  | 'drikCalifornia'
  | 'divineHindu'
  | 'karnatakaCalendar'
  | 'prokerala'
  | 'dharmayana'
  | 'hinduTone'
  | 'daanyam';

export type Festival = {
  id: string;
  name: string;
  nameKn: string;
  /** The date in Karnataka. */
  date: CalendarDate;
  /** Absent for festivals that follow the sun, such as Makara Sankranti. */
  lunar?: LunarDay;
  about: string;
  kitId: string;
  /** Set when published almanacs give another date for India. */
  differs?: { otherDate: CalendarDate; note: string };
  /** The date in California, when it is not the same as in Karnataka. */
  californiaDate?: CalendarDate;
  /** Sources that give `date`. */
  sources: SourceId[];
};

export type KitItem = { name: string; quantity?: string };

export type Kit = {
  id: string;
  name: string;
  priceInr: number;
  packed: KitItem[];
  /** Things the family buys fresh, because they would not survive shipping. */
  fresh: string[];
};

export type Language = 'kn' | 'hi' | 'en';
export type Localized = Record<Language, string>;

export type StageId = 'students' | 'pregnancy' | 'newborn' | 'business';

export type Verse = {
  /** Chapter and verse, a key in gita-sanskrit.json. */
  ref: string;
  meaning: Localized;
  /** For a verse whose sentence runs on into the next one. */
  note?: Localized;
  /** One small thing to do today, written for the life stage. */
  today: Localized;
};

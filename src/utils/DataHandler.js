import { parseISO, addDays, format } from 'date-fns';
import { enUS, fr, es, pt, zhCN } from 'date-fns/locale';
import { fetchEntityData, fetchEntityTranslatedData } from './RequestHandler';
import { logger } from './logger';

const localeMap = {
  en: enUS,
  fr: fr,
  es: es,
  pt: pt,
  zh: zhCN
};

export const filterItineraries = async (
  country,
  days,
  setLoading,
  language,
  activities = [],
) => {
  const empty = { itineraries: [], itineraryActivities: [] };

  try {
    setLoading(true);

    // Fetch both datasets in parallel
    const [itinerariesRes, activitiesRes] = await Promise.all([
      fetchEntityTranslatedData("itineraries", language),
      fetchEntityTranslatedData("itinirary_activities", language),
    ]);

    if (!itinerariesRes?.success || !Array.isArray(itinerariesRes.result)) {
      return empty; // nothing to fall back on if the request itself failed
    }

    const allItineraries = itinerariesRes.result;
    const allItineraryActivities =
      activitiesRes?.success && Array.isArray(activitiesRes.result)
        ? activitiesRes.result
        : [];

    // days is optional: ignore it if missing or not a valid number
    const targetDays = Number.parseInt(days, 10);
    const hasDays = Number.isFinite(targetDays);

    // itinerary name -> Set of activity names
    const itineraryMap = new Map();
    allItineraryActivities.forEach((ia) => {
      if (!itineraryMap.has(ia.itinerary)) {
        itineraryMap.set(ia.itinerary, new Set());
      }
      itineraryMap.get(ia.itinerary).add(ia.activity);
    });

    const activityNames = activities.map((a) => a.name);
    const hasActivities = activityNames.length > 0;

    const matchesCountry = (it) => it.country === country;
    const matchesDays = (it) => Number.parseInt(it.days, 10) === targetDays;
    const matchesActivities = (it) => {
      const set = itineraryMap.get(it.name);
      return !!set && activityNames.some((name) => set.has(name));
    };

    // From strictest to loosest; the first tier with results wins
    const tiers = [
      hasDays && hasActivities && {
        level: "country+days+activities",
        test: (it) => matchesCountry(it) && matchesDays(it) && matchesActivities(it),
      },
      hasDays && {
        level: "country+days",
        test: (it) => matchesCountry(it) && matchesDays(it),
      },
      hasActivities && {
        level: "country+activities",
        test: (it) => matchesCountry(it) && matchesActivities(it),
      },
      { level: "country", test: matchesCountry },
      { level: "all", test: () => true }, // last resort so we never return empty
    ].filter(Boolean);

    let itineraries = [];
    let matchLevel = "none";

    for (const tier of tiers) {
      const result = allItineraries.filter(tier.test);
      if (result.length) {
        itineraries = result;
        matchLevel = tier.level;
        break;
      }
    }

    // Only return activities related to the itineraries we are returning
    const itineraryNames = new Set(itineraries.map((it) => it.name));
    const itineraryActivities = allItineraryActivities.filter((ia) =>
      itineraryNames.has(ia.itinerary),
    );

    return { itineraries, itineraryActivities, matchLevel };
  } catch (error) {
    logger.error("Failed to filter itineraries", {
      error: error.message,
      stack: error.stack,
    });
    return empty;
  } finally {
    setLoading(false);
  }
};



export const fetchData = async (entityName, setLoading) => {
  let data = [];
  try {
    setLoading(true);
    const response = await fetchEntityData(entityName);
    if (response.success) {
      data = response.result;
    }
  } catch (error) {
    logger.error(`Fetching ${entityName}`, error);
  } finally {
    setLoading(false);
  }
  return data;
};

export const sortItineraryActivities = (itinerary, allActivities) => {
  const timeOrder = [
    "Early morning",
    "Mid morning",
    "Late morning",
    "Midday",
    "Early afternoon",
    "Late afternoon",
    "Sunset",
    "Evening",
    "Night",
    "Midnight",
  ];

  const timeRank = timeOrder.reduce((acc, time, index) => {
    acc[time.toLowerCase()] = index;
    return acc;
  }, {});

  return allActivities
    ?.filter((activity) => activity.itinerary === itinerary.name)
    ?.sort((a, b) => {
      if (a.day !== b.day) return a.day - b.day;

      const timeA = timeRank[a.time?.toLowerCase()] ?? Infinity;
      const timeB = timeRank[b.time?.toLowerCase()] ?? Infinity;

      return timeA - timeB;
    });
}

/**
 * Formats a trip date into a human-readable string in the specified language.
 *
 * @param {string} tripStartDate - The ISO date string of the trip start date.
 * @param {number} day - The day number (e.g., 1 = start date, 2 = next day).
 * @param {string} [lang='en'] - The language code ('en', 'fr', 'es', 'pt', 'zh').
 * @returns {string} - Formatted date in the specified language.
 */
export const getFormattedTripDate = (tripStartDate, day, lang = 'en') => {
  if (!tripStartDate || !day) return '';

  const startDate = parseISO(tripStartDate);
  const currentDate = addDays(startDate, day - 1);

  const locale = localeMap[lang] || enUS;

  return format(currentDate, 'EEEE, dd MMMM yyyy', { locale });
};

export const getTodayDateISO = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0'); // months are 0-indexed
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
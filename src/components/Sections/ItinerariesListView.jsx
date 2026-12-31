import {
  ActionBtn,
  ActivitiesList,
  ActivitiesSection,
  ActivitiesTitle,
  AddActivityIcon,
  AddActivityItem,
  AddActivityText,
  CardFooter,
  CardHeader,
  DismissButton,
  DismissIcon,
  DurationIcon,
  DurationInfo,
  DurationText,
  ErrorDayBadge,
  ItinerariesGrid,
  ItineraryCard,
  ItineraryName,
  SeasonBadge,
  ValidationBox,
  ValidationHeader,
  ValidationHint,
  ValidationIcon,
  ValidationItem,
  ValidationList,
  ValidationSubtitle,
  ValidationTitle,
  WarningDayBadge,
  WarningItem,
} from "../../style/itineraries.list.view.styles";
import { sortItineraryActivities } from "../../utils/DataHandler";
import { useTranslation } from "react-i18next";
import NoItinerariesPrompt from "./NoItinerariesPrompt";
import { useEffect, useState } from "react";
import { isUserLoggedIn } from "../../utils/AuthHandler";
import LoadingSpinner from "../Elements/LoadingSpinner";
import { logger } from "../../utils/logger";
import { fetchEntityTranslatedData, intelligenceUrl } from "../../utils/RequestHandler";

import ItineraryListViewItem from "../Elements/ItineraryListViewItem";

// Itineraries coming from the agent have no id yet, so fall back to the name.
const getItineraryKey = (itinerary) => itinerary?.id ?? itinerary?.name;

/**
 * Displays the backend validation result (errors + warnings) for one itinerary card.
 * `feedback` shape: { errors: Issue[], warnings: Issue[], generic: boolean }
 */
const ValidationFeedback = ({ feedback, onDismiss, t }) => {
  const { errors = [], warnings = [], generic = false } = feedback;

  const dayLabel = (day) => `${t("day", { defaultValue: "Day" })} ${day}`;

  return (
    <ValidationBox role="alert" aria-live="assertive">
      <ValidationHeader>
        <ValidationTitle>
          <ValidationIcon />
          {t("validation_failed_title", {
            defaultValue: "This itinerary can't be booked yet",
          })}
        </ValidationTitle>
        <DismissButton
          type="button"
          onClick={onDismiss}
          aria-label={t("dismiss", { defaultValue: "Dismiss" })}
        >
          <DismissIcon />
        </DismissButton>
      </ValidationHeader>

      <ValidationHint>
        {generic
          ? t("persist_failed", {
            defaultValue:
              "Something went wrong while saving your itinerary. Please try again.",
          })
          : t("validation_failed_hint", {
            defaultValue:
              "Please fix the following and try again. Your changes have not been saved.",
          })}
      </ValidationHint>

      {errors.length > 0 && (
        <ValidationList>
          {errors.map((issue, i) => (
            <ValidationItem key={`${issue.code}-${issue.day ?? "all"}-${i}`}>
              {issue.day != null && <ErrorDayBadge>{dayLabel(issue.day)}</ErrorDayBadge>}
              <span>{issue.message}</span>
            </ValidationItem>
          ))}
        </ValidationList>
      )}

      {warnings.length > 0 && (
        <>
          <ValidationSubtitle>
            {t("validation_warnings", { defaultValue: "Worth a second look" })}
          </ValidationSubtitle>
          <ValidationList>
            {warnings.map((issue, i) => (
              <WarningItem key={`${issue.code}-${issue.day ?? "all"}-${i}`}>
                {issue.day != null && <WarningDayBadge>{dayLabel(issue.day)}</WarningDayBadge>}
                <span>{issue.message}</span>
              </WarningItem>
            ))}
          </ValidationList>
        </>
      )}
    </ValidationBox>
  );
};

const ItinerariesListView = ({
  inItineraries = [],
  inItinerariesActivities,
  openBookTripModal,
  formData,
  allActivities,
  toggleView,
  language,
  setIsPersisting,
  setItinerary
}) => {
  const { t } = useTranslation("itineraries");
  const [itineraries, setItineraries] = useState(inItineraries);
  const [itinerariesActivities, setItineraryActivities] = useState(
    inItinerariesActivities
  );
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAskingAgent, setIsAskingAgent] = useState(false);
  const [errorOccured, setErrorOccured] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [activityRecommendedTimes, setActivityRecommendedTimes] = useState([]);
  const [availableActivities, setAvailableActivities] = useState([]);
  const [needToAskAgent, setNeedToAskAgent] = useState(
    itineraries?.length === 0
  );
  // Validation feedback per itinerary: { [itineraryKey]: { errors, warnings, generic } }
  const [feedbackByItinerary, setFeedbackByItinerary] = useState({});
  // Key of the itinerary currently being saved (prevents double submits)
  const [submittingKey, setSubmittingKey] = useState(null);

  const setFeedback = (key, feedback) =>
    setFeedbackByItinerary((prev) => ({ ...prev, [key]: feedback }));

  const clearFeedback = (key) =>
    setFeedbackByItinerary((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });

  useEffect(() => {
    const loadRecommendedTimes = async () => {
      try {
        const recommendedTimesResponse = await fetchEntityTranslatedData(
          "activity_recommended_times",
          language
        );
        if (!recommendedTimesResponse.success) return;
        setActivityRecommendedTimes(recommendedTimesResponse.result);
      } catch (error) {
        logger.error(error);
      }
    }

    const loadActivities = async () => {
      try {
        const activitiesResponse = await fetchEntityTranslatedData('activities', language);
        if (!activitiesResponse.success) return;
        setAvailableActivities(activitiesResponse.result.filter((activity) => activity.country.toLowerCase() === formData.country.toLowerCase()));
      } catch (error) {
        logger.error(error);
      }
    }

    loadActivities();
    loadRecommendedTimes();
  }, [language, formData.country]);

  useEffect(() => {
    const loginStatus = isUserLoggedIn();
    if (loginStatus) {
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    setItineraries(inItineraries);
  }, [inItineraries]);

  useEffect(() => {
    setItineraryActivities(inItinerariesActivities);
  }, [inItinerariesActivities]);

  useEffect(() => {
    const askAgent = async () => {
      try {
        setIsAskingAgent(true);

        const response = await fetch(
          `${intelligenceUrl}/api/chat/generate/itinerary/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              country: formData?.country,
              days: formData?.days,
              selected_activities: formData?.activities || [],
              language,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`Agent request failed: ${response.status}`);
        }
        const data = await response.json();
        if (data?.itineraries?.length > 0) {
          setItineraries(
            data?.itineraries?.map((item) => {
              return {
                name: item.name,
                season: item.season,
                days: item.days,
              };
            })
          );
          const itinerary = data?.itineraries[0];
          setItineraryActivities(
            itinerary?.activities?.map((item) => {
              return { ...item, itinerary: itinerary.name };
            })
          );
          setNeedToAskAgent(false);
        } else {
          setErrorOccured(true);
          setErrorMessage(
            "unable_to_find_itineraries"
          );
          logger.warn("Agent returned no itineraries", data);
        }
      } catch (error) {
        setErrorOccured(true);
        setErrorMessage(
          "planning_process_failed"
        );
        logger.error("Failed to ask agent", error);
      } finally {
        setIsAskingAgent(false);
      }
    };

    if (isLoggedIn && needToAskAgent) {
      askAgent();
    }
  }, [isLoggedIn, needToAskAgent, formData, allActivities, language]);

  /**
   * Persists the itinerary and always resolves to one of:
   *   { ok: true,  result }
   *   { ok: false, errors, warnings, generic }
   * `generic` is true for anything that is not a validation failure
   * (network error, 5xx, unexpected payload).
   */
  const persistItineraryDetails = async (itinerary, itineraryActivities) => {
    const genericFailure = { ok: false, errors: [], warnings: [], generic: true };

    try {
      const [countriesResponse, seasonsResponse] = await Promise.all([
        fetchEntityTranslatedData("countries"),
        fetchEntityTranslatedData("seasons"),
      ]);
      if (!countriesResponse.success || !seasonsResponse.success) {
        throw new Error("Failed to fetch countries or seasons");
      }

      const response = await fetch(`${intelligenceUrl}/api/entity/data/itinerary/details/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itinerary,
          itinerary_activities: itineraryActivities,
          activities_recommended_times: activityRecommendedTimes,
          activities: availableActivities,
          countries: countriesResponse.result,
          seasons: seasonsResponse.result
        }),
      });

      let data = null;
      try {
        data = await response.json();
      } catch (parseError) {
        logger.error("Could not parse persist response", parseError);
      }

      if (response.ok && data?.isModified) {
        return { ok: true, result: data };
      }

      // Backend validation failure (HTTP 400 with { detail, errors, warnings })
      if (response.status === 400 && Array.isArray(data?.errors)) {
        return {
          ok: false,
          errors: data.errors,
          warnings: Array.isArray(data.warnings) ? data.warnings : [],
          generic: false,
        };
      }

      logger.error(`Persisting itinerary failed: ${response.status}`, data);
      return genericFailure;
    } catch (error) {
      logger.error(error);
      return genericFailure;
    }
  };

  const handleBookTrip = async (itinerary, itineraryActivities) => {
    if (submittingKey) return;

    const key = getItineraryKey(itinerary);
    clearFeedback(key);

    // Nothing to validate/save: go straight to the booking form.
    if (!itinerary?.isModified) {
      setItinerary(itinerary);
      openBookTripModal(itineraryActivities);
      return;
    }

    setSubmittingKey(key);
    setIsPersisting(true);
    try {
      const outcome = await persistItineraryDetails(itinerary, itineraryActivities);
      logger.info(outcome);

      if (!outcome.ok) {
        // Keep the booking modal closed and show what needs fixing.
        setFeedback(key, {
          errors: outcome.errors,
          warnings: outcome.warnings,
          generic: outcome.generic,
        });
        return;
      }

      setItinerary(outcome.result ?? itinerary);
      openBookTripModal(itineraryActivities);
    } finally {
      setIsPersisting(false);
      setSubmittingKey(null);
    }
  };

  const handleDeleteActivity = (item) => {
    setItineraryActivities((prev) => prev.filter((activity) => activity.id !== item.id));

    // Removing an activity changes the itinerary, so it must be re-validated/saved.
    const owner = itineraries.find((it) => it.name === item.itinerary);
    if (!owner) return;
    setItineraries((prev) =>
      prev.map((it) => (it.name === item.itinerary ? { ...it, isModified: true } : it))
    );
    clearFeedback(getItineraryKey(owner));
  }

  const handleEditActivity = (item) => {
    setEditingId((prev) => (prev === item.id ? null : item.id));
  }

  const confirmEditActivity = () => {
    if (isAdding) return confirmAddActivity();
    setEditingId(null);
  }

  const cancelEditActivity = () => {
    logger.info(`Cancel edit activity`);
    if (isAdding) setIsAdding(false);
    setEditingId(null);
  }

  const confirmAddActivity = () => {
    setIsAdding(false);
    setEditingId(null);
  }

  const handleChange = (itinerary, id, field, value) => {
    // The user is fixing things: the previous validation result is now stale.
    clearFeedback(getItineraryKey(itinerary));

    setItineraries((prev) => prev.map((item) =>
      item.id === itinerary.id ? { ...item, isModified: true } : item
    ));

    setItineraryActivities((prev) =>
      prev.map((activity) =>
        activity.id === id ? { ...activity, [field]: value } : activity
      )
    );
  };

  const handleAddActivity = (itinerary, itineraryActivities) => {
    clearFeedback(getItineraryKey(itinerary));

    const nextDay =
      itineraryActivities.length > 0
        ? Math.max(...itineraryActivities.map((a) => a.day)) + 1
        : 1;

    setItineraries((prev) => prev.map((item) =>
      item.id === itinerary.id ? { ...item, days: nextDay, isModified: true } : item
    ));

    const newActivity = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      itinerary: itinerary.name,
      day: nextDay,
      time: activityRecommendedTimes[0].time,
      activity: availableActivities[0].name,
      duration: `${availableActivities[0].duration_in_hours} hours`,
      isAdded: true
    };
    setItineraryActivities((prev) => [...prev, newActivity]);
    setEditingId(newActivity.id);
    setIsAdding(true);
  };

  if ((itineraries?.length === 0 && !isLoggedIn) || errorOccured) {
    return (
      <NoItinerariesPrompt
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        errorOccured={errorOccured}
        errorMessage={errorMessage}
        toggleView={toggleView}
      />
    );
  }

  if (isAskingAgent) {
    return <LoadingSpinner />;
  }

  return (
    <ItinerariesGrid>
      {itineraries?.map((itinerary) => {
        const itineraryKey = getItineraryKey(itinerary);
        const feedback = feedbackByItinerary[itineraryKey];
        const activities = sortItineraryActivities(
          itinerary,
          itinerariesActivities
        );
        return (
          <ItineraryCard key={itineraryKey} $hasError={Boolean(feedback)}>
            <CardHeader>
              <ItineraryName>{itinerary.name}</ItineraryName>
              <SeasonBadge>{itinerary.season}</SeasonBadge>
            </CardHeader>

            <DurationInfo>
              <DurationIcon src="/icons/day-mode.png" alt="Duration" />
              <DurationText>
                {itinerary.days} {t("days")}
              </DurationText>
            </DurationInfo>

            <ActivitiesSection>
              <ActivitiesTitle>{t("what_you_will_do")}</ActivitiesTitle>
              <ActivitiesList>
                {activities?.map((item, index) => {
                  if (item?.activity) {
                    return (
                      <ItineraryListViewItem
                        key={item.id ?? index}
                        item={item}
                        index={index}
                        editingId={editingId}
                        handleChange={handleChange}
                        timeOptions={activityRecommendedTimes}
                        confirmEditActivity={confirmEditActivity}
                        cancelEditActivity={cancelEditActivity}
                        handleEditActivity={handleEditActivity}
                        handleDeleteActivity={handleDeleteActivity}
                        activityOptions={availableActivities}
                        itinerary={itinerary}
                      />
                    );
                  } else {
                    return null;
                  }
                })}
                {!itinerary.id && (
                  <AddActivityItem onClick={() => handleAddActivity(itinerary, activities)}>
                    <AddActivityIcon />
                    <AddActivityText>{t("add_activity")}</AddActivityText>
                  </AddActivityItem>
                )}
              </ActivitiesList>
            </ActivitiesSection>

            {feedback && (
              <ValidationFeedback
                feedback={feedback}
                onDismiss={() => clearFeedback(itineraryKey)}
                t={t}
              />
            )}

            <CardFooter
              onClick={() => handleBookTrip(itinerary, activities)}
            >
              <ActionBtn>{t("book_now")}</ActionBtn>
            </CardFooter>
          </ItineraryCard>
        );
      })}
      <NoItinerariesPrompt
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        errorOccured={true}
        errorMessage={`Can't find the right itinerary? Contact us, and we'll help create a trip tailored to your preferences.`}
        toggleView={toggleView}
      />
    </ItinerariesGrid >
  );
};

export default ItinerariesListView;
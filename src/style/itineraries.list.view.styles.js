import styled from "styled-components";
import { FaPlus, FaExclamationCircle, FaTimes } from "react-icons/fa";

// Styled Components
export const ItinerariesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 25px;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  @media (max-width: 480px) {
    gap: 15px;
  }
`;


export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    margin-bottom: 15px;
    gap: 10px;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: 12px;
    gap: 6px;
  }
`;

export const ItineraryName = styled.h2`
  color: #333;
  font-size: 24px;
  font-weight: 600;
  margin: 0;
  flex: 1;

  @media (max-width: 768px) {
    font-size: 20px;
  }

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

export const SeasonBadge = styled.span`
  background: linear-gradient(135deg, #10A969 0%, #0E5033 100%);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  @media (max-width: 768px) {
    padding: 5px 10px;
    font-size: 11px;
  }

  @media (max-width: 480px) {
    padding: 4px 8px;
    font-size: 10px;
  }
`;


export const DurationInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 25px;
  padding: 12px 16px;
  background: #f8f9ff;
  border-radius: 8px;
  border-left: 4px solid #10A969;

  @media (max-width: 768px) {
    padding: 10px 12px;
    gap: 6px;
    margin-bottom: 20px;
  }

  @media (max-width: 480px) {
    padding: 8px 10px;
    gap: 4px;
    margin-bottom: 16px;
  }
`;

export const DurationIcon = styled.img`
  width: 18px;
  height: 18px;

  @media (max-width: 768px) {
    width: 16px;
    height: 16px;
  }

  @media (max-width: 480px) {
    width: 14px;
    height: 14px;
  }
`;


export const DurationText = styled.span`
  color: #333;
  font-size: 16px;
  font-weight: 600;

  @media (max-width: 768px) {
    font-size: 15px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;


export const ActivitiesSection = styled.div`
  margin-bottom: 20px;
`;

export const ActivitiesTitle = styled.h3`
  color: #333;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 15px;
`;

export const ActivitiesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 300px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 2px;
  }
`;

export const ActivityItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background: #fafbfc;
  border-radius: 8px;
  border: 1px solid #e8eaed;
  transition: all 0.2s ease;
  &:hover {
    background: #f0f2f5;
    border-color: #dadce0;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

export const ActivityContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const ActivityHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between; // space between day/time and edit icon
  gap: 12px;
  flex-wrap: wrap;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const DayBadge = styled.span`
  background: linear-gradient(135deg, #10A969 0%, #0E5033 100%);
  color: white;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 4px rgba(102, 126, 234, 0.3);
`;

export const TimeTag = styled.span`
  background: #e8f5e8;
  color: #2d5a2d;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  border: 1px solid #c8e6c8;
`;

export const EditIconWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px; /* Adds space between icons */
`;

export const IconButton = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ color }) => color || "#2d5a2d"};
  color: #fff;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  position: relative;
  transition: all 0.25s ease-in-out;

  &:hover {
    opacity: 0.85;
    transform: translateY(-1px);
  }

  &:hover span {
    opacity: 1;
    visibility: visible;
  }
`;


export const ActivityDescription = styled.span`
  color: #333;
  font-size: 14px;
  line-height: 1.5;
  font-weight: 400;
`;

export const Select = styled.select`
  padding: 4px 8px;
  font-size: 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  background: #fff;
  color: #333;
  &:focus {
    outline: none;
    border-color: #2d5a2d;
  }
`;

export const AddActivityItem = styled(ActivityItem)`
  justify-content: center;
  align-items: center;
  flex-direction: column;
  text-align: center;
  cursor: pointer;
  background: #f8f9fa;
  color: #2d5a2d;
  border: 2px dashed #c8e6c8;

  &:hover {
    background: #f0f2f5;
    border-color: #10a969;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

export const AddActivityIcon = styled(FaPlus)`
  font-size: 24px;
  margin-bottom: 6px;
`;

export const AddActivityText = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #2d5a2d;
`;

export const CardFooter = styled.div`
  display: flex;
  justify-content: center;
  padding: 15px;
  border-top: 1px solid #e1e5e9;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #f8f9ff;
    border-top-color: #10A969;
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const ActionBtn = styled.div`
  color: #0E5033;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;

  ${CardFooter}:hover & {
    color: #10A969;
    font-weight: 600;
  }
`;

// ---------------------------------------------------------------------------
// Changes to itineraries.list.view.styles.js
// ---------------------------------------------------------------------------

// 1) Update the import at the top of the file:
//    import { FaPlus, FaExclamationCircle, FaTimes } from "react-icons/fa";

// 2) REPLACE the existing `ItineraryCard` with this version (adds the
//    $hasError state; everything else is unchanged):
export const ItineraryCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 25px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid ${({ $hasError }) => ($hasError ? "#f5c2c2" : "#e1e5e9")};
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  }

  @media (max-width: 768px) {
    padding: 20px;
  }

  @media (max-width: 480px) {
    padding: 15px;
    border-radius: 12px;
  }
`;

// 3) APPEND everything below to the end of the file.

// Validation feedback ------------------------------------------------------
// Mirrors DurationInfo (soft tinted background + 4px accent bar) but in the
// error palette, so it feels native to the card.
export const ValidationBox = styled.div`
  margin-bottom: 20px;
  padding: 14px 16px;
  background: #fff5f5;
  border: 1px solid #f5c2c2;
  border-left: 4px solid #d93025;
  border-radius: 8px;

  @media (max-width: 768px) {
    padding: 12px 14px;
    margin-bottom: 16px;
  }

  @media (max-width: 480px) {
    padding: 10px 12px;
    margin-bottom: 12px;
  }
`;

export const ValidationHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const ValidationTitle = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #b3261e;
  font-size: 15px;
  font-weight: 600;

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

export const ValidationIcon = styled(FaExclamationCircle)`
  flex-shrink: 0;
  font-size: 16px;
  color: #d93025;
`;

export const DismissButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  background: transparent;
  border: none;
  border-radius: 6px;
  color: #b3261e;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(217, 48, 37, 0.1);
  }

  &:focus-visible {
    outline: 2px solid #d93025;
    outline-offset: 1px;
  }
`;

export const DismissIcon = styled(FaTimes)`
  font-size: 12px;
`;

export const ValidationHint = styled.p`
  margin: 6px 0 10px;
  color: #7a1c14;
  font-size: 13px;
  line-height: 1.5;
`;

export const ValidationList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 160px;
  margin: 0;
  padding: 0;
  list-style: none;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 2px;
  }
`;

export const ValidationItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: #7a1c14;
  font-size: 13px;
  line-height: 1.5;
`;

// Same shape as DayBadge, red gradient instead of green.
export const ErrorDayBadge = styled.span`
  flex-shrink: 0;
  background: linear-gradient(135deg, #e5484d 0%, #a4161a 100%);
  color: white;
  padding: 2px 10px;
  border-radius: 16px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
  box-shadow: 0 2px 4px rgba(217, 48, 37, 0.3);
`;

// Warnings are secondary: amber, visually quieter than the errors above them.
export const ValidationSubtitle = styled.h4`
  margin: 14px 0 8px;
  padding-top: 10px;
  border-top: 1px dashed #f5c2c2;
  color: #8a5a00;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const WarningItem = styled(ValidationItem)`
  color: #8a5a00;
`;

export const WarningDayBadge = styled(ErrorDayBadge)`
  background: linear-gradient(135deg, #f5a623 0%, #b87400 100%);
  box-shadow: 0 2px 4px rgba(184, 116, 0, 0.3);
`;
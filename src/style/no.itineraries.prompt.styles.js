import styled from "styled-components";
// Container for empty state
export const NoItinerariesContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 400px;
  padding: 2rem 0; /* no side padding, so the card can span the full width */

  @media (max-width: 768px) {
    min-height: 300px;
    padding: 1.5rem 0;
  }

  @media (max-width: 480px) {
    min-height: 250px;
    padding: 1rem 0;
  }
`;

// Card wrapper
export const PromptCard = styled.div`
  box-sizing: border-box; /* keeps padding and border inside the 100% width */
  width: 100%;
  padding: 25px;
  background: #f9f9f9;
  border: 1px solid #eee;
  border-radius: 16px; /* matches ItineraryCard */
  text-align: center;

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 1.5rem 1rem;
    border-radius: 12px; /* matches ItineraryCard */
  }
`;

// Icon section
export const PromptIcon = styled.div`
  margin-bottom: 1.5rem;

  img {
    width: 80px;
    height: 80px;
    opacity: 0.8;

    @media (max-width: 768px) {
      width: 60px;
      height: 60px;
    }

    @media (max-width: 480px) {
      width: 50px;
      height: 50px;
    }
  }
`;

// Message
export const PromptMessage = styled.p`
  padding: 15px;
  border-radius: 8px;
  color: #666;
  font-size: 18px;
  font-weight: 400;
  line-height: 1.6;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    font-size: 16px;
    padding: 12px;
    margin-bottom: 1.5rem;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    padding: 10px;
    margin-bottom: 1rem;
  }
`;

// Actions / buttons
export const ActionSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (max-width: 768px) {
    gap: 1rem;
  }

  @media (max-width: 480px) {
    gap: 0.75rem;
  }
`;

// Auth prompt section
export const AuthPrompt = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;

  @media (max-width: 768px) {
    gap: 0.6rem;
  }

  @media (max-width: 480px) {
    gap: 0.5rem;
  }
`;

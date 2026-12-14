import styled from "styled-components";

export const MainWrapper = styled.div`
  position: relative;
  isolation: isolate; /* keeps the z-index: -1 layer inside this wrapper, behind the content */
  min-height: 100vh;
  padding: 20px;

  &::before {
    content: "";
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-color: rgba(0, 0, 0, 0.3);
    background-image: url("https://res.cloudinary.com/dht699doy/image/upload/c_limit,w_1920,q_auto,f_auto/v1791899929/bg_image2_gwlvws.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
  }

  @media (max-width: 768px) {
    padding: 0;
  }
`;

export const ContentContainer = styled.div`
  margin: 0 auto;
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 10px;
  min-height: 95vh; /* was height: calc(95vh); lets the container grow with the content */

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 5px;
    height: auto;
    min-height: 0;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 5px;
    padding: 0 8px;
    height: auto;
    min-height: 0;
  }
`;


export const ViewSection = styled.div`
  backdrop-filter: blur(5px);
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.1);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.3);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 0, 0, 0.5);
  }

  @media (max-width: 1024px) {
    height: auto;
    overflow-y: visible;
  }
`;


export const FloatingChatButton = styled.button`
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: none;
  cursor: pointer;

  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(10px);
  color: white;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 26px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  transition: all 0.2s ease;

  z-index: 9999;

  &:hover {
    transform: scale(1.05);
    background: rgba(0, 0, 0, 0.75);
  }

  @media (max-width: 480px) {
    bottom: 16px;
    right: 16px;
  }
`;
import { ContactSupportButton } from "../../style/view.styles";
import {
  ActionSection,
  AuthPrompt,
  NoItinerariesContainer,
  PromptCard,
  PromptIcon,
  PromptMessage,
} from "../../style/no.itineraries.prompt.styles";
import { FcOnlineSupport } from "react-icons/fc";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const NoItinerariesPrompt = ({
  toggleView,
}) => {
  const { t } = useTranslation("adventures");
  const navigate = useNavigate();

  return (
    <NoItinerariesContainer>
      <PromptCard>
        <PromptIcon>
          <img src="/icons/sorry.png" alt="Oops" />
        </PromptIcon>
        <PromptMessage>
          {t("missing_premade_itineraries")}
        </PromptMessage>
        <ActionSection>
          <AuthPrompt>
            <ContactSupportButton
              onClick={() => navigate(`/contact-us`)}>
              <FcOnlineSupport size={20} />
              {t("contact_us")}
            </ContactSupportButton>
          </AuthPrompt>
        </ActionSection>
      </PromptCard>
    </NoItinerariesContainer>
  );
};

export default NoItinerariesPrompt;

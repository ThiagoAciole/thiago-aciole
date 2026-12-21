import {
  CompanyAvatar,
  CompanyName,
  DateText,
  ExperienceWrapper,
  HeaderWrapper,
  InfoWrapper,
  JobText,
  SummaryText,
} from "./styles";

interface LineExperienceProps {
  job: string;
  company: string;
  icon: string;
  date: string;
  summary?: string;
}

export const LineExperience = ({
  job,
  icon,
  company,
  date,
  summary,
}: LineExperienceProps) => {
  return (
    <ExperienceWrapper>
      <CompanyAvatar
        size="3"
        src={icon}
        alt={company}
        radius="full"
        fallback={company.charAt(0).toUpperCase()}
      />

      <InfoWrapper>
        <HeaderWrapper>
          <CompanyName as="div">{company}</CompanyName>
          <DateText as="div">{date}</DateText>
        </HeaderWrapper>

        <JobText as="div">{job}</JobText>
        {summary && <SummaryText as="div">{summary}</SummaryText>}
      </InfoWrapper>
    </ExperienceWrapper>
  );
};

import React from 'react';
import { experience } from '../../data/profile';
import { useSpotlight } from '../../hooks/useSpotlight';
import {
  Container,
  Eyebrow,
  SectionBand,
  SectionHeader,
  SectionLead,
  SectionTitle,
} from '../../styles/SectionStyles';
import Reveal from '../Reveal/Reveal';
import {
  BulletItem,
  BulletList,
  CardContent,
  ClientChip,
  CompanyMeta,
  CompanyName,
  ExperienceCard,
  ExperienceList,
  LogoBox,
  MonogramBadge,
  PeriodPill,
  RoleTitle,
  SkillTag,
  TagRow,
  TopRow,
} from './ExperienceStyles';

export default function Experience() {
  const spotlight = useSpotlight();
  return (
    <SectionBand id="experience" $surface>
      <Container>
        <Reveal variant="blur">
          <SectionHeader>
            <Eyebrow>Work Experience</Eyebrow>
            <SectionTitle>10+ years shipping production systems</SectionTitle>
            <SectionLead>
              Career progression across global logistics, commerce platforms, fintech data
              APIs, microservice consulting, and early-stage web engineering.
            </SectionLead>
          </SectionHeader>
        </Reveal>

        <ExperienceList>
          {experience.map((job, idx) => (
            <Reveal key={job.id} variant="up" delay={Math.min(idx * 65, 260)}>
              <ExperienceCard {...spotlight}>
                <LogoBox $wide={job.logoWide} $pad={job.logoPad}>
                  {job.logo ? (
                    <img src={job.logo} alt={`${job.company} official logo`} />
                  ) : (
                    <MonogramBadge aria-hidden="true">{job.monogram}</MonogramBadge>
                  )}
                </LogoBox>

                <CardContent>
                  <TopRow>
                    <RoleTitle>{job.role}</RoleTitle>
                    <PeriodPill>
                      {job.period} · {job.duration}
                    </PeriodPill>
                  </TopRow>

                  <CompanyMeta>
                    <CompanyName>{job.company}</CompanyName>
                    <span>{job.location}</span>
                    {job.clientBadge && (
                      <ClientChip>
                        <img
                          src={job.clientBadge.logo}
                          alt="Microsoft logo"
                        />
                        {job.clientBadge.name}
                      </ClientChip>
                    )}
                  </CompanyMeta>

                  <BulletList>
                    {job.highlights.map((line) => (
                      <BulletItem key={line}>{line}</BulletItem>
                    ))}
                  </BulletList>

                  <TagRow>
                    {job.tags.map((tag) => (
                      <SkillTag key={tag}>{tag}</SkillTag>
                    ))}
                  </TagRow>
                </CardContent>
              </ExperienceCard>
            </Reveal>
          ))}
        </ExperienceList>
      </Container>
    </SectionBand>
  );
}

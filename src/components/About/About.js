import React from 'react';
import { about, profile } from '../../data/profile';
import {
  Container,
  Eyebrow,
  SectionBand,
  SectionTitle,
} from '../../styles/SectionStyles';
import Reveal from '../Reveal/Reveal';
import {
  AboutGrid,
  BioColumn,
  BioParagraph,
  FactItem,
  FactLabel,
  FactsGrid,
  FactValue,
  PortraitFrame,
} from './AboutStyles';

export default function About() {
  return (
    <SectionBand id="about">
      <Container>
        <AboutGrid>
          <Reveal variant="scale">
            <PortraitFrame>
              <img src={profile.avatar} alt={profile.name} />
            </PortraitFrame>
          </Reveal>

          <Reveal variant="blur" delay={100}>
            <BioColumn>
              <Eyebrow>About</Eyebrow>
              <SectionTitle>{about.heading}</SectionTitle>
              {about.paragraphs.map((text, idx) => (
                <BioParagraph key={idx}>{text}</BioParagraph>
              ))}

              <FactsGrid aria-label="Quick profile details">
                {about.facts.map((fact) => (
                  <FactItem key={fact.label}>
                    <FactLabel>{fact.label}</FactLabel>
                    <FactValue>{fact.value}</FactValue>
                  </FactItem>
                ))}
              </FactsGrid>
            </BioColumn>
          </Reveal>
        </AboutGrid>
      </Container>
    </SectionBand>
  );
}

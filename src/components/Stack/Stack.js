import React from 'react';
import { skillGroups } from '../../data/profile';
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
  AccentSquare,
  GroupDesc,
  GroupTitle,
  StackCard,
  StackGrid,
  TechGrid,
  TechIconWrap,
  TechName,
  TechTile,
} from './StackStyles';

export default function Stack() {
  const spotlight = useSpotlight();
  return (
    <SectionBand id="stack">
      <Container>
        <Reveal variant="blur">
          <SectionHeader>
            <Eyebrow>Tech Stack</Eyebrow>
            <SectionTitle>Technologies I build with daily</SectionTitle>
            <SectionLead>
              Production-tested tools across backend APIs, modern frontend frameworks,
              cloud infrastructure, and applied AI workflows.
            </SectionLead>
          </SectionHeader>
        </Reveal>

        <StackGrid>
          {skillGroups.map((group, idx) => (
            <Reveal
              key={group.category}
              variant="scale"
              delay={(idx % 2) * 90}
              fullWidth
            >
              <StackCard {...spotlight}>
                <GroupTitle>
                  <AccentSquare $color={group.accent} />
                  {group.category}
                </GroupTitle>
                <GroupDesc>{group.description}</GroupDesc>
                <TechGrid>
                  {group.skills.map((skill) => (
                    <TechTile key={skill.name}>
                      <TechIconWrap $wide={skill.wide}>
                        <img src={skill.logo} alt={`${skill.name} logo`} />
                      </TechIconWrap>
                      <TechName>{skill.name}</TechName>
                    </TechTile>
                  ))}
                </TechGrid>
              </StackCard>
            </Reveal>
          ))}
        </StackGrid>
      </Container>
    </SectionBand>
  );
}

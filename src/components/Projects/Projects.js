import React, { useMemo, useState } from 'react';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { projectCategories, projects } from '../../data/profile';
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
import ProjectPreview from './ProjectPreview';
import {
  ActionLink,
  CardActions,
  CardBody,
  CardDesc,
  CardSubtitle,
  CardTitle,
  CardTop,
  CardYear,
  FilterButton,
  FilterRow,
  PreviewWrap,
  ProjectCard,
  ProjectsGrid,
  Tag,
  TagRow,
} from './ProjectsStyles';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const spotlight = useSpotlight();

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <SectionBand id="work">
      <Container>
        <Reveal variant="blur">
          <SectionHeader>
            <Eyebrow>Selected Work</Eyebrow>
            <SectionTitle>Projects built to learn, ship, and scale</SectionTitle>
            <SectionLead>
              Selected open-source builds across AI automation, Node.js/NestJS backends,
              AWS serverless APIs, enterprise SSO, and cross-platform apps from GitHub.
            </SectionLead>
          </SectionHeader>
        </Reveal>

        <Reveal variant="fade" delay={80}>
          <FilterRow role="tablist" aria-label="Filter projects by category">
            {projectCategories.map((cat) => (
              <FilterButton
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                $active={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </FilterButton>
            ))}
          </FilterRow>
        </Reveal>

        <ProjectsGrid>
          {filteredProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              variant="up"
              delay={(idx % 2) * 90}
              fullWidth
            >
              <ProjectCard {...spotlight}>
                <PreviewWrap>
                  {project.previewImage ? (
                    <img
                      src={project.previewImage}
                      alt={`${project.title} preview screenshot`}
                    />
                  ) : (
                    <ProjectPreview
                      theme={project.theme}
                      title={project.title}
                      subtitle={project.category}
                    />
                  )}
                </PreviewWrap>

                <CardBody>
                  <CardTop>
                    <CardTitle>{project.title}</CardTitle>
                    <CardYear>{project.year}</CardYear>
                  </CardTop>
                  <CardSubtitle>{project.subtitle}</CardSubtitle>
                  <CardDesc>{project.description}</CardDesc>

                  <TagRow>
                    {project.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </TagRow>

                  <CardActions>
                    {project.live && (
                      <ActionLink
                        $primary
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live demo
                        <FiArrowUpRight size={15} />
                      </ActionLink>
                    )}
                    <ActionLink
                      href={project.source}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiGithub size={15} />
                      Source code
                    </ActionLink>
                  </CardActions>
                </CardBody>
              </ProjectCard>
            </Reveal>
          ))}
        </ProjectsGrid>
      </Container>
    </SectionBand>
  );
}

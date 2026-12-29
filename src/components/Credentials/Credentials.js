import React from 'react';
import { FiAward, FiBookOpen } from 'react-icons/fi';
import { certifications, education } from '../../data/profile';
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
  CertIssuer,
  CertList,
  CertRow,
  CertTitle,
  EduList,
  EduLogo,
  EduPeriod,
  EduRow,
  EduSub,
  EduTitle,
  PanelCard,
  PanelHeading,
  TwoColGrid,
} from './CredentialsStyles';

export default function Credentials() {
  return (
    <SectionBand id="credentials" $surface>
      <Container>
        <Reveal variant="blur">
          <SectionHeader>
            <Eyebrow>Education &amp; Certifications</Eyebrow>
            <SectionTitle>Academic foundation &amp; continuous learning</SectionTitle>
            <SectionLead>
              Computer Engineering degree paired with certifications in Node.js, Python,
              machine learning, and AI agents.
            </SectionLead>
          </SectionHeader>
        </Reveal>

        <TwoColGrid>
          <Reveal variant="up" delay={60} fullWidth>
            <PanelCard>
              <PanelHeading>
                <FiBookOpen size={18} />
                Education
              </PanelHeading>
              <EduList>
                {education.map((edu) => (
                  <EduRow key={edu.institution}>
                    <EduLogo>
                      {edu.logo ? (
                        <img src={edu.logo} alt={`${edu.institution} crest`} />
                      ) : (
                        <span aria-hidden="true">{edu.monogram}</span>
                      )}
                    </EduLogo>
                    <div>
                      <EduTitle>{edu.institution}</EduTitle>
                      <EduSub>{edu.degree}</EduSub>
                      <EduPeriod>{edu.period}</EduPeriod>
                    </div>
                  </EduRow>
                ))}
              </EduList>
            </PanelCard>
          </Reveal>

          <Reveal variant="up" delay={140} fullWidth>
            <PanelCard>
              <PanelHeading>
                <FiAward size={18} />
                Certifications
              </PanelHeading>
              <CertList>
                {certifications.map((cert) => (
                  <CertRow key={cert.title}>
                    <CertTitle>{cert.title}</CertTitle>
                    <CertIssuer>{cert.issuer}</CertIssuer>
                  </CertRow>
                ))}
              </CertList>
            </PanelCard>
          </Reveal>
        </TwoColGrid>
      </Container>
    </SectionBand>
  );
}

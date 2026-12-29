import React from 'react';
import { FiChevronDown, FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { profile } from '../../data/profile';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import {
  AmbientAura,
  BackdropImage,
  BottomRow,
  EdgeVignette,
  HeroSection,
  ScrollCue,
  SocialCircle,
  SocialCircleRow,
  SrOnly,
} from './HeroStyles';

export default function Hero() {
  const { scrollY } = useScrollProgress();
  const parallax = Math.min(82, scrollY * 0.16);
  const hideCue = scrollY > 70;

  return (
    <HeroSection id="top">
      <SrOnly>
        {profile.name} — {profile.roleLineOne}, {profile.roleLineTwo}
      </SrOnly>

      <BackdropImage
        src="/images/hero-sayak-clean.jpg?v=2"
        alt="Sayak Bhattacharya portfolio hero portrait"
        $offset={parallax}
      />
      <AmbientAura aria-hidden="true" />
      <EdgeVignette aria-hidden="true" />

      <BottomRow>
        <SocialCircleRow aria-label="Social links">
          <SocialCircle
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            $delay={120}
          >
            <FiGithub size={17} />
          </SocialCircle>
          <SocialCircle
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            $delay={190}
          >
            <FiLinkedin size={17} />
          </SocialCircle>
          <SocialCircle
            href={profile.socials.email}
            aria-label="Email"
            title={profile.email}
            $delay={260}
          >
            <FiMail size={17} />
          </SocialCircle>
          <SocialCircle
            href={profile.socials.phone}
            aria-label="Phone"
            title={profile.phone}
            $delay={330}
          >
            <FiPhone size={16} />
          </SocialCircle>
        </SocialCircleRow>

        <ScrollCue href="#about" $hidden={hideCue} aria-label="Scroll down">
          <FiChevronDown size={18} />
        </ScrollCue>
      </BottomRow>
    </HeroSection>
  );
}

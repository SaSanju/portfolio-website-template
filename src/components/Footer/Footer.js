import React, { useEffect, useState } from 'react';
import { FiArrowUpRight, FiMail, FiPhone } from 'react-icons/fi';
import { profile } from '../../data/profile';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import {
  ActionsRow,
  BottomBar,
  CameraDot,
  FooterBand,
  LaptopBase,
  LaptopLid,
  LaptopScreen,
  LaptopStage,
  PillLink,
  ScreenEmail,
  ScreenHeading,
  ScreenInner,
  SocialRow,
  TypingCursor,
} from './FooterStyles';

const HEADLINE = "Let's build something crazier.";

export default function Footer() {
  const [stageRef, isOpen] = useScrollReveal({
    threshold: 0.3,
    rootMargin: '0px 0px -40px 0px',
    once: true,
  });

  const [typedCount, setTypedCount] = useState(0);
  const [doneTyping, setDoneTyping] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setTypedCount(HEADLINE.length);
      setDoneTyping(true);
      return;
    }

    let intervalId = null;
    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setTypedCount((prev) => {
          if (prev + 1 >= HEADLINE.length) {
            window.clearInterval(intervalId);
            setDoneTyping(true);
            return HEADLINE.length;
          }
          return prev + 1;
        });
      }, 52);
    }, 620);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [isOpen]);

  const displayedText = HEADLINE.slice(0, typedCount);

  return (
    <FooterBand id="contact">
      <div ref={stageRef}>
        <LaptopStage aria-label="Let's build something crazier laptop mockup">
          <LaptopLid $open={isOpen}>
            <CameraDot aria-hidden="true" />
            <LaptopScreen>
              <ScreenInner $open={isOpen}>
                <ScreenHeading aria-label={HEADLINE}>
                  <span>
                    {displayedText}
                    <TypingCursor $show={isOpen && !doneTyping} aria-hidden="true" />
                  </span>
                </ScreenHeading>
                <ScreenEmail
                  href={profile.socials.email}
                  $visible={doneTyping}
                >
                  {profile.email}
                </ScreenEmail>
              </ScreenInner>
            </LaptopScreen>
          </LaptopLid>
          <LaptopBase aria-hidden="true" />
        </LaptopStage>

        <ActionsRow $visible={isOpen}>
          <PillLink $primary href={profile.socials.email}>
            <FiMail size={15} />
            Say hello
          </PillLink>
          <PillLink href={profile.socials.phone}>
            <FiPhone size={14} />
            {profile.phone}
          </PillLink>
          <PillLink
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
            <FiArrowUpRight size={14} />
          </PillLink>
        </ActionsRow>
      </div>

      <BottomBar>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <SocialRow>
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.socials.email}>Email</a>
        </SocialRow>
      </BottomBar>
    </FooterBand>
  );
}

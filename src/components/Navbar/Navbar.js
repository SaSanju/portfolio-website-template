import React, { useEffect, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { profile } from '../../data/profile';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import {
  Brand,
  BrandDot,
  NavCta,
  NavLinkItem,
  NavLinks,
  NavPill,
  NavWrapper,
  ProgressBar,
  ProgressTrack,
} from './NavbarStyles';

export default function Navbar() {
  const { scrollY, progress } = useScrollProgress();
  const [heroThreshold, setHeroThreshold] = useState(520);

  useEffect(() => {
    const update = () => setHeroThreshold(Math.max(360, window.innerHeight * 0.72));
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  const overHero = scrollY < heroThreshold;

  return (
    <>
      <ProgressTrack aria-hidden="true">
        <ProgressBar $progress={progress} />
      </ProgressTrack>

      <NavWrapper>
        <NavPill $overHero={overHero} aria-label="Primary navigation">
          <Brand href="#top" $overHero={overHero}>
            <BrandDot $overHero={overHero} />
            {profile.shortName}
          </Brand>

          <NavLinks>
            {profile.navLinks.map((link) => (
              <li key={link.href}>
                <NavLinkItem href={link.href} $overHero={overHero}>
                  {link.label}
                </NavLinkItem>
              </li>
            ))}
          </NavLinks>

          <NavCta
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            $overHero={overHero}
          >
            GitHub
            <FiArrowUpRight size={14} />
          </NavCta>
        </NavPill>
      </NavWrapper>
    </>
  );
}

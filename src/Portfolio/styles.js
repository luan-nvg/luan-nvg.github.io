import styled, { css, keyframes } from "styled-components"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { theme } from "../styles/theme"

const { colors, fonts, gradient, layout, radius, shadow } = theme

const float = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(30px, -25px, 0) scale(1.08); }
`

const bob = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.55); }
  70% { box-shadow: 0 0 0 9px rgba(16, 185, 129, 0); }
  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
`

const spin = keyframes`
  to { transform: rotate(360deg); }
`

const reducedMotion = css`
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Page = styled.div`
  overflow-x: hidden;
`

export const GradientText = styled.span`
  background: ${gradient.text};
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`

/* ---------- Hero ---------- */

export const Hero = styled.section`
  position: relative;
  padding: 4.5rem 1.5rem 3rem;
  min-height: calc(100vh - ${layout.navHeight});
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    min-height: auto;
    padding: 3rem 1.25rem 2.5rem;
  }
`

export const HeroBg = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
`

export const Blob = styled.div`
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.55;
  animation: ${float} 14s ease-in-out infinite;
  ${reducedMotion}

  ${({ $variant }) =>
    $variant === "violet"
      ? css`
          width: 520px;
          height: 520px;
          top: -120px;
          right: -80px;
          background: radial-gradient(circle, ${colors.blobViolet}, transparent 70%);
        `
      : css`
          width: 460px;
          height: 460px;
          bottom: -160px;
          left: -120px;
          background: radial-gradient(circle, ${colors.blobCyan}, transparent 70%);
          animation-delay: -6s;
        `}
`

export const HeroGrid = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(${colors.gridLine} 1px, transparent 1px),
    linear-gradient(90deg, ${colors.gridLine} 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 100%);
`

export const HeroInner = styled.div`
  position: relative;
  max-width: ${layout.maxWidth};
  margin: 0 auto;
  width: 100%;
`

export const HeroSplit = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(260px, 380px);
  align-items: center;
  gap: clamp(2rem, 5vw, 4.5rem);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`

export const HeroContent = styled(motion.div)`
  min-width: 0;
`

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 1rem;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  color: ${colors.successText};
  font-size: 0.8rem;
  font-weight: 600;
`

export const StatusDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${colors.success};
  animation: ${pulse} 2s infinite;
  ${reducedMotion}
`

export const HeroTag = styled.p`
  margin: 0 0 0.75rem;
  font-family: ${fonts.display};
  font-size: clamp(1rem, 2vw, 1.2rem);
  font-weight: 500;
  letter-spacing: 0.01em;
  color: ${colors.muted};
`

export const HeroTitle = styled.h1`
  margin: 0 0 1.25rem;
  font-family: ${fonts.display};
  font-size: clamp(2.8rem, 7vw, 5.2rem);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.04em;
  color: ${colors.dark};
`

export const HeroSubtitle = styled.p`
  margin: 0 0 2rem;
  max-width: 36rem;
  font-size: 1.1rem;
  line-height: 1.7;
  color: ${colors.muted};
`

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
`

export const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.9rem 1.5rem;
  border-radius: 999px;
  background: ${gradient.accent};
  background-size: 160% 100%;
  color: #fff;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  box-shadow: ${shadow.glow};
  transition: background-position 0.4s, transform 0.2s, box-shadow 0.2s;

  &:hover {
    background-position: 100% 0;
    transform: translateY(-2px);
    box-shadow: ${shadow.glowStrong};
  }
`

export const GhostBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.9rem 1.5rem;
  border-radius: 999px;
  border: 1px solid ${colors.borderStrong};
  background: ${colors.tint};
  color: ${colors.dark};
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: border-color 0.2s, background 0.2s;

  &:hover {
    border-color: ${colors.accent};
    background: ${colors.accentLight};
  }
`

export const IconBtn = styled.a`
  display: inline-grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid ${colors.border};
  background: ${colors.tint};
  color: ${colors.muted};
  font-size: 1.15rem;
  transition: color 0.2s, border-color 0.2s, transform 0.2s;

  &:hover {
    color: ${colors.dark};
    border-color: ${colors.borderStrong};
    transform: translateY(-2px);
  }
`

export const HeroVisual = styled(motion.div)`
  position: relative;
  display: flex;
  justify-content: center;

  @media (max-width: 900px) {
    order: -1;
    max-width: 300px;
    margin: 0 auto;
  }
`

export const HeroPhotoFrame = styled.div`
  position: relative;
  width: 100%;
  max-width: 380px;
  padding: 4px;
  border-radius: 36px;
  isolation: isolate;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: -60%;
    z-index: -1;
    background: conic-gradient(from 0deg, ${colors.accent}, ${colors.cyan}, #5b8cff, ${colors.accent});
    animation: ${spin} 8s linear infinite;
    ${reducedMotion}
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -2;
    border-radius: inherit;
    box-shadow: ${shadow.glowStrong};
  }
`

export const HeroPhoto = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center top;
  border-radius: 32px;
  background: ${colors.surface};
`

export const FloatingChip = styled.div`
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding: 0.7rem 1rem;
  border-radius: ${radius.md};
  background: ${colors.glass};
  border: 1px solid ${colors.borderStrong};
  backdrop-filter: blur(14px);
  box-shadow: ${shadow.card};
  animation: ${bob} 5s ease-in-out infinite;
  ${reducedMotion}

  strong {
    font-size: 0.85rem;
    color: ${colors.dark};
  }

  span {
    font-size: 0.75rem;
    color: ${colors.muted};
  }

  ${({ $pos }) =>
    $pos === "top"
      ? css`
          top: 8%;
          left: -12%;
        `
      : css`
          bottom: 8%;
          right: -10%;
          animation-delay: -2.5s;
        `}

  @media (max-width: 900px) {
    ${({ $pos }) =>
      $pos === "top"
        ? css`
            left: -18%;
          `
        : css`
            right: -18%;
          `}
  }

  @media (max-width: 480px) {
    display: none;
  }
`

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin-top: clamp(2.5rem, 6vw, 4rem);
  border-radius: ${radius.lg};
  overflow: hidden;
  background: ${colors.border};
  border: 1px solid ${colors.border};

  @media (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const StatCard = styled(motion.div)`
  padding: 1.35rem 1.4rem;
  background: ${colors.glassStrong};
  backdrop-filter: blur(10px);
`

export const StatValue = styled.strong`
  display: block;
  margin-bottom: 0.3rem;
  font-family: ${fonts.display};
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  background: ${gradient.text};
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`

export const StatLabel = styled.span`
  font-size: 0.82rem;
  line-height: 1.4;
  color: ${colors.muted};
`

export const ScrollHint = styled.a`
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  margin: 2.5rem auto 0;
  border-radius: 50%;
  border: 1px solid ${colors.border};
  color: ${colors.muted};
  animation: ${bob} 2.6s ease-in-out infinite;
  ${reducedMotion}

  &:hover {
    color: ${colors.dark};
  }

  @media (max-width: 768px) {
    display: none;
  }
`

/* ---------- Company strip ---------- */

export const CompanyStrip = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1rem 2rem;
  padding: 1.75rem 1.5rem;
  border-top: 1px solid ${colors.border};
  border-bottom: 1px solid ${colors.border};
  background: ${colors.tint};
`

export const CompanyLabel = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${colors.muted};
`

export const CompanyList = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem 2rem;
`

export const CompanyName = styled.span`
  font-family: ${fonts.display};
  font-size: 1.05rem;
  font-weight: 600;
  color: ${colors.company};
  transition: color 0.2s;

  &:hover {
    color: ${colors.dark};
  }
`

/* ---------- Sections ---------- */

export const Section = styled.section`
  position: relative;
  padding: clamp(4rem, 9vw, 6.5rem) 1.5rem;

  @media (max-width: 768px) {
    padding-inline: 1.25rem;
  }
`

export const SectionInner = styled.div`
  max-width: ${layout.maxWidth};
  margin: 0 auto;
`

export const SectionHead = styled(motion.div)`
  margin-bottom: 3rem;
  max-width: 40rem;
`

export const SectionTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.9rem;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${colors.accent};

  span {
    font-family: ${fonts.display};
    color: ${colors.cyan};
  }

  &::after {
    content: "";
    width: 40px;
    height: 1px;
    background: ${gradient.accent};
  }
`

export const SectionTitle = styled.h2`
  margin: 0 0 0.9rem;
  font-family: ${fonts.display};
  font-size: clamp(2rem, 4.2vw, 3rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: ${colors.dark};
`

export const SectionLead = styled.p`
  margin: 0;
  color: ${colors.muted};
  line-height: 1.7;
  font-size: 1.02rem;
`

/* ---------- About ---------- */

export const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

export const AboutBody = styled(motion.div)`
  min-width: 0;
`

export const AboutText = styled.p`
  margin: 0 0 1.25rem;
  font-size: 1.04rem;
  line-height: 1.8;
  color: ${colors.muted};
`

export const Timeline = styled.ol`
  position: relative;
  margin: 1.75rem 0 0;
  padding: 0 0 0 1.5rem;
  list-style: none;

  &::before {
    content: "";
    position: absolute;
    top: 0.45rem;
    bottom: 0.45rem;
    left: 0.3rem;
    width: 2px;
    border-radius: 2px;
    background: ${gradient.accent};
    opacity: 0.5;
  }
`

export const TimelineItem = styled.li`
  position: relative;
  display: grid;
  grid-template-columns: 7.5rem minmax(0, 1fr);
  gap: 1rem;
  padding: 0.7rem 0;

  &::before {
    content: "";
    position: absolute;
    top: 1.05rem;
    left: calc(-1.5rem + 0.3rem - 4px);
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${colors.bg};
    border: 2px solid ${colors.accent};
  }

  &:first-child::before {
    background: ${colors.accent};
    box-shadow: 0 0 0 4px ${colors.accentLight};
  }

  & + & {
    border-top: 1px solid ${colors.border};
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
    gap: 0.15rem;
  }
`

export const TimelinePeriod = styled.span`
  padding-top: 0.15rem;
  font-family: ${fonts.display};
  font-size: 0.85rem;
  font-weight: 600;
  color: ${colors.cyan};
  white-space: nowrap;
`

export const TimelineCompany = styled.strong`
  display: block;
  font-family: ${fonts.display};
  font-size: 1.02rem;
  font-weight: 600;
  color: ${colors.dark};
`

export const TimelineEmployer = styled.span`
  margin-left: 0.5rem;
  padding: 0.1rem 0.5rem;
  border-radius: 999px;
  border: 1px solid ${colors.border};
  background: ${colors.tint};
  font-family: ${fonts.body};
  font-size: 0.72rem;
  font-weight: 500;
  color: ${colors.muted};
  vertical-align: 2px;
`

export const TimelineRole = styled.span`
  font-size: 0.88rem;
  color: ${colors.muted};
`

export const SkillList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 1.75rem;
`

export const SkillChip = styled.span`
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  background: ${colors.tint};
  border: 1px solid ${colors.border};
  color: ${colors.dark};
  font-size: 0.84rem;
  font-weight: 500;
  transition: border-color 0.2s, background 0.2s;

  &:hover {
    border-color: ${colors.accent};
    background: ${colors.accentLight};
  }
`

export const HighlightList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

export const HighlightCard = styled(motion.div)`
  display: flex;
  gap: 1rem;
  padding: 1.25rem 1.35rem;
  border-radius: ${radius.lg};
  background: ${colors.surface};
  box-shadow: ${shadow.card};
  border: 1px solid ${colors.border};
  transition: border-color 0.25s, transform 0.25s;

  &:hover {
    border-color: ${colors.accentBorder};
    transform: translateX(4px);
  }
`

export const HighlightIcon = styled.div`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: ${radius.sm};
  background: ${gradient.accent};
  color: #fff;
  font-size: 1.1rem;
  box-shadow: ${shadow.glow};
`

export const HighlightTitle = styled.h3`
  margin: 0 0 0.25rem;
  font-family: ${fonts.display};
  font-size: 1.02rem;
  font-weight: 600;
  color: ${colors.dark};
`

export const HighlightText = styled.p`
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: ${colors.muted};
`

/* ---------- Projects ---------- */

export const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`

export const ProjectCard = styled(motion.article)`
  position: relative;
  border-radius: ${radius.lg};
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  box-shadow: ${shadow.card};
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;

  &:hover {
    transform: translateY(-6px);
    box-shadow: ${shadow.cardHover};
    border-color: ${colors.accentBorder};
  }
`

export const CardLink = styled(Link)`
  display: flex;
  flex-direction: column;
  height: 100%;
  color: inherit;
  text-decoration: none;
`

export const ProjectImageWrap = styled.div`
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background:
    radial-gradient(circle at 30% 20%, ${colors.accentLight}, transparent 60%),
    radial-gradient(circle at 80% 90%, ${colors.tintStrong}, transparent 60%),
    ${colors.surfaceAlt};
  border-bottom: 1px solid ${colors.border};

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 60%, rgba(10, 12, 20, 0.18));
    pointer-events: none;
  }
`

export const ProjectImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: ${({ $fit }) => $fit ?? "cover"};
  object-position: ${({ $fit }) => ($fit === "contain" ? "center" : "top center")};
  padding: ${({ $fit }) => ($fit === "contain" ? "0.75rem" : "0")};
  transition: transform 0.5s ease;

  ${ProjectCard}:hover & {
    transform: scale(1.04);
  }
`

export const ProjectIndex = styled.span`
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  z-index: 1;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  background: ${colors.glass};
  border: 1px solid ${colors.borderStrong};
  backdrop-filter: blur(8px);
  font-family: ${fonts.display};
  font-size: 0.75rem;
  font-weight: 600;
  color: ${colors.dark};
`

export const ProjectBody = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.65rem;
  padding: 1.35rem 1.4rem 1.4rem;
`

export const ProjectKicker = styled.span`
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${colors.cyan};
`

export const ProjectTitle = styled.h3`
  margin: 0;
  font-family: ${fonts.display};
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${colors.dark};
`

export const ProjectDesc = styled.p`
  margin: 0;
  flex: 1;
  font-size: 0.92rem;
  line-height: 1.6;
  color: ${colors.muted};
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
`

export const MetricList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`

export const Metric = styled.span`
  padding: 0.3rem 0.65rem;
  border-radius: 999px;
  background: ${colors.accentLight};
  border: 1px solid ${colors.accentBorder};
  color: ${colors.accentText};
  font-size: 0.76rem;
  font-weight: 600;
`

export const ProjectLink = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.35rem;
  color: ${colors.dark};
  font-size: 0.9rem;
  font-weight: 600;

  svg {
    transition: transform 0.25s;
  }

  ${ProjectCard}:hover & svg {
    transform: translateX(4px);
  }
`

/* ---------- Contact ---------- */

export const ContactPanel = styled(motion.div)`
  position: relative;
  overflow: hidden;
  padding: clamp(2rem, 5vw, 3.5rem);
  border-radius: ${radius.xl};
  background: linear-gradient(160deg, ${colors.accentLight}, transparent 65%),
    ${colors.surface};
  border: 1px solid ${colors.accentBorder};
  box-shadow: ${shadow.card};
`

export const ContactGlow = styled.div`
  position: absolute;
  top: -40%;
  right: -10%;
  width: 420px;
  height: 420px;
  border-radius: 50%;
  background: radial-gradient(circle, ${colors.blobViolet}, transparent 70%);
  filter: blur(60px);
  pointer-events: none;
`

export const ContactHead = styled.div`
  position: relative;
  max-width: 40rem;
  margin-bottom: 2rem;
`

export const ContactTitle = styled.h2`
  margin: 0 0 0.9rem;
  font-family: ${fonts.display};
  font-size: clamp(2rem, 4.5vw, 3.2rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: ${colors.dark};
`

export const ContactActions = styled.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
`

export const ToastWrap = styled.div`
  position: relative;
  display: inline-block;
  max-width: 100%;
`

export const EmailButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  max-width: 100%;
  padding: 1rem 1.4rem;
  border-radius: 999px;
  border: none;
  background: ${gradient.accent};
  color: #fff;
  font-family: ${fonts.body};
  font-size: clamp(0.95rem, 2.4vw, 1.1rem);
  font-weight: 600;
  cursor: pointer;
  box-shadow: ${shadow.glow};
  transition: transform 0.2s, box-shadow 0.2s;

  span:first-of-type {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${shadow.glowStrong};
  }
`

export const EmailHint = styled.span`
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
`

export const ContactGrid = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
`

export const ContactCard = styled(motion.a)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.1rem 1.25rem;
  border-radius: ${radius.md};
  background: ${colors.glass};
  border: 1px solid ${colors.border};
  text-decoration: none;
  color: ${colors.dark};
  transition: border-color 0.2s, transform 0.2s, background 0.2s;

  &:hover {
    border-color: ${colors.accentBorder};
    background: ${colors.glassStrong};
    transform: translateY(-2px);
  }
`

export const ContactIcon = styled.div`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: ${radius.sm};
  background: ${colors.accentLight};
  color: ${colors.accent};
  font-size: 1.15rem;
`

export const ContactMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
`

export const ContactLabel = styled.span`
  font-size: 0.74rem;
  font-weight: 600;
  color: ${colors.muted};
  text-transform: uppercase;
  letter-spacing: 0.06em;
`

export const ContactValue = styled.span`
  font-size: 0.95rem;
  font-weight: 500;
  word-break: break-word;
`

export const Toast = styled(motion.div)`
  position: absolute;
  bottom: calc(100% + 10px);
  left: 1rem;
  background: ${colors.success};
  color: #fff;
  padding: 0.55rem 1rem;
  border-radius: ${radius.sm};
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 8px 24px rgba(16, 185, 129, 0.3);
`

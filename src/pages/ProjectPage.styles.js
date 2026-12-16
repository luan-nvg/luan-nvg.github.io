import styled from "styled-components"
import { Link } from "react-router-dom"
import { theme } from "../styles/theme"

const { colors, fonts, gradient, layout, radius, shadow } = theme

export const Page = styled.div`
  position: relative;
  padding: 2rem 1.5rem 5rem;
  background:
    radial-gradient(ellipse 60% 40% at 85% 0%, ${colors.blobViolet}, transparent 70%),
    radial-gradient(ellipse 40% 30% at 0% 20%, ${colors.blobCyan}, transparent 70%);

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem 3rem;
  }
`

export const Inner = styled.div`
  max-width: ${layout.maxWidth};
  margin: 0 auto;
`

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 2rem;
  color: ${colors.muted};
  font-size: 0.9rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;

  &:hover {
    color: ${colors.accent};
  }
`

export const Header = styled.header`
  margin-bottom: 2.75rem;
  max-width: 46rem;
`

export const Tag = styled.span`
  display: inline-block;
  margin-bottom: 1rem;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  background: ${colors.accentLight};
  border: 1px solid ${colors.accentBorder};
  color: ${colors.accentText};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`

export const Title = styled.h1`
  margin: 0 0 1.1rem;
  font-family: ${fonts.display};
  font-size: clamp(2.2rem, 5.5vw, 3.6rem);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.035em;
  color: ${colors.dark};
`

export const Description = styled.p`
  margin: 0;
  font-size: 1.05rem;
  line-height: 1.7;
  color: ${colors.muted};
`

export const CaseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin-bottom: 2.5rem;
`

export const CaseStep = styled.section`
  padding: 1.4rem 1.5rem;
  border-radius: ${radius.lg};
  background: ${colors.surface};
  box-shadow: ${shadow.card};
  border: 1px solid ${colors.border};
  transition: border-color 0.25s;

  &:hover {
    border-color: ${colors.accentBorder};
  }
`

export const CaseStepTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin: 0 0 0.85rem;
  font-family: ${fonts.display};
  font-size: 1.05rem;
  font-weight: 600;
  color: ${colors.dark};

  span {
    display: inline-grid;
    place-items: center;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: 999px;
    background: ${gradient.accent};
    color: #fff;
    font-size: 0.8rem;
    box-shadow: ${shadow.glow};
  }
`

export const CaseText = styled.p`
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: ${colors.muted};
`

export const CaseList = styled.ul`
  margin: 0;
  padding-left: 1.1rem;
  font-size: 0.95rem;
  line-height: 1.6;
  color: ${colors.muted};

  li + li {
    margin-top: 0.35rem;
  }
`

export const CaseChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`

export const CaseChip = styled.span`
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  background: ${colors.accentLight};
  border: 1px solid ${colors.accentBorder};
  color: ${colors.accentText};
  font-size: 0.82rem;
  font-weight: 600;
`

export const Block = styled.section`
  margin-bottom: 2.5rem;
  padding: 1.5rem;
  border-radius: ${radius.lg};
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  box-shadow: ${shadow.card};
`

export const BlockTitle = styled.h2`
  margin: 0 0 1.25rem;
  font-family: ${fonts.display};
  font-size: 1.1rem;
  font-weight: 600;
  color: ${colors.dark};
`

export const MediaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
`

export const ImageItem = styled.button`
  min-height: 220px;
  padding: 0.5rem;
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  background: ${colors.surfaceAlt};
  overflow: hidden;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;

  img {
    width: 100%;
    height: auto;
    max-height: 420px;
    object-fit: contain;
    display: block;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-2px);
    border-color: ${colors.accentBorder};
    box-shadow: ${shadow.card};
  }
`

export const MediaItem = styled.button`
  aspect-ratio: ${({ $short }) => ($short ? "9 / 16" : "16 / 10")};
  max-width: ${({ $short }) => ($short ? "220px" : "none")};
  padding: 0;
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  background: #000;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;

  &:hover {
    transform: translateY(-2px);
    border-color: ${colors.accentBorder};
    box-shadow: ${shadow.card};
  }
`

export const VideoPreview = styled.div`
  position: relative;
  width: 100%;
  height: 100%;

  img,
  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`

export const PlayBadge = styled.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #fff;
  background: rgba(0, 0, 0, 0.35);
  pointer-events: none;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`

export const ActionBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.75rem 1.2rem;
  border-radius: 999px;
  background: ${gradient.accent};
  color: #fff;
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px ${colors.accentBorder};
  }
`

export const ActionGhost = styled.a`
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 1.2rem;
  border-radius: 999px;
  border: 1px solid ${colors.borderStrong};
  background: ${colors.tint};
  color: ${colors.dark};
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${colors.accent};
    color: ${colors.accent};
  }
`

export const Modal = styled.div`
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(5, 6, 12, 0.9);
  backdrop-filter: blur(4px);
`

export const ModalContent = styled.div`
  max-width: min(960px, 100%);
  max-height: 90vh;
  border-radius: ${radius.md};
  overflow: hidden;
  background: #000;

  img,
  iframe,
  video {
    max-width: 100%;
    max-height: 90vh;
    object-fit: contain;
    display: block;
    margin: 0 auto;
    vertical-align: middle;
  }
`

export const NotFound = styled.p`
  margin: 0 0 1rem;
  color: ${colors.muted};
`

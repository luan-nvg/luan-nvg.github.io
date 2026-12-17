import { useState } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { FaGithub, FaLinkedin, FaMoon, FaSun, FaFileDownload } from "react-icons/fa"
import * as S from "./styles"
import { useTheme } from "../../hooks/useTheme"
import { RESUME_FILENAME, RESUME_URL } from "../../resume"

const NAV_ITEMS = [
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" }
]

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark"
  return (
    <S.ThemeButton
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Usar tema claro" : "Usar tema escuro"}
      title={isDark ? "Tema claro" : "Tema escuro"}
    >
      {isDark ? <FaSun /> : <FaMoon />}
    </S.ThemeButton>
  )
}

export default function PageLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const isHome = location.pathname === "/"

  const navHref = (sectionId) => (isHome ? `#${sectionId}` : `/#${sectionId}`)

  const closeMenu = () => setMenuOpen(false)

  // O Link do React Router só troca a URL: não rola até a seção.
  // Na home, fecha o menu e rola depois que o painel some (senão a página "pula").
  const goToSection = (event, sectionId) => {
    closeMenu()
    if (!isHome) return
    event.preventDefault()
    window.history.pushState(null, "", `#${sectionId}`)
    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  }

  return (
    <S.Root>
      <S.Nav>
        <S.NavInner>
          <S.Brand to="/" onClick={closeMenu}>
            Luan Cerqueira
          </S.Brand>

          <S.NavLinks>
            {NAV_ITEMS.map((item) => (
              <S.NavLink
                key={item.id}
                to={navHref(item.id)}
                onClick={(event) => goToSection(event, item.id)}
              >
                {item.label}
              </S.NavLink>
            ))}
            <S.NavExternal
              href="https://github.com/luan-nvg"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
              GitHub
            </S.NavExternal>
            <S.NavExternal href={RESUME_URL} download={RESUME_FILENAME}>
              <FaFileDownload />
              Currículo
            </S.NavExternal>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <S.NavCta
              href="https://www.linkedin.com/in/luanscerqueira/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
              LinkedIn
            </S.NavCta>
          </S.NavLinks>

          <S.MobileActions>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <S.MenuButton
              type="button"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </S.MenuButton>
          </S.MobileActions>
        </S.NavInner>

        {menuOpen && (
          <S.MobilePanel>
            {NAV_ITEMS.map((item) => (
              <S.MobileLink
                key={item.id}
                to={navHref(item.id)}
                onClick={(event) => goToSection(event, item.id)}
              >
                {item.label}
              </S.MobileLink>
            ))}
            <S.MobileExternal
              href="https://github.com/luan-nvg"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              GitHub
            </S.MobileExternal>
            <S.MobileExternal href={RESUME_URL} download={RESUME_FILENAME} onClick={closeMenu}>
              Baixar currículo
            </S.MobileExternal>
            <S.MobileCta
              href="https://www.linkedin.com/in/luanscerqueira/"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              LinkedIn
            </S.MobileCta>
          </S.MobilePanel>
        )}
      </S.Nav>

      <S.Main>
        <Outlet />
      </S.Main>

      <S.Footer>
        <S.FooterInner>
          <p>© {new Date().getFullYear()} Luan Cerqueira · Desenvolvedor Full Stack Sênior</p>
          <S.FooterLinks>
            <a href="mailto:luan.dev97@gmail.com">luan.dev97@gmail.com</a>
            <a href={RESUME_URL} download={RESUME_FILENAME}>
              Currículo
            </a>
            <a href="https://github.com/luan-nvg" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/luanscerqueira/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </S.FooterLinks>
        </S.FooterInner>
      </S.Footer>
    </S.Root>
  )
}

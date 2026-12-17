import { useEffect, useState } from "react"
import { AnimatePresence } from "framer-motion"
import {
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaArrowRight,
  FaArrowDown,
  FaGraduationCap,
  FaRobot,
  FaUsers,
  FaFileDownload
} from "react-icons/fa"
import * as S from "./styles"
import { asset } from "../asset"
import { RESUME_FILENAME, RESUME_URL } from "../resume"

const SKILLS = [
  "Agentes de IA",
  "Multiagentes",
  "Python",
  "LangChain",
  "RAG",
  "LLMs (Gemini, OpenAI, Claude)",
  "n8n",
  "Google Cloud",
  "React",
  "React Native",
  "Next.js",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "Docker",
  "APIs REST",
  "IoT"
]

const COMPANIES = [
  "Magazine Luiza",
  "Banco do Brasil",
  "Capgemini",
  "Intelbras",
  "Redgtech",
  "MoneyPag",
  "Banco Original"
]

const CAREER = [
  {
    period: "2025 – hoje",
    company: "Magalu",
    employer: "Tecla T",
    role: "Desenvolvedor Full Stack Sênior · Next.js"
  },
  {
    period: "2022 – 2025",
    company: "Intelbras",
    employer: "Citeb",
    role: "Desenvolvedor Front-end Sênior · React"
  },
  {
    period: "2020 – 2022",
    company: "Banco do Brasil",
    employer: "Capgemini",
    role: "Desenvolvedor Front-end Sênior · React Native e React"
  },
  { period: "2017 – 2020", company: "MoneyPag", role: "Desenvolvedor Full Stack Sênior · Node.js" }
]

const STATS = [
  { value: "7", label: "agentes de IA em produção no meu ecossistema" },
  { value: "10+", label: "anos construindo produtos" },
  { value: "20,3 mi", label: "usuários no app do BB (fim de 2021)" },
  { value: "-30%", label: "no tempo de espera com agentes de IA na Redgtech" }
]

const HIGHLIGHTS = [
  {
    icon: <FaRobot />,
    title: "Ecossistema de IA",
    text: "7 agentes em produção: secretária virtual, WhatsApp, CRM, conteúdo para redes, leitura de documentos, casa em 3D e suporte. A Giu atende o escritório Noemille Mota Advocacia."
  },
  {
    icon: <FaRobot />,
    title: "Agentes com resultado",
    text: "Na Redgtech, agentes com n8n e OpenAI cortaram 30% do tempo de espera. Uso Python, LangChain, RAG e rodízio entre provedores de LLM."
  },
  {
    icon: <FaGraduationCap />,
    title: "Pós em IA nos Negócios",
    text: "Concluída na Unifacs, 360 h. No dia a dia uso Claude Code, Gemini, Antigravity e Codex."
  },
  {
    icon: <FaUsers />,
    title: "Liderança",
    text: "Liderei 4 devs juniores na MoneyPag (2019–2020)."
  }
]

const PROJECTS = [
  {
    title: "Noemille Mota Advocacia · Ecossistema de IA",
    tag: "IA · Multiagentes · Python",
    description:
      "Ecossistema com 7 agentes de IA que trabalham sozinhos. A Giu é a assistente virtual do escritório no WhatsApp: atende em áudio, agenda a consulta e envia o link de pagamento.",
    metrics: ["7 agentes em produção", "~280 chamadas/mês", "Vídeo do fluxo"],
    link: "/project/10",
    imageUrl: "/ecossistema-ia.png",
    imageFit: "contain"
  },
  {
    title: "Magazine Luiza · E-commerce",
    tag: "E-commerce · Next.js",
    description:
      "Contribuo no e-commerce com Next.js — performance, SEO e um gerador de templates de componentes que já impactou mais de 500 telas.",
    metrics: ["+500 telas"],
    link: "/project/7",
    imageUrl: "/magalu-site-home-live.png",
    imageFit: "contain"
  },
  {
    title: "Banco do Brasil",
    tag: "Banco · React Native",
    description:
      "Front-end Sênior pela Capgemini: fluxo de boletos DDA no app (React Native), com 20,3 mi de usuários no fim de 2021, e cartões corporativos no Internet Banking (React, Jest).",
    metrics: ["20,3 mi de usuários no app"],
    link: "/project/9",
    imageUrl:
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/16/d5/18/16d518b2-f713-cc1b-4eb4-92b6c8ae829e/10_23_26_BB_PRINCIPAL_iOS69_02.png/392x696bb.jpg",
    imageFit: "contain"
  },
  {
    title: "Intelbras",
    tag: "Embarcado · Design system",
    description:
      "Atuei na interface web embarcada dos roteadores, presente em 1.335 dispositivos, e no design system do Zeus OS — -40% no tempo de novos projetos.",
    metrics: ["1.335 dispositivos", "-40% tempo de projeto"],
    link: "/project/2",
    imageUrl: "/intelbras-card.png"
  },
  {
    title: "Redgtech Automação",
    tag: "IoT · IA",
    description:
      "App IoT (React Native) com ~2.600 usuários e painel web. +150% de faturamento e agentes de IA com n8n + OpenAI que cortaram 30% do tempo de espera.",
    metrics: ["~2.600 usuários", "+150% faturamento", "-30% espera"],
    link: "/project/1",
    imageUrl: "/redgtech-card.png"
  },
  {
    title: "MoneyPag",
    tag: "Fintech · Mobile",
    description:
      "App da fintech com +10 mil usuários. Liderei 4 devs juniores (2019–2020) e migrei um serviço de PHP/Laravel para Node.js.",
    metrics: ["+10 mil usuários", "Liderou 4 devs"],
    link: "/project/6",
    imageUrl: "/moneypag-app.jpg",
    imageFit: "contain"
  },
  {
    title: "Thummi",
    tag: "Saúde · Mobile",
    description:
      "Implementei melhorias no monitoramento oncológico remoto: visualização de dados, relatórios e alertas para pacientes e equipes.",
    link: "/project/3",
    imageUrl: "/thummi-card.png"
  },
  {
    title: "SESI · Pagamentos Cielo",
    tag: "Pagamentos · Mobile",
    description:
      "Criei do zero o app de pagamentos do SESI na Cielo LIO, com publicação na loja da Cielo, OTA pelo Stallion e Sentry com IA via MCP.",
    link: "/project/5",
    imageUrl: "/sesi-maquineta.png",
    imageFit: "contain"
  },
  {
    title: "Prodgius Hub",
    tag: "SaaS · Full stack",
    description:
      "Desenvolvi o Hub de estoque, PDV, Kanban e gestão operacional. React, Node.js e MongoDB, com layout mobile-first.",
    link: "/project/4",
    imageUrl: "/prodgius-hub-landing.png",
    imageFit: "contain"
  },
  {
    title: "Coopera · FCG Edu",
    tag: "Educação · iOS",
    description:
      "Adaptei o site mobile existente para React Native iOS e publiquei na App Store — cadastro e candidatura a vagas entre alunos e empresas de Capim Grosso.",
    link: "/project/8",
    imageUrl: "/coopera-app-home.jpg",
    imageFit: "contain"
  }
]

const CONTACTS = [
  {
    icon: <FaWhatsapp />,
    label: "WhatsApp",
    value: "(71) 9 8543-9973",
    href: "https://wa.me/5571985439973"
  },
  {
    icon: <FaLinkedin />,
    label: "LinkedIn",
    value: "/in/luanscerqueira",
    href: "https://www.linkedin.com/in/luanscerqueira/"
  },
  {
    icon: <FaGithub />,
    label: "GitHub",
    value: "/luan-nvg",
    href: "https://github.com/luan-nvg"
  }
]

const EMAIL = "luan.dev97@gmail.com"

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" }
}

export default function Portfolio() {
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    const hash = window.location.hash.replace("#", "")
    if (!hash) return
    requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" })
    })
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setShowToast(true)
      setTimeout(() => setShowToast(false), 2800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <S.Page>
      <S.Hero id="inicio">
        <S.HeroBg aria-hidden>
          <S.Blob $variant="violet" />
          <S.Blob $variant="cyan" />
        </S.HeroBg>
        <S.HeroGrid aria-hidden />
        <S.HeroInner>
          <S.HeroSplit>
            <S.HeroContent
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <S.StatusBadge>
                <S.StatusDot />
                Aberto a oportunidades
              </S.StatusBadge>
              <S.HeroTag>Engenheiro de IA · Desenvolvedor Full Stack Sênior</S.HeroTag>
              <S.HeroTitle>
                Luan <S.GradientText>Cerqueira</S.GradientText>
              </S.HeroTitle>
              <S.HeroSubtitle>
                Construo agentes de IA que trabalham sozinhos, com Python,
                LangChain e RAG, sobre 10 anos de produtos web, mobile e IoT.
                Hoje mantenho um ecossistema com 7 agentes em produção.
              </S.HeroSubtitle>
              <S.HeroActions>
                <S.PrimaryBtn href="#projetos">
                  Ver projetos <FaArrowRight size={14} />
                </S.PrimaryBtn>
                <S.GhostBtn href={RESUME_URL} download={RESUME_FILENAME}>
                  <FaFileDownload /> Baixar currículo
                </S.GhostBtn>
                <S.IconBtn
                  href="https://github.com/luan-nvg"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </S.IconBtn>
                <S.IconBtn
                  href="https://www.linkedin.com/in/luanscerqueira/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </S.IconBtn>
              </S.HeroActions>
            </S.HeroContent>

            <S.HeroVisual
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <S.HeroPhotoFrame>
                <S.HeroPhoto src={asset("/my-photo.png")} alt="Luan Cerqueira" />
              </S.HeroPhotoFrame>
              <S.FloatingChip $pos="top">
                <strong>Engenheiro de IA</strong>
                <span>Agentes · RAG · LangChain</span>
              </S.FloatingChip>
              <S.FloatingChip $pos="bottom">
                <strong>Full Stack Sênior</strong>
                <span>React · Node.js · Next.js</span>
              </S.FloatingChip>
            </S.HeroVisual>
          </S.HeroSplit>

          <S.StatsRow>
            {STATS.map((stat, index) => (
              <S.StatCard
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 + index * 0.08 }}
              >
                <S.StatValue>{stat.value}</S.StatValue>
                <S.StatLabel>{stat.label}</S.StatLabel>
              </S.StatCard>
            ))}
          </S.StatsRow>

          <S.ScrollHint href="#sobre" aria-label="Rolar para Sobre">
            <FaArrowDown />
          </S.ScrollHint>
        </S.HeroInner>
      </S.Hero>

      <S.CompanyStrip>
        <S.CompanyLabel>Já trabalhei em produtos de</S.CompanyLabel>
        <S.CompanyList>
          {COMPANIES.map((company) => (
            <S.CompanyName key={company}>{company}</S.CompanyName>
          ))}
        </S.CompanyList>
      </S.CompanyStrip>

      <S.Section id="sobre">
        <S.SectionInner>
          <S.SectionHead {...reveal} transition={{ duration: 0.5 }}>
            <S.SectionTag>
              <span>01</span> Sobre
            </S.SectionTag>
            <S.SectionTitle>Quem sou e como trabalho</S.SectionTitle>
            <S.SectionLead>
              Engenharia de IA em cima de uma base sólida de produto: financeiro,
              varejo, saúde e IoT.
            </S.SectionLead>
          </S.SectionHead>

          <S.AboutGrid>
            <S.AboutBody {...reveal} transition={{ duration: 0.5 }}>
              <S.AboutText>
                Sou Engenheiro de IA e Desenvolvedor Full Stack Sênior. Construo
                agentes de IA com Python, LangChain e RAG, e mantenho um
                ecossistema com 7 agentes em produção — entre eles a Giu,
                assistente virtual do escritório Noemille Mota Advocacia.
              </S.AboutText>
              <S.AboutText>
                Antes da IA, foram 10 anos com React, React Native, Node.js e
                MongoDB: e-commerce da Magalu, app do Banco do Brasil usado por
                milhões de pessoas, ecossistema IoT da Redgtech e o Hub da
                Prodgius. Concluí a pós em IA nos Negócios (Unifacs, 360 h).
              </S.AboutText>

              <S.Timeline>
                {CAREER.map((job) => (
                  <S.TimelineItem key={job.company}>
                    <S.TimelinePeriod>{job.period}</S.TimelinePeriod>
                    <div>
                      <S.TimelineCompany>
                        {job.company}
                        {job.employer && (
                          <S.TimelineEmployer title={`Contratado pela ${job.employer}`}>
                            {job.employer}
                          </S.TimelineEmployer>
                        )}
                      </S.TimelineCompany>
                      <S.TimelineRole>{job.role}</S.TimelineRole>
                    </div>
                  </S.TimelineItem>
                ))}
              </S.Timeline>

              <S.SkillList>
                {SKILLS.map((skill) => (
                  <S.SkillChip key={skill}>{skill}</S.SkillChip>
                ))}
              </S.SkillList>
            </S.AboutBody>

            <S.HighlightList>
              {HIGHLIGHTS.map((item, index) => (
                <S.HighlightCard
                  key={item.title}
                  {...reveal}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <S.HighlightIcon>{item.icon}</S.HighlightIcon>
                  <div>
                    <S.HighlightTitle>{item.title}</S.HighlightTitle>
                    <S.HighlightText>{item.text}</S.HighlightText>
                  </div>
                </S.HighlightCard>
              ))}
            </S.HighlightList>
          </S.AboutGrid>
        </S.SectionInner>
      </S.Section>

      <S.Section id="projetos">
        <S.SectionInner>
          <S.SectionHead {...reveal} transition={{ duration: 0.5 }}>
            <S.SectionTag>
              <span>02</span> Portfólio
            </S.SectionTag>
            <S.SectionTitle>Experiências profissionais</S.SectionTitle>
            <S.SectionLead>
              Empresas e produtos em que atuei — minha participação incluiu
              novos fluxos, correções e melhorias em produção, do mobile ao
              back-end.
            </S.SectionLead>
          </S.SectionHead>

          <S.ProjectGrid>
            {PROJECTS.map((project, index) => (
              <S.ProjectCard
                key={project.link}
                {...reveal}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
              >
                <S.CardLink to={project.link}>
                  <S.ProjectImageWrap>
                    <S.ProjectImage
                      src={asset(project.imageUrl)}
                      alt={project.title}
                      $fit={project.imageFit}
                      loading="lazy"
                    />
                    <S.ProjectIndex>{String(index + 1).padStart(2, "0")}</S.ProjectIndex>
                  </S.ProjectImageWrap>
                  <S.ProjectBody>
                    <S.ProjectKicker>{project.tag}</S.ProjectKicker>
                    <S.ProjectTitle>{project.title}</S.ProjectTitle>
                    <S.ProjectDesc>{project.description}</S.ProjectDesc>
                    {project.metrics && (
                      <S.MetricList>
                        {project.metrics.map((metric) => (
                          <S.Metric key={metric}>{metric}</S.Metric>
                        ))}
                      </S.MetricList>
                    )}
                    <S.ProjectLink>
                      Ver case <FaArrowRight size={12} />
                    </S.ProjectLink>
                  </S.ProjectBody>
                </S.CardLink>
              </S.ProjectCard>
            ))}
          </S.ProjectGrid>
        </S.SectionInner>
      </S.Section>

      <S.Section id="contato">
        <S.SectionInner>
          <S.ContactPanel {...reveal} transition={{ duration: 0.5 }}>
            <S.ContactGlow aria-hidden />
            <S.ContactHead>
              <S.SectionTag>
                <span>03</span> Contato
              </S.SectionTag>
              <S.ContactTitle>
                Vamos construir algo <S.GradientText>juntos?</S.GradientText>
              </S.ContactTitle>
              <S.SectionLead>
                Estou aberto a oportunidades em engenharia de IA e full-stack.
                Respondo por e-mail, WhatsApp ou LinkedIn. Meu código está no
                GitHub.
              </S.SectionLead>
            </S.ContactHead>

            <S.ContactActions>
              <S.ToastWrap>
                <AnimatePresence>
                  {showToast && (
                    <S.Toast
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                    >
                      E-mail copiado!
                    </S.Toast>
                  )}
                </AnimatePresence>
                <S.EmailButton type="button" onClick={copyEmail} whileTap={{ scale: 0.98 }}>
                  <FaEnvelope />
                  <span>{EMAIL}</span>
                  <S.EmailHint>copiar</S.EmailHint>
                </S.EmailButton>
              </S.ToastWrap>
              <S.GhostBtn href={RESUME_URL} download={RESUME_FILENAME}>
                <FaFileDownload /> Baixar currículo
              </S.GhostBtn>
            </S.ContactActions>

            <S.ContactGrid>
              {CONTACTS.map((contact) => (
                <S.ContactCard
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noreferrer"
                  whileTap={{ scale: 0.98 }}
                >
                  <S.ContactIcon>{contact.icon}</S.ContactIcon>
                  <S.ContactMeta>
                    <S.ContactLabel>{contact.label}</S.ContactLabel>
                    <S.ContactValue>{contact.value}</S.ContactValue>
                  </S.ContactMeta>
                </S.ContactCard>
              ))}
            </S.ContactGrid>
          </S.ContactPanel>
        </S.SectionInner>
      </S.Section>
    </S.Page>
  )
}

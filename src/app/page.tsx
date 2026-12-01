import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./site-header";
import { ContactPanel, Group7Mark, SiteFooter } from "./site-sections";
import { group7, profile } from "./site-content";
import styles from "./page.module.css";

function Eyebrow({ children }: { children: string }) {
  return (
    <p className={styles.eyebrow}>
      <span className={styles.accent} aria-hidden="true" />
      {children}
    </p>
  );
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"
      className={down ? styles.arrowDown : styles.arrow}>
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <div id="top" tabIndex={-1} className={styles.page}>
      <a className={styles.skipLink} href="#main">Skip to content</a>
      <div className={styles.frame}>
        <SiteHeader />

        <main id="main" tabIndex={-1} className={styles.main}>
          <section className={styles.hero} aria-labelledby="introduction">
            <div className={styles.introduction}>
              <div className={styles.identity}>
                <Eyebrow>Ted Leung</Eyebrow>
                <p>{profile.role}, <a href={group7.href} className={styles.companyTextLink}>{group7.name}</a></p>
                <p>{profile.division}</p>
                <Group7Mark />
              </div>
              <h1 id="introduction" className={styles.title}>
                Insurance<br />as Hope.
              </h1>
            </div>

            <div className={styles.portraitColumn}>
              <div className={styles.portrait}>
                <Image src="/images/ted-leung-portrait.jpg"
                  alt="Ted Leung in a light grey suit, smiling beside a window."
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 640px"
                  preload className={styles.portraitImage} />
              </div>
            </div>

            <div className={styles.heroSupporting}>
              <p className={styles.heroDescription}>
                I help you understand your insurance options and protect what
                matters—without paying for coverage you don’t need.
              </p>
              <p className={styles.heroDescription}>
                For the family you care for, the business you’ve built,
                and the people who count on you.
              </p>
              <a className={styles.primaryLink} href="#my-work">
                How I can help <Arrow down />
              </a>
            </div>
          </section>

          <section id="my-work" tabIndex={-1} className={styles.work}
            aria-labelledby="work-heading">
            <div className={styles.workIntroduction}>
              <div className={styles.sectionHeading}>
                <Eyebrow>My work</Eyebrow>
                <h2 id="work-heading" className={styles.sectionTitle}>
                  Who I work with.
                </h2>
              </div>
              <div className={styles.sectionCopy}>
                <p>
                  Insurance questions often start with a change in your life
                  or work. You don’t need to know which policy to ask about.
                  We can start with what’s happening and what you want to protect.
                </p>
                <Link href="/my-work" className={styles.textLink}>Explore how I can help <Arrow /></Link>
              </div>
            </div>
            <div className={styles.audienceList}>
              {[
                {
                  title: "Individuals and families",
                  icon: "families-home",
                  copy: "Starting a family, changing careers, or taking on new responsibilities? I help individuals, families, and professionals make sense of their insurance options as life changes.",
                  contactLink: "Let’s talk about your future",
                },
                {
                  title: "Business owners",
                  icon: "business-briefcase",
                  copy: "Your business and personal plans are closely connected. I help you consider those responsibilities together, with the people who depend on you in mind.",
                  contactLink: "Let’s talk about your business",
                },
                {
                  title: "Contractors",
                  icon: "contractors-hard-hat",
                  copy: "Your projects, income, and working year may vary. Let’s look at your insurance in the context of how you work and the commitments you need to meet.",
                  contactLink: "Let’s talk about your work",
                },
              ].map((audience, index) => (
                <div key={audience.title} className={styles.audience} data-audience={index}>
                  <div className={styles.audienceHeading}>
                    <div className={styles.audienceIcon} aria-hidden="true">
                      <Image src={`/images/card-icons/${audience.icon}.png`} alt=""
                        fill sizes="(max-width: 900px) 76px, 87px" />
                    </div>
                    <h3>{audience.title}</h3>
                  </div>
                  <div className={styles.audienceCopy}>
                    <p>{audience.copy}</p>
                    <a href="#contact" className={styles.audienceLink}>
                      <span>{audience.contactLink}</span>
                      <Arrow />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="outlook" tabIndex={-1} className={styles.outlook}
            aria-labelledby="outlook-heading">
            <div className={styles.outlookMotif} aria-hidden="true">
              <Image src="/images/pocket-square-fan.png" alt=""
                width={1254} height={1254}
                sizes="(max-width: 700px) 112px, (max-width: 900px) 144px, 156px"
                className={styles.outlookMotifImage} />
            </div>
            <div className={styles.outlookCopy}>
              <Eyebrow>My approach</Eyebrow>
              <h2 id="outlook-heading">
                A conversation<br />comes first.
              </h2>
              <div className={styles.outlookBody}>
                <p>
                  Before we talk about coverage, I want to understand your
                  situation: who depends on you, what you’re working towards,
                  and what has prompted you to look at your insurance.
                </p>
                <p>
                  Then we can work through your options. I’ll explain them in
                  plain English, answer your questions, and help you consider
                  what makes sense for you.
                </p>
                <p>
                  That’s what “Insurance as Hope” means to me: feeling more
                  confident about what comes next because you understand the
                  decisions you’re making today.
                </p>
              </div>
            </div>
            <div className={styles.conversationColumn}>
              <figure className={styles.conversation}>
                <Image src="/images/ted-leung-conversation.jpg"
                  alt="Ted Leung talking over coffee with two people."
                  width={1600} height={1067}
                  sizes="(max-width: 700px) calc(100vw - 88px), (max-width: 900px) 85vw, 540px"
                  className={styles.conversationImage} />
              </figure>
            </div>
          </section>

          <section id="about-me" tabIndex={-1} className={styles.about}
            aria-labelledby="about-heading">
            <div className={styles.sectionHeading}>
              <Eyebrow>About me</Eyebrow>
              <h2 id="about-heading" className={styles.aboutTitle}>I’m Ted.</h2>
            </div>
            <div className={styles.sectionCopy}>
              <p className={styles.biographyLead}>
                Insurance is personal. The advice should be, too.
              </p>
              <p>
                I’m Ted Leung, {profile.role} at {group7.name}. My approach
                combines practical advice, genuine care, and a little humour.
                I want you to feel comfortable asking questions—including the
                ones you think you should already know the answer to.
              </p>
              <p>
                Away from work, I enjoy
                British Columbia’s outdoors and supporting my local community.
              </p>
              <Link href="/about-me" className={styles.textLink}>More about me <Arrow /></Link>
            </div>
          </section>

          <section id="connections" tabIndex={-1} className={styles.connections}
            aria-labelledby="connections-heading">
            <div className={styles.sectionHeading}>
              <Eyebrow>Connections</Eyebrow>
              <h2 id="connections-heading" className={styles.sectionTitle}>
                Good people to know.
              </h2>
            </div>
            <div className={styles.sectionCopy}>
              <p>
                I also welcome connections beyond an insurance conversation.
              </p>
              <p>
                If you’re a business owner, contractor, or fellow professional,
                I’d enjoy hearing about your work. There may be ideas to
                exchange, someone worth introducing, or an opportunity to
                work together.
              </p>
              <Link href="/connections" className={styles.textLink}>
                Explore connections <Arrow />
              </Link>
            </div>
          </section>

          <ContactPanel heading="Let’s start with your question.">
            <p>You don’t need to have everything figured out before getting in touch. Tell me what’s happening and what you’d like to understand.</p>
          </ContactPanel>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}

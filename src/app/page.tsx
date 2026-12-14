import Image from 'next/image'
import ScrollPrompt from './scroll-prompt'
import portrait from '../../public/portrait.jpeg'

const links = [
  { label: 'Resume', href: '/resume.pdf' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wangwillson1/' },
  { label: 'GitHub', href: 'https://github.com/wangwillson1' },
]

export default function Home() {
  return (
    <main className="mx-auto w-[88%] max-w-6xl pb-10 sm:pb-16 lg:pb-24">
      <header className="flex flex-col items-center justify-between text-center lg:flex-row-reverse lg:text-left">
        <Image
          className="portrait"
          src={portrait}
          alt="Willson Wang"
          width={325}
          height={325}
          loading="eager"
        />
        <div>
          <h1>Hi, I&apos;m <b>Willson</b>!</h1>
          <p className="role">I&apos;m a Member of Technical Staff at OpenAI.</p>
          <nav className="navbar" aria-label="Resume and profiles">
            {links.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <ScrollPrompt />
      <div className="content mt-12 space-y-10 md:mt-16 md:space-y-14">
        <section id="about">
          <h2>A little about me</h2>
          <p>I studied computer science at the University of Waterloo (Canada!) and graduated in 2023.</p>
          <p>I&apos;m a huge foodie and I love exploring restaurants, but I also enjoy cooking, baking, and making lattes!</p>
          <p>Other interests include photography, volleyball, skiing, and snowboarding.</p>
        </section>

        <section>
          <h2>What I&apos;m working on</h2>
          <p>I work on product infrastructure for ChatGPT Search, by making searches faster and more reliable.</p>
          <p>Previously, I worked on authorization and authentication infrastructure at Datadog.</p>
        </section>

        <section>
          <h2>How can you get in touch?</h2>
          <p>
            Feel free to reach out through <a href="mailto:wang.willson1@gmail.com">email</a> or{' '}
            <a href="https://www.linkedin.com/in/wangwillson1/" target="_blank" rel="noopener noreferrer">LinkedIn</a>{' '}
            if you&apos;d like to chat or meet up!
          </p>
        </section>
      </div>
    </main>
  )
}

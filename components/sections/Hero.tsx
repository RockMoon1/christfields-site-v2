import Image from 'next/image';
import Link from 'next/link';
import { Button } from '../Button';
import { Container } from '../Container';
import s from './hero.module.css';

export function Hero() {
  return (
    <section id="home" className={s.hero}>
      <div className={s.landscape}>
        <Image
          src="/assets/journal/covers/what-faithflow-is-and-is-not.webp"
          alt="Two friends walking through a field at sunset"
          fill priority sizes="(min-width: 901px) 72vw, 100vw"
        />
      </div>
      <Container>
        <p className={s.eyebrow}>Christian community in Colorado</p>
        <h1>Iron sharpens <em>iron.</em></h1>
        <p className={s.intro}>
          We read Scripture, share meals, and pray for each other.
          Our small groups near Centennial and Parker meet in person by invitation.
        </p>
        <div className={s.links}>
          <Button href="/small-groups" fx={false}>Explore small groups <span aria-hidden>→</span></Button>
          <Link href="/scholarflow">Discover ScholarFlow</Link>
        </div>
        <blockquote className={s.proverb}>
          <p>“As iron sharpens iron, so one person sharpens another.”</p>
          <cite>Proverbs 27:17</cite>
        </blockquote>
      </Container>
    </section>
  );
}

/** A useful starting point even when a local group has no openings. */
export function CoffeeFeature() {
  return (
    <section id="coffee" className={s.feature} aria-labelledby="coffee-title">
      <Container className={s.spread}>
        <Image
          src="/assets/journal/covers/coffee-with-a-friend.webp"
          width={1536} height={1024} sizes="(min-width: 768px) 500px, 100vw"
          alt="Morning light on two coffees and a Bible"
        />
        <div>
          <p className={s.eyebrow}>Free FaithFlow guide</p>
          <h2 id="coffee-title">Coffee with <em>a friend.</em></h2>
          <p className={s.intro}>
            Who have you been meaning to catch up with? Start with a text you can edit,
            a question to take along, and a passage to read together.
          </p>
          <div className={s.links}>
            <Button href="/faithflow/coffee-with-a-friend" fx={false}>Open the guide <span aria-hidden>→</span></Button>
            <Link href="/faithflow/studies">Explore group Bible studies</Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

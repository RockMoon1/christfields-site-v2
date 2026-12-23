import { Container } from '@/components/Container';
import s from './shelf.module.css';

export function SFHero() {
  return (
    <header id="top" className={s.hero}>
      <Container className={s.heading}>
        <h1>Scholar<em>Flow.</em></h1>
        <p>Our collection of apps for Bible study and prayer. Explore a passage in LearnFlow or start a daily reflection in GraceFlow.</p>
      </Container>
    </header>
  );
}

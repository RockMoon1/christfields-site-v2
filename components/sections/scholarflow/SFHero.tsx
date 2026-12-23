import { Container } from '@/components/Container';
import s from './study.module.css';

export function SFHero() {
  return (
    <header id="top" className={s.hero}>
      <Container className={s.heading}>
        <div>
          <p className={s.kicker}>Scripture study console</p>
          <h1>Scholar<em>Flow.</em></h1>
        </div>
        <div className={s.intro}>
          <p>Ask God for wisdom as you open your Bible. Follow the writer’s thought, examine the context and put your understanding into words.</p>
          <a href="#what">How to use biblical hermeneutics <span aria-hidden>↓</span></a>
        </div>
      </Container>
    </header>
  );
}

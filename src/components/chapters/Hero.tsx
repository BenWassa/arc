import { ArcMap } from './ArcMap';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <div className="hero__title-mask">
          <h1 id="hero-title">The Arc.</h1>
        </div>
        <p className="hero__thesis">
          Mastery is earned in <strong>exile</strong>, proven in <strong>restraint</strong>, and
          completed in <strong>stewardship</strong>.
        </p>
        <a className="hero__enter" href="#thesis">
          Begin — chapter I <span aria-hidden="true">↓</span>
        </a>
      </div>

      <figure className="hero__figure">
        <ArcMap />
        <figcaption>
          <span>Active manifesto</span>
          <span>Three stages · seven laws · five gates</span>
        </figcaption>
      </figure>
    </section>
  );
}

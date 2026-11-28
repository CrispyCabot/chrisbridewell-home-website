import bannerlordImage from '../assets/bannerlord.webp';

export function About() {
  return (
    <main className="page page--narrow">
      <h1>About</h1>

      <section className="prose">
        <h2>Education</h2>
        <p>I studied Computer Science at Northern Kentucky University.</p>
      </section>

      <section className="prose">
        <h2>Outside of work</h2>
        <p>
          Programming started as a hobby, and it still is one. I like being able to build something
          exactly the way I want it, whether that's a game or a tool for around the house.
        </p>
        <p>
          I play video games, mostly on PC. Mount and Blade II: Bannerlord has been a long time
          favorite.
        </p>
        <img
          className="prose__image"
          src={bannerlordImage}
          alt="Mount and Blade II: Bannerlord"
          loading="lazy"
        />
        <p>I also played baseball all the way through high school.</p>
      </section>
    </main>
  );
}

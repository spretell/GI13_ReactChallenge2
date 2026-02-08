import "../App.css";
import me from "../assets/me.jpg";

export default function Home() {
  return (
    <div className="card home-card card-animate-in">
      <div className="home-top">
        <img className="home-avatar" src={me} alt="Stephanie" />
        <div className="home-text">
          <h1 className="home-title">Hi, I’m Stephanie</h1>
          <p className="muted home-bio">
            This project was assigned as part of a weekly guided inquiry
            project, giving me space to experiment more deeply with React,
            hooks, component structure, and client-side routing. The site is
            composed of several small projects built through those assignments,
            each focused on strengthening different aspects of my technical
            development skills. Feel free to connect with me on LinkedIn or
            check out my GitHub!
          </p>
        </div>
      </div>

      <div className="home-actions">
        <a
          className="home-btn"
          href="https://github.com/spretell"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          className="home-btn"
          href="https://www.linkedin.com/in/stephaniepretell/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}

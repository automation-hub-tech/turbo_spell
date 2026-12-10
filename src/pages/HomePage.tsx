import { Link } from 'react-router-dom';
import { AppHeader } from '../components/Chrome';
import { PitHelmet, RaceCar, TurboMark } from '../components/Graphics';
import { useSpell } from '../context/SpellContext';

export function HomePage() {
  const { data } = useSpell();

  return (
    <>
      <AppHeader />
      <main className="page">
        <section className="hero">
          <TurboMark size={92} />
          <div>
            <h1>
              Turbo Spell
              <span>極速拼字王</span>
            </h1>
          </div>
        </section>
        <section className="profile-grid">
          <Link to="/darren" className="profile-card darren">
            <RaceCar driver="darren" />
            <p className="kicker">1 號車手</p>
            <h2>Darren</h2>
            <p className="coin-line">金幣 {data.children.darren.coins}</p>
            <span className="btn btn-blue">進入賽道</span>
          </Link>
          <Link to="/jasper" className="profile-card jasper">
            <RaceCar driver="jasper" />
            <p className="kicker">2 號車手</p>
            <h2>Jasper</h2>
            <p className="coin-line">金幣 {data.children.jasper.coins}</p>
            <span className="btn btn-orange">進入賽道</span>
          </Link>
          <Link to="/admin" className="profile-card admin">
            <PitHelmet />
            <p className="kicker">家長專用</p>
            <h2>Admin 維修站</h2>
            <p className="coin-line">單字、金幣、紀錄</p>
            <span className="btn btn-yellow">進入維修站</span>
          </Link>
        </section>
      </main>
    </>
  );
}

export function Scenario() {
  return (
    <aside className="personal-scenario" aria-labelledby="scenario-title">
      <figure className="scenario-image">
        <img
          src="/photos/keys.webp"
          alt="Два ключа на столе между собеседниками"
          loading="lazy"
        />
      </figure>
      <div className="scenario-copy">
        <p className="scenario-label">Возможная завязка</p>
        <h2 id="scenario-title">Вам оставили ключ</h2>
        <p>
          В знакомом кафе бариста передаёт вам ключ и благодарит за вчерашнюю
          встречу. Через несколько минут появляется человек, который уверен,
          что ключ принадлежит вам обоим.
        </p>
        <p className="scenario-note">Ваш сценарий мы напишем после знакомства.</p>
      </div>
    </aside>
  );
}

import { cases } from "../../lib/content";

const quotes = [
  "«Я сам здесь впервые»",
  "«Кто у кого берёт интервью?»",
  "«А если я сам уроню перчатку?»",
  "«Они оба записали это в блокноты»",
  "«Я следил, чтобы никто не оказался первым»",
  "«Я нарочно вернулась на две страницы»",
];

export function Cases() {
  return (
    <section className="s3 stories" aria-label="Примеры постановок">
      <h2>Примеры<br /><span>постановок</span></h2>
      <p>Шесть вымышленных историй и реплики героев. Откройте кадр, чтобы узнать, что произошло.</p>
      <div className="storyGrid">
        {cases.map(([title], i) => (
          <figure key={title}>
            <div className={`pic p${i}`} />
            <figcaption>
              <strong>0{i + 1} / {title}</strong>
              <span>{quotes[i]}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <button className="btn medium" data-go="5">Сравнить цены</button>
    </section>
  );
}

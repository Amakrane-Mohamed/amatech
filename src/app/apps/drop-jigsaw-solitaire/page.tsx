import Image from "next/image";
import { DropFeature, path } from "./feature";
import styles from "./drop.module.css";

const scenes = [
  ["farm", "A white horse beside a red barn and sunflowers"],
  ["forest", "Woodland animals gathered around a stream"],
  ["desert", "A desert town along a river beneath red cliffs"],
];

export default function DropJigsaw() {
  return (
    <>
      <DropFeature standalone />
      <section className={styles.guide} id="play">
        <div>
          <p className={styles.label}>How to play</p>
          <h2>Find the edges that fit.</h2>
          <p>Start with a detail you can follow from one card to the next. Look for a barn roof, a winding river or a pair of ears.</p>
          <p>You have three shuffles per level. If you get stuck, a hint can finish one picture for you.</p>
        </div>
        <ol>
          <li><span>01</span><h3>Swap two cards</h3><p>Tap two cards in turn or drag one onto another to trade places.</p></li>
          <li><span>02</span><h3>Move a group</h3><p>Matching neighbors join together. Move them as a group to line up the remaining pieces.</p></li>
          <li><span>03</span><h3>Clear all five</h3><p>Build a 2 × 2 picture anywhere on the board. It disappears, leaving room for your next move.</p></li>
        </ol>
      </section>
      <div className={styles.gallery}>
        {scenes.map(([id, alt]) => (
          <Image key={id} src={path + "/" + id + ".jpg"} width={640} height={640}
            sizes="(max-width: 1200px) 30vw, 400px" alt={alt} />
        ))}
      </div>
      <section className={styles.guide}>
        <div>
          <p className={styles.label}>Extra help</p>
          <h2>Beat the clock</h2>
        </div>
        <div>
          <p>During free play, finish an available rewarded video to use a hint. When the timer runs out, a rewarded video can give you another 60 seconds.</p>
          <p>Where offered, the optional monthly Premium subscription removes ads and lets you use these rewards without watching a video.</p>
        </div>
      </section>
    </>
  );
}

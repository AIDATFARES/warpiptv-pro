import Image from 'next/image';

const titles = [
  'Blodsoffer', 'Ice Cream Man', 'The Brink of War', 'Anna Pigeon', 'La Captura', 'Lanterns', 'Mutiny', 'OBX', 'Evil Dead Burn', 'From',
  'House of the Dragon', 'Reacher', 'The Devil’s Mouth', 'Fall', 'FUBAR', 'Avatar', 'Extraction 2', 'Luther', 'John Wick', 'The Night Agent',
];

const poster = (i) => `/images/posters/wp-p${String(i + 1).padStart(2, '0')}.webp`;

function Row({ from, to, reverse }) {
  const items = titles.slice(from, to).map((t, k) => ({ t, src: poster(from + k) }));
  return (
    <div className="posters__row">
      <ul className={`posters__track${reverse ? ' posters__track--rev' : ''}`}>
        {[...items, ...items].map((p, k) => (
          <li key={`${p.src}-${k}`} aria-hidden={k >= items.length ? 'true' : undefined}>
            <Image src={p.src} alt={k >= items.length ? '' : `${p.t} poster in the WarpIPTV VOD library`} width={400} height={600} sizes="150px" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two small poster rows that drift sideways in opposite directions; pause on hover, still under reduced motion. */
export default function PosterStrip() {
  return (
    <div className="posters" role="group" aria-label="Movie and series posters from the VOD library">
      <Row from={0} to={10} />
      <Row from={10} to={20} reverse />
    </div>
  );
}

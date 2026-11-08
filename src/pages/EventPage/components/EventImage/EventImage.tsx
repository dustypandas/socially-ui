import './event-image.css';

type EventImageProps = {
  src: string;
};

export function EventImage({ src }: EventImageProps) {
  return (
    <div className="event-image">
      <div className="event-image__glow">
        <img className="event-image__img" src={src} />
      </div>
      <div className="event-image__wrapper">
        <img className="event-image__img" src={src} />
      </div>
    </div>
  );
}

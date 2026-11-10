import './landing-section-title.css';

type LandingSectionTitleProps = {
  title: string;
};

export function LandingSectionTitle({
  title,
}: LandingSectionTitleProps) {
  return (
    <div className="landing-section-title">
      <h2
        className="landing-section-title__title"
        dangerouslySetInnerHTML={{ __html: title }}
      />
    </div>
  );
}

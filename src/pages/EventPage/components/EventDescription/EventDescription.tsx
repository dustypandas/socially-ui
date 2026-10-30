import { SectionTitle } from '@src/components/SectionTitle/SectionTitle';
import './event-description.css';

type EventDescriptionProps = {
  htmlContent: string;
};

export function EventDescription({ htmlContent }: EventDescriptionProps) {
  return (
    <section id="event-description" className="event-description">
      <SectionTitle title="Event Description" shouldHideMore />

      <div
        className="event-description__content"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </section>
  );
}

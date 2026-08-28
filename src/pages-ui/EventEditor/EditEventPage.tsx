import { PageLayout } from '@src/components';
import { EventEditorForm, type EventEditorFormValues } from './components/EventEditorForm';
import './event-editor.css';

const LIGHTNING_TALKS_VALUES: EventEditorFormValues = {
  title: 'Lightning Talks @ Maria Pandora',
  imageUrl: './assets/dummy-data/event-lightning.avif',
  startTime: '2026-09-06T13:30',
  venueName: 'Espacio Polylogue',
  streetArea: 'Calle de la Escalinata 8, Palacio',
  description: '5 speakers, 5 minute presentations, 5 diverse topics — followed by drinks and social.',
  community: 'Polylogue Madrid: share • learn • inspire',
  hosts: 'Achi J, Peter C',
  openTo: 'public',
  interests: ['public-speaking', 'technology', 'fresh'],
};

export function EditEventPage() {
  return (
    <PageLayout hasStaticHeader>
      <section className="event-editor">
        <div className="width-container event-editor__content">
          <h1 className="heading-h2 event-editor__title">Edit event</h1>
          <EventEditorForm
            mode="edit"
            initialValues={LIGHTNING_TALKS_VALUES}
            submitLabel="Save event"
          />
        </div>
      </section>
    </PageLayout>
  );
}

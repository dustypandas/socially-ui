import { PageLayout } from '@src/components';
import { EventEditorForm, type EventEditorFormPropValues } from './EventEditorForm';
import './event-editor.css';

const EDIT_EVENT_MOCK_INITIAL_VALUES: EventEditorFormPropValues = {
  title: 'Lightning Talks @ Maria Pandora',
  imageUrl: './assets/dummy-data/event-lightning.avif',
  startTime: '2026-09-06T13:30',
  venueName: 'Espacio Polylogue',
  streetArea: 'Calle de la Escalinata 8, Palacio',
  description: '5 speakers, 5 minute presentations, 5 diverse topics — followed by drinks and social.',
  community: 'Polylogue Madrid: share • learn • inspire',
  hosts: ['organiser-achi', 'organiser-peter'],
  openTo: 'public',
  interests: ['public-speaking', 'technology', 'fresh'],
};

export function EditEventPage() {
  return (
    <PageLayout hasStaticHeader>
      <section className="event-editor">
        <div className="width-container">
          <EventEditorForm
            mode="edit"
            initialValues={EDIT_EVENT_MOCK_INITIAL_VALUES}
            submitLabel="Save event"
          />
        </div>
      </section>
    </PageLayout>
  );
}

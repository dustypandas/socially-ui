import { PageLayout } from '@src/components';
import { communities, members } from '@src/data/stores/dummyData';
import { EventEditor, type EventEditorPropValues } from './EventEditor';
import './event-editor.css';

const CREATE_EVENT_MOCK_INITIAL_VALUES: EventEditorPropValues = {
  community: 'Polylogue Madrid: share • learn • inspire',
  hosts: ['organiser-peter'],
};

const EDIT_EVENT_MOCK_INITIAL_VALUES: EventEditorPropValues = {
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

type EventEditPageClientProps = {
  variant?: 'edit';
};

export function EventEditPageClient({ variant }: EventEditPageClientProps) {
  const isEdit = variant === 'edit';

  return (
    <PageLayout hasStaticHeader headerVariant="loggedIn">
      <section className="event-edit-page">
        <div className="width-container">
          <EventEditor
            mode={isEdit ? 'edit' : 'create'}
            initialValues={isEdit ? EDIT_EVENT_MOCK_INITIAL_VALUES : CREATE_EVENT_MOCK_INITIAL_VALUES}
            submitLabel={isEdit ? 'Save event' : 'Create event'}
            data={{ communities, members }}
          />
        </div>
      </section>
    </PageLayout>
  );
}

import { PageLayout } from '@src/components';
import { EventEditorForm, EventEditorFormPropValues } from './EventEditorForm';
import './event-editor.css';

const CREATE_EVENT_MOCK_INITIAL_VALUES: EventEditorFormPropValues = {
  community: 'Polylogue Madrid: share • learn • inspire',
  hosts: ['organiser-peter'],
};

export function CreateEventPage() {
  return (
    <PageLayout hasStaticHeader>
      <section className="event-editor">
        <div className="width-container">
          <EventEditorForm
            mode="create"
            initialValues={CREATE_EVENT_MOCK_INITIAL_VALUES}
            submitLabel="Create event"
          />
        </div>
      </section>
    </PageLayout>
  );
}

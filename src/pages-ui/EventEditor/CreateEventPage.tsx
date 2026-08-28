import { PageLayout } from '@src/components';
import { EventEditorForm } from './components/EventEditorForm';
import './event-editor.css';

export function CreateEventPage() {
  return (
    <PageLayout hasStaticHeader>
      <section className="event-editor event-editor--columns">
        <div className="width-container">
          <EventEditorForm mode="create" layout="columns" submitLabel="Create event" />
        </div>
      </section>
    </PageLayout>
  );
}

import { useLayoutEffect, useRef, useState } from 'react';
import IconLocation from '@src/assets/icon-map-marker-outline.svg?react';
import type { EventOpenTo } from '@src/common-libs/types';
import { ButtonsGroup, ColumnsLayout } from '@src/components';
import '../event-editor.css';

const OPEN_TO_LABELS: Record<EventOpenTo, string> = {
  public: 'Public',
  selective: 'Selective',
  inviteOnly: 'Invite only',
};

const OPEN_TO_OPTIONS = (Object.keys(OPEN_TO_LABELS) as EventOpenTo[])
  .map(value => ({ value, label: OPEN_TO_LABELS[value] }));

export type EventEditorFormValues = {
  title: string;
  imageUrl: string;
  startTime: string;
  venueName: string;
  streetArea: string;
  description: string;
  community: string;
  hosts: string;
  openTo: string;
  interests: string[];
};

const EMPTY_VALUES: EventEditorFormValues = {
  title: '',
  imageUrl: '',
  startTime: '',
  venueName: '',
  streetArea: '',
  description: '',
  community: '',
  hosts: '',
  openTo: '',
  interests: [],
};

type EventEditorFormProps = {
  mode: 'create' | 'edit';
  layout?: 'columns';
  initialValues?: Partial<EventEditorFormValues>;
  submitLabel: string;
};

export function EventEditorForm({
  mode,
  layout,
  initialValues,
  submitLabel,
}: EventEditorFormProps) {
  const [values, setValues] = useState<EventEditorFormValues>(() => {
    const next = { ...EMPTY_VALUES, ...initialValues };
    if (next.streetArea) {
      next.venueName = next.venueName
        ? `${next.venueName}, ${next.streetArea}`
        : next.streetArea;
      next.streetArea = '';
    }
    return next;
  });
  const [isAddingInterest, setIsAddingInterest] = useState(false);
  const [interestDraft, setInterestDraft] = useState('');
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    const field = descriptionRef.current;
    if (!field) {
      return;
    }

    field.style.height = 'auto';
    field.style.height = `${field.scrollHeight}px`;
  }, [values.description]);

  const fieldId = (name: string) => `event-${mode}-${name}`;
  const isColumns = layout === 'columns';
  const calendar = getCalendarParts(values.startTime);

  const update = <K extends keyof EventEditorFormValues>(
    key: K,
    value: EventEditorFormValues[K],
  ) => {
    setValues(current => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) {
      return;
    }

    const nextUrl = URL.createObjectURL(file);
    setValues(current => {
      if (current.imageUrl.startsWith('blob:')) {
        URL.revokeObjectURL(current.imageUrl);
      }
      return { ...current, imageUrl: nextUrl };
    });
  };

  const handleImageRemove = () => {
    setValues(current => {
      if (current.imageUrl.startsWith('blob:')) {
        URL.revokeObjectURL(current.imageUrl);
      }
      return { ...current, imageUrl: '' };
    });
    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  };

  const commitInterest = () => {
    const next = interestDraft.trim().replace(/^#/, '');
    setIsAddingInterest(false);
    setInterestDraft('');
    if (!next) {
      return;
    }

    setValues(current => {
      if (current.interests.includes(next)) {
        return current;
      }
      return { ...current, interests: [...current.interests, next] };
    });
  };

  const imageInputId = fieldId('image');

  const imageTile = (className: string) => (
    <div className={`event-editor__image ${className}`}>
      {values.imageUrl ? (
        <img className="event-editor__image-img" src={values.imageUrl} alt="" />
      ) : null}
      <div className="event-editor__image-mask">
        <div className="event-editor__image-actions">
          {values.imageUrl ? (
            <>
              <label className="event-editor__image-action" htmlFor={imageInputId}>
                change
              </label>
              <button
                type="button"
                className="event-editor__image-action"
                onClick={handleImageRemove}
              >
                remove
              </button>
            </>
          ) : (
            <label className="event-editor__image-action" htmlFor={imageInputId}>
              add image
            </label>
          )}
        </div>
      </div>
    </div>
  );

  const intro = (
    <div className="event-editor__intro">
      <input
        id={fieldId('title')}
        name="title"
        type="text"
        className="event-editor__title-input"
        placeholder="New event title..."
        value={values.title}
        onChange={event => update('title', event.target.value)}
        required
      />
      <div className="event-editor__attributes">
        <div className="event-editor__calendar-row">
          <div className="event-editor__calendar">
            <div className="event-editor__calendar-month">{calendar.month}</div>
            <div className="event-editor__calendar-date">{calendar.day}</div>
          </div>
          <input
            id={fieldId('startTime')}
            name="startTime"
            type="text"
            className="event-editor__detail-input"
            placeholder="Date & Time..."
            value={values.startTime}
            onChange={event => update('startTime', event.target.value)}
            required
          />
        </div>
        <div className="event-editor__location-row">
          <div className="event-editor__icon-box">
            <IconLocation className="event-editor__icon" />
          </div>
          <input
            id={fieldId('venueName')}
            name="venueName"
            type="text"
            className="event-editor__detail-input"
            placeholder="Venue & Address..."
            value={values.venueName}
            onChange={event => update('venueName', event.target.value)}
            required
          />
        </div>
      </div>
    </div>
  );

  const peopleFields = (
    <div className="event-editor__aside-fields">
      <input
        id={fieldId('community')}
        name="community"
        type="text"
        className="event-editor__field-input"
        placeholder="Organised by..."
        value={values.community}
        onChange={event => update('community', event.target.value)}
      />
      <input
        id={fieldId('hosts')}
        name="hosts"
        type="text"
        className="event-editor__field-input"
        placeholder="Hosted by..."
        value={values.hosts}
        onChange={event => update('hosts', event.target.value)}
      />
    </div>
  );

  const details = (
    <div className="event-editor__fields">
      {isColumns ? null : (
        <input
          id={fieldId('imageUrl')}
          name="imageUrl"
          type="text"
          className="event-editor__field-input"
          placeholder="Image URL..."
          value={values.imageUrl}
          onChange={event => update('imageUrl', event.target.value)}
        />
      )}
      {isColumns ? null : peopleFields}
      <div className="event-editor__open-to">
        <span className="event-editor__open-to-label">Open to:</span>
        {OPEN_TO_OPTIONS.map(option => (
          <ButtonsGroup
            key={option.value}
            selected={values.openTo === option.value}
            onClick={() => update('openTo', option.value)}
          >
            {option.label}
          </ButtonsGroup>
        ))}
      </div>
      <textarea
        ref={descriptionRef}
        id={fieldId('description')}
        name="description"
        rows={1}
        className="event-editor__field-textarea"
        placeholder="Event Description..."
        value={values.description}
        onChange={event => update('description', event.target.value)}
        required
      />
      <div className="event-editor__interests">
        <span className="event-editor__interests-label">#interest tags:</span>
        <ul className="event-editor__interests-list">
          {values.interests.map(interest => (
            <li key={interest} className="event-editor__interest">#{interest}</li>
          ))}
          {isAddingInterest ? (
            <li>
              <input
                className="event-editor__interest-input"
                value={interestDraft}
                onChange={event => setInterestDraft(event.target.value)}
                onBlur={commitInterest}
                onKeyDown={event => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    commitInterest();
                  }
                }}
                autoFocus
              />
            </li>
          ) : null}
          <li>
            <button
              type="button"
              className="event-editor__interest-add"
              onClick={() => setIsAddingInterest(true)}
            >
              Add +
            </button>
          </li>
        </ul>
      </div>
      <button type="submit" className="event-editor__submit">
        {submitLabel}
      </button>
    </div>
  );

  if (isColumns) {
    return (
      <form className="event-editor__form" onSubmit={handleSubmit}>
        <input
          ref={imageInputRef}
          id={imageInputId}
          name="image"
          type="file"
          accept="image/*"
          className="event-editor__image-input"
          onChange={handleImageSelect}
        />
        <ColumnsLayout mainPosition="right">
          <ColumnsLayout.Main>
            <div className="event-editor__hero">
              {imageTile('event-editor__stacked-image')}
              {intro}
            </div>
            {details}
          </ColumnsLayout.Main>
          <ColumnsLayout.Aside className="event-editor__aside-slot">
            <div className="event-editor__aside">
              <h1 className="event-editor__aside-title">Create New Event</h1>
              {imageTile('event-editor__aside-image')}
              {peopleFields}
            </div>
          </ColumnsLayout.Aside>
        </ColumnsLayout>
      </form>
    );
  }

  return (
    <form className="event-editor__form" onSubmit={handleSubmit}>
      {intro}
      {details}
    </form>
  );
}

function getCalendarParts(value: string) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) {
    return { month: '', day: '' };
  }

  return {
    month: date.toLocaleDateString('en-US', { month: 'short' }),
    day: date.toLocaleDateString('en-US', { day: '2-digit' }),
  };
}

import { useLayoutEffect, useRef, useState } from 'react';
import eventPhotoPlaceholder from '@src/assets/event-photo-placeholder.webp';
import IconLocation from '@src/assets/icon-map-marker-outline.svg?react';
import type { EventOpenTo } from '@src/common-libs/types';
import { ButtonsGroup, ColumnsLayout } from '@src/components';
import { communities, members } from '@src/data/stores/dummyData';
import { EventDateTimeOverlay, EventHostsOverlay, EventInterestsOverlay, EventOrganiserOverlay, EventVenueOverlay, formatReadableStartTime } from './components';
import './event-editor.css';

const OPEN_TO_LABELS: Record<EventOpenTo, string> = {
  public: 'Anyone',
  selective: 'Members',
  inviteOnly: 'Invite Only',
};

const OPEN_TO_OPTIONS = (Object.keys(OPEN_TO_LABELS) as EventOpenTo[])
  .map(value => ({ value, label: OPEN_TO_LABELS[value] }));

export type EventEditorValues = {
  title: string;
  imageUrl: string;
  startTime: string;
  venueName: string;
  streetArea: string;
  description: string;
  community: string;
  hosts: string[];
  openTo: string;
  interests: string[];
};

export type EventEditorPropValues = Partial<Omit<EventEditorValues, 'community' | 'hosts'>> & {
  community: string;
  hosts: string[];
};

const EMPTY_VALUES: EventEditorValues = {
  title: '',
  imageUrl: '',
  startTime: '',
  venueName: '',
  streetArea: '',
  description: '',
  community: '',
  hosts: [],
  openTo: 'selective',
  interests: [],
};

type EventEditorProps = {
  mode: 'create' | 'edit';
  initialValues: EventEditorPropValues;
  submitLabel: string;
};

export function EventEditor({
  mode,
  initialValues,
  submitLabel,
}: EventEditorProps) {
  const [values, setValues] = useState<EventEditorValues>(() => {
    const next = { ...EMPTY_VALUES, ...initialValues };
    if (next.streetArea) {
      next.venueName = next.venueName
        ? `${next.venueName}, ${next.streetArea}`
        : next.streetArea;
      next.streetArea = '';
    }
    return next;
  });
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [isVenueOpen, setIsVenueOpen] = useState(false);
  const [isOrganiserOpen, setIsOrganiserOpen] = useState(false);
  const [isHostsOpen, setIsHostsOpen] = useState(false);
  const [isInterestsOpen, setIsInterestsOpen] = useState(false);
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
  const pageTitle = mode === 'edit' ? 'Update event' : 'Create an Event';
  const calendar = getCalendarParts(values.startTime);

  const update = <K extends keyof EventEditorValues>(
    key: K,
    value: EventEditorValues[K],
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

  const openImagePicker = () => {
    imageInputRef.current?.click();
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

  const imageInputId = fieldId('image');

  const imageTile = (className: string) => (
    <div className={['event-editor__image', className].filter(Boolean).join(' ')}>
      <img
        className="event-editor__image-img"
        src={values.imageUrl || eventPhotoPlaceholder}
        alt=""
      />
      <div className="event-editor__image-actions">
        {values.imageUrl ? (
          <>
            <button
              type="button"
              className="event-editor__image-action"
              onClick={openImagePicker}
            >
              change
            </button>
            <button
              type="button"
              className="event-editor__image-action"
              onClick={handleImageRemove}
            >
              remove
            </button>
          </>
        ) : (
          <button
            type="button"
            className="event-editor__image-action"
            onClick={openImagePicker}
          >
            add image
          </button>
        )}
      </div>
    </div>
  );

  const introSection = (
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
          <div className="event-intro__calendar">
            <div className="event-editor__calendar-month">{calendar.month}</div>
            <div className="event-editor__calendar-date">{calendar.day}</div>
          </div>
          <button
            type="button"
            className={[
              'event-editor__detail-input',
              'event-editor__datetime-button',
              !values.startTime && 'event-editor__datetime-button--empty',
            ].filter(Boolean).join(' ')}
            onClick={() => setIsDateOpen(true)}
          >
            {formatReadableStartTime(values.startTime) || 'Date & Time...'}
          </button>
          <input
            id={fieldId('startTime')}
            name="startTime"
            type="text"
            className="event-editor__datetime-value"
            value={values.startTime}
            required
            readOnly
            tabIndex={-1}
            onInvalid={event => {
              event.preventDefault();
              setIsDateOpen(true);
            }}
          />
        </div>
        <div className="event-editor__location-row">
          <div className="event-intro__icon-box">
            <IconLocation className="event-intro__icon" />
          </div>
          <button
            type="button"
            className={[
              'event-editor__detail-input',
              'event-editor__datetime-button',
              !values.venueName && 'event-editor__datetime-button--empty',
            ].filter(Boolean).join(' ')}
            onClick={() => setIsVenueOpen(true)}
          >
            {values.venueName || 'Venue & Address...'}
          </button>
          <input
            id={fieldId('venueName')}
            name="venueName"
            type="text"
            className="event-editor__datetime-value"
            value={values.venueName}
            required
            readOnly
            tabIndex={-1}
            onInvalid={event => {
              event.preventDefault();
              setIsVenueOpen(true);
            }}
          />
        </div>
      </div>
    </div>
  );

  const communityItem = communities.find(entry => entry.name === values.community);

  const asideFields = (
    <div className="event-editor__aside-fields">
      {communityItem ? (
        <section className="event-community">
          <div className="event-community__header">
            <img className="event-community__img" src={communityItem.image} alt="" />
            <div className="event-community__title-group">
              <div className="event-community__label">Organised by</div>
              <div className="event-community__name">{communityItem.name}</div>
            </div>
          </div>
          <div
            className="event-community__about"
            dangerouslySetInnerHTML={{ __html: communityItem.description }}
          />
          <button
            type="button"
            className="event-editor__organiser-change"
            onClick={() => setIsOrganiserOpen(true)}
          >
            change
          </button>
        </section>
      ) : null}
      <div className="event-page__divider--reverse-hidden" />
      <section className="event-hosts event-editor__hosts">
        <h3 className="event-hosts__title">Hosted by</h3>
        <div className="event-hosts__list">
          {values.hosts.flatMap(id => {
            const host = members.find(member => member.id === id);
            if (!host) {
              return [];
            }
            return [(
              <div key={host.id} className="event-hosts__row">
                <img className="event-hosts__img" src={host.avatar} alt="" />
                <span className="event-hosts__name">{host.name}</span>
              </div>
            )];
          })}
        </div>
        <button
          type="button"
          className="event-editor__hosts-change"
          onClick={() => setIsHostsOpen(true)}
        >
          change
        </button>
      </section>
    </div>
  );

  const detailsSection = (
    <div className="event-editor__main-fields">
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
        <span className="event-editor__interests-label">#interests:</span>
        <button
          type="button"
          className={[
            'event-editor__detail-input',
            'event-editor__datetime-button',
            'event-editor__interests-field',
            values.interests.length === 0 && 'event-editor__datetime-button--empty',
          ].filter(Boolean).join(' ')}
          onClick={() => setIsInterestsOpen(true)}
        >
          {values.interests.length > 0
            ? values.interests.map(interest => `#${interest}`).join(', ')
            : '(optional) #tags...'}
        </button>
      </div>
      <button type="submit" className="event-editor__submit">
        {submitLabel}
      </button>
      <EventDateTimeOverlay
        isOpen={isDateOpen}
        value={values.startTime}
        onClose={() => setIsDateOpen(false)}
        onSet={startTime => {
          update('startTime', startTime);
          setIsDateOpen(false);
        }}
      />
      <EventVenueOverlay
        isOpen={isVenueOpen}
        value={values.venueName}
        onClose={() => setIsVenueOpen(false)}
        onSet={venueName => {
          update('venueName', venueName);
          setIsVenueOpen(false);
        }}
      />
      <EventOrganiserOverlay
        isOpen={isOrganiserOpen}
        onClose={() => setIsOrganiserOpen(false)}
        onSelect={name => {
          update('community', name);
          setIsOrganiserOpen(false);
        }}
      />
      <EventHostsOverlay
        isOpen={isHostsOpen}
        selectedIds={values.hosts}
        onClose={() => setIsHostsOpen(false)}
        onSet={hosts => {
          update('hosts', hosts);
          setIsHostsOpen(false);
        }}
      />
      <EventInterestsOverlay
        isOpen={isInterestsOpen}
        selected={values.interests}
        onClose={() => setIsInterestsOpen(false)}
        onSet={nextInterests => {
          update('interests', nextInterests);
          setIsInterestsOpen(false);
        }}
      />
    </div>
  );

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
          <h1 className="event-editor__stacked-title">{pageTitle}</h1>
          <div className="event-page__hero">
            <div className="event-page__stacked-image">{imageTile('')}</div>
            {introSection}
          </div>
          {detailsSection}
        </ColumnsLayout.Main>
        <ColumnsLayout.Aside>
          <div className="event-editor__aside">
            <h1 className="event-editor__aside-title">{pageTitle}</h1>
            <div className="event-page__aside-image">{imageTile('')}</div>
            {asideFields}
            <button type="submit" className="event-editor__stacked-submit">
              {submitLabel}
            </button>
          </div>
        </ColumnsLayout.Aside>
      </ColumnsLayout>
    </form>
  );
}

function getCalendarParts(value: string) {
  const parsed = value ? new Date(value) : null;
  const date = parsed && !Number.isNaN(parsed.getTime()) ? parsed : new Date();

  return {
    month: date.toLocaleDateString('en-US', { month: 'short' }),
    day: date.toLocaleDateString('en-US', { day: '2-digit' }),
  };
}

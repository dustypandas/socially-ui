import { useLayoutEffect, useRef, useState } from 'react';
import eventPhotoPlaceholder from '@src/assets/event-photo-placeholder.webp';
import { ColumnsLayout, MembersSmallList, SectionTitle } from '@src/components';
import { members } from '@src/data/stores/dummyData';
import { CommunityOrganisersOverlay } from './components';
import './community-editor.css';

export type CommunityEditorValues = {
  name: string;
  imageUrl: string;
  description: string;
  organisers: string[];
  memberCount: number;
  rating: number;
  ratingCount: number;
};

export type CommunityEditorPropValues = Partial<Omit<CommunityEditorValues, 'organisers'>> & {
  organisers: string[];
};

const EMPTY_VALUES: CommunityEditorValues = {
  name: '',
  imageUrl: '',
  description: '',
  organisers: [],
  memberCount: 0,
  rating: 0,
  ratingCount: 0,
};

type CommunityEditorProps = {
  mode: 'create' | 'edit';
  initialValues: CommunityEditorPropValues;
  submitLabel: string;
};

export function CommunityEditor({
  mode,
  initialValues,
  submitLabel,
}: CommunityEditorProps) {
  const [values, setValues] = useState<CommunityEditorValues>(() => ({
    ...EMPTY_VALUES,
    ...initialValues,
  }));
  const [isOrganisersOpen, setIsOrganisersOpen] = useState(false);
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

  const fieldId = (name: string) => `community-${mode}-${name}`;
  const pageTitle = mode === 'edit' ? 'Update community' : 'Create a Community';

  const update = <K extends keyof CommunityEditorValues>(
    key: K,
    value: CommunityEditorValues[K],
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

  const selectedOrganisers = values.organisers.flatMap(id => {
    const member = members.find(entry => entry.id === id);
    return member ? [member] : [];
  });

  const submitButton = (className: string) => (
    <button type="submit" className={className}>
      {submitLabel}
    </button>
  );

  return (
    <form className="community-editor__form" onSubmit={handleSubmit}>
      <section className="community-page">
        <div id="community-hero" className="width-container community-page__hero">
          <ColumnsLayout>
            <ColumnsLayout.Main>
              <h1 className="community-editor__page-title">{pageTitle}</h1>
              <div className="community-hero community-editor__image">
                <input
                  ref={imageInputRef}
                  id={fieldId('image')}
                  name="image"
                  type="file"
                  accept="image/*"
                  className="community-editor__image-input"
                  onChange={handleImageSelect}
                />
                <img
                  className="community-hero__image"
                  src={values.imageUrl || eventPhotoPlaceholder}
                  alt=""
                />
                <div className="community-editor__image-actions">
                  {values.imageUrl ? (
                    <>
                      <button
                        type="button"
                        className="community-editor__image-action"
                        onClick={openImagePicker}
                      >
                        change
                      </button>
                      <button
                        type="button"
                        className="community-editor__image-action"
                        onClick={handleImageRemove}
                      >
                        remove
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="community-editor__image-action"
                      onClick={openImagePicker}
                    >
                      add header image
                    </button>
                  )}
                </div>
              </div>
            </ColumnsLayout.Main>
            <ColumnsLayout.Aside asideWidth="min(380px, 38%)">
              <div className="community-intro">
                <input
                  id={fieldId('name')}
                  name="name"
                  type="text"
                  className="community-intro__title community-editor__title-input"
                  placeholder="Community name..."
                  value={values.name}
                  onChange={event => update('name', event.target.value)}
                  required
                />

                {/* <div className="community-intro__actions-container">
                  {submitButton('community-editor__stacked-submit')}
                </div> */}
              </div>
              <section className="community-organisers community-editor__organisers">
                <h3 className="community-organisers__title">Organisers</h3>
                <MembersSmallList
                  members={selectedOrganisers.map(member => ({
                    id: member.id,
                    label: member.name,
                    image: member.avatar,
                  }))}
                />
                <button
                  type="button"
                  className="community-editor__organisers-change"
                  onClick={() => setIsOrganisersOpen(true)}
                >
                  change
                </button>
              </section>
            </ColumnsLayout.Aside>
          </ColumnsLayout>
        </div>

        <div className="width-container community-page__content">
          <ColumnsLayout>
            <ColumnsLayout.Main>
              <div className="community-panel-about">
                <section className="community-section-about">
                  <SectionTitle title="Who We Are" hideMore />
                  <textarea
                    ref={descriptionRef}
                    id={fieldId('description')}
                    name="description"
                    rows={1}
                    className="community-section-about__content community-editor__description"
                    placeholder="Community description..."
                    value={values.description}
                    onChange={event => update('description', event.target.value)}
                    required
                  />
                  {submitButton('community-editor__submit')}
                </section>
              </div>
            </ColumnsLayout.Main>
            <ColumnsLayout.Aside sticky={58} asideWidth="min(380px, 38%)">
              <div className="community-page__aside">

              </div>
            </ColumnsLayout.Aside>
          </ColumnsLayout>
        </div>
      </section>

      <CommunityOrganisersOverlay
        isOpen={isOrganisersOpen}
        selectedIds={values.organisers}
        onClose={() => setIsOrganisersOpen(false)}
        onSet={organisers => {
          update('organisers', organisers);
          setIsOrganisersOpen(false);
        }}
      />
    </form>
  );
}

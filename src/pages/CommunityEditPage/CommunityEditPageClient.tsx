import { PageLayout } from '@src/components';
import { CommunityEditor, type CommunityEditorPropValues } from './CommunityEditor';
import './community-editor.css';

const CREATE_COMMUNITY_MOCK_INITIAL_VALUES: CommunityEditorPropValues = {
  organisers: ['organiser-peter'],
};

const EDIT_COMMUNITY_MOCK_INITIAL_VALUES: CommunityEditorPropValues = {
  name: 'Polylogue Madrid: share • learn • inspire',
  imageUrl: './assets/dummy-data/community-polylogue.avif',
  description: 'Meet people who share diverse interests, eclectic curiosities, and uncommon perspectives. Fortnightly Lightning Talks with short presentations and open questions.',
  organisers: ['organiser-achi', 'organiser-peter', 'organiser-maria'],
  memberCount: 841,
  rating: 4.7,
  ratingCount: 188,
};

type CommunityEditPageClientProps = {
  variant?: 'edit';
};

export function CommunityEditPageClient({ variant }: CommunityEditPageClientProps) {
  const isEdit = variant === 'edit';

  return (
    <PageLayout hasStaticHeader headerVariant="loggedIn">
      <CommunityEditor
        mode={isEdit ? 'edit' : 'create'}
        initialValues={isEdit ? EDIT_COMMUNITY_MOCK_INITIAL_VALUES : CREATE_COMMUNITY_MOCK_INITIAL_VALUES}
        submitLabel={isEdit ? 'Save community' : 'Create community'}
      />
    </PageLayout>
  );
}

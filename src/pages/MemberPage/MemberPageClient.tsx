import { ColumnsLayout, PageLayout } from '@src/components';
import {
  MemberProfile,
  MemberAbout,
  MemberCommunities,
  MemberInterests,
} from './components';
import { MemberPageClientProps, useMemberPageStates } from './useMemberPageStates';
import './member-page.css';

export function MemberPageClient({ variant }: MemberPageClientProps) {
  const { memberPageData, interests, communities } = useMemberPageStates({ variant });

  if (!memberPageData) {
    return null;
  }

  const headerVariant = !variant || variant === 'public' ? 'loggedOut' : 'loggedIn';

  return (
    <PageLayout hasStaticHeader headerVariant={headerVariant}>
      <section className="member-page">
        <div className="width-container">
          <ColumnsLayout>
            <ColumnsLayout.Aside sticky>
              <MemberProfile member={memberPageData} />
            </ColumnsLayout.Aside>
            <ColumnsLayout.Main>
              <div className="member-page__divider--hidden" />
              <MemberInterests interests={interests} />
              <div className="member-page__divider--hidden" />
              <MemberCommunities communities={communities} />
              <MemberAbout questionAnswers={memberPageData.questionAnswers} />
            </ColumnsLayout.Main>
          </ColumnsLayout>
        </div>
      </section>
    </PageLayout>
  );
}

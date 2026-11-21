import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import './index.css';
import { SessionProvider } from './providers/SessionProvider';
import {
  CommunitiesPageClient,
  CommunityEditPageClient,
  CommunityPageClient,
  EventEditPageClient,
  EventPageClient,
  EventsPageClient,
  HomePage,
  LandingPage,
  IndexPage,
  InterestsPageClient,
  InterestPageClient,
  AccountSettingsPage,
  UnsubscribeDigestPage,
  LoginPage,
  MemberPageClient,
  ResetPasswordPage,
  JoinFinalPage,
  JoinPage,
} from './pages';
import {
  PrevCommunityPage,
  PrevEventPage,
} from './pages-ui';
import { EmailPreviewPage } from './pages-ui/_emails/EmailPreviewPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <SessionProvider>
        <Routes>
          {/* part 0.1 - concept arts */}
          <Route path='/' element={<IndexPage />} />
          <Route path='/landing-ui' element={<LandingPage />} />
          <Route path='/home-ui' element={<HomePage />} />
          <Route path='/home-ui-empty' element={<HomePage variant="empty" />} />
          <Route path='/home-ui-full' element={<HomePage variant="full" />} />
          <Route path='/interests-ui' element={<InterestsPageClient />} />
          <Route path='/one-interest-ui' element={<InterestPageClient />} />
          <Route path='/one-interest-ui-empty' element={<InterestPageClient variant="empty" />} />
          <Route path='/one-interest-ui-follower' element={<InterestPageClient variant="follower" />} />
          <Route path='/events-ui' element={<EventsPageClient />} />
          <Route path='/one-event-ui' element={<EventPageClient />} />
          <Route path='/one-event-ui-empty' element={<EventPageClient variant="empty" />} />
          <Route path='/one-event-ui-public' element={<EventPageClient variant="public" />} />
          <Route path='/one-event-ui-member' element={<EventPageClient variant="member" />} />
          <Route path='/one-event-ui-attending' element={<EventPageClient variant="attending" />} />
          <Route path='/one-event-ui-host' element={<EventPageClient variant="host" />} />
          <Route path='/one-event-ui-past' element={<EventPageClient variant="past" />} />
          <Route path='/one-event-ui-rejected' element={<EventPageClient variant="rejected" />} />
          <Route path='/communities-ui' element={<CommunitiesPageClient />} />
          <Route path='/one-community-ui' element={<CommunityPageClient />} />
          <Route path='/one-community-ui-empty' element={<CommunityPageClient variant="empty" />} />
          <Route path='/one-community-ui-public' element={<CommunityPageClient variant="public" />} />
          <Route path='/one-community-ui-member' element={<CommunityPageClient variant="member" />} />
          <Route path='/one-community-ui-organiser' element={<CommunityPageClient variant="organiser" />} />
          <Route path='/one-community-ui-rejected' element={<CommunityPageClient variant="rejected" />} />
          <Route path='/one-member-ui' element={<MemberPageClient />} />
          <Route path='/members/:memberSlug' element={<MemberPageClient />} />
          <Route path='/one-member-ui-empty' element={<MemberPageClient variant="empty" />} />
          <Route path='/one-member-ui-related' element={<MemberPageClient variant="related" />} />
          <Route path='/one-member-ui-admin' element={<MemberPageClient variant="admin" />} />
          {/* part 0.2 - auth, member critial path funnel */}
          <Route path='/login-ui' element={<LoginPage />} />
          <Route path='/reset-password-ui' element={<ResetPasswordPage />} />
          <Route path='/reset-password-final-ui' element={<ResetPasswordPage initialStep="final" />} />
          <Route path='/join-ui' element={<JoinPage />} />
          <Route path='/join-verify-ui' element={<JoinPage initialStep="verify" />} />
          <Route path='/join-final-ui' element={<JoinFinalPage />} />
          {/* part 0.4 - weekly digest */}
          <Route path='/account-settings-ui' element={<AccountSettingsPage />} />
          <Route path='/unsubscribe-digest-ui' element={<UnsubscribeDigestPage />} />
          <Route path='/unsubscribe-digest-ui-invalid' element={<UnsubscribeDigestPage isInvalid />} />
          {/* part 0.5 - create content */}
          <Route path='/create-event-ui' element={<EventEditPageClient />} />
          <Route path='/edit-event-ui' element={<EventEditPageClient variant="edit" />} />
          <Route path='/create-community-ui' element={<CommunityEditPageClient />} />
          <Route path='/edit-community-ui' element={<CommunityEditPageClient variant="edit" />} />
          {/* emails */}
          <Route path='/emails-preview-ui' element={<EmailPreviewPage />} />
          {/* prev */}
          <Route path='/prev-community-ui' element={<PrevCommunityPage />} />
          <Route path='/prev-event-ui' element={<PrevEventPage />} />
          {/* default invalid? */}
        </Routes>
      </SessionProvider>
    </HashRouter>
  </StrictMode>,
)

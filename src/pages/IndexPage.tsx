export function IndexPage() {
  return (<div style={{ padding: '5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <a href='#/landing-ui'>Landing</a>
      <span>
        &emsp;<a href='#/home-ui'>Home</a>
        &emsp;&emsp;&emsp;<a href='#/home-ui-empty'>(empty)</a>
        &emsp;&emsp;&emsp;<a href='#/home-ui-full'>(full)</a>
      </span>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <a href='#/interests-ui'>Interests ui</a>
      <span>
        &emsp;<a href='#/one-interest-ui'>One Interest ui</a>
        &emsp;&emsp;&emsp;<a href='#/one-interest-ui-empty'>(empty)</a>
        &emsp;&emsp;&emsp;<a href='#/one-interest-ui-follower'>(follower)</a>
      </span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <a href='#/events-ui'>Events ui</a>
      <span>
        &emsp;<a href='#/one-event-ui'>One Event ui (visitor)</a>
        &emsp;&emsp;&emsp;<a href='#/one-event-ui-empty'>(empty)</a>
        &emsp;&emsp;&emsp;<a href='#/one-event-ui-public'>(public)</a>
        &emsp;&emsp;&emsp;<a href='#/one-event-ui-member'>(member)</a>
        &emsp;&emsp;&emsp;<a href='#/one-event-ui-attending'>(attending)</a>
        &emsp;&emsp;&emsp;<a href='#/one-event-ui-host'>(host)</a>
        &emsp;&emsp;&emsp;<a href='#/one-event-ui-past'>(past)</a>
        &emsp;&emsp;&emsp;<a href='#/one-event-ui-rejected'>(rejected)</a>
      </span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <a href='#/communities-ui'>Communities ui</a>
      <span>
        &emsp;<a href='#/one-community-ui'>One Community ui (visitor)</a>
        &emsp;&emsp;&emsp;<a href='#/one-community-ui-empty'>(empty)</a>
        &emsp;&emsp;&emsp;<a href='#/one-community-ui-public'>(public)</a>
        &emsp;&emsp;&emsp;<a href='#/one-community-ui-member'>(member)</a>
        &emsp;&emsp;&emsp;<a href='#/one-community-ui-organiser'>(organiser)</a>
        &emsp;&emsp;&emsp;<a href='#/one-community-ui-rejected'>(rejected)</a>
      </span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <span>
        <a href='#/one-member-ui'>One Member ui visitor</a>
        &emsp;&emsp;&emsp;<a href='#/one-member-ui-empty'>(empty)</a>
        &emsp;&emsp;&emsp;<a href='#/one-member-ui-related'>(related)</a>
        &emsp;&emsp;&emsp;<a href='#/one-member-ui-admin'>(admin)</a>
      </span>
    </div>

    <br/>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <span>
        <a href='#/create-event-ui'>Create event</a>
        &emsp;&emsp;&emsp;<a href='#/edit-event-ui'>(edit existing)</a>
      </span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <span>
        <a href='#/create-community-ui'>Create community</a>
        &emsp;&emsp;&emsp;<a href='#/edit-community-ui'>(edit existing)</a>
      </span>
    </div>

    <br/>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <a href='#/login-ui'>Login ui</a>
      <span>
        &emsp;<a href='#/reset-password-ui'>Reset password ui</a>
        &emsp;&emsp;&emsp;<a href='#/reset-password-final-ui'>Reset password final step</a>
      </span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <a href='#/join-ui'>Join ui</a>
      <span>
        &emsp;<a href='#/join-verify-ui'>Join verify</a>
        &emsp;&emsp;&emsp;<a href='#/join-final-ui'>Join final step</a>
      </span>
    </div>

    <br/>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <a href='#/account-settings-ui'>Account settings ui</a>
      <span>
        &emsp;<a href='#/unsubscribe-digest-ui'>Unsubscribe digest ui</a>
        &emsp;&emsp;&emsp;<a href='#/unsubscribe-digest-ui-invalid'>(invalid token)</a>
      </span>
    </div>

    <br/>
    <a href='#/emails-preview-ui'>Email templates</a>
    <br/>
    <br/>
    <br/>
    <a href='#/prev-community-ui'>Prev Community page ui</a>
    <a href='#/prev-event-ui'>Prev Event page ui</a>
  </div>);
}

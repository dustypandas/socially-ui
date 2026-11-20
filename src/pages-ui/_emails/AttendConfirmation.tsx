import { EmailLayout } from './EmailLayout';

type Props = {
  eventTitle: string;
  imageUrl: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueAddress: string;
  eventUrl: string;
};

const fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, sans-serif';

export const subject = ({ eventTitle }: Props) =>
  `👍 See you at: ${eventTitle}`;

export const content = ({
  eventTitle,
  imageUrl,
  dateLabel,
  timeLabel,
  venueName,
  venueAddress,
  eventUrl,
}: Props) => (
  <EmailLayout>
    <div style={{ paddingBottom: 8 }}>
      <img
        src="./assets/logo-socially.png"
        height={40}
        style={{
          display: 'block',
          height: 40,
          width: 'auto',
        }}
      />
    </div>
    <div
      style={{
        fontFamily,
        fontSize: 16,
        fontWeight: 400,
        color: '#151515',
        marginTop: 0,
        marginBottom: 0,
        paddingBottom: 16,
      }}
    >
      You’re In
    </div>
    <table width="100%" cellPadding={0} cellSpacing={0}>
      <tbody>
        <tr>
          <td
            valign="top"
            width={160}
            style={{ paddingRight: 16 }}
          >
            <img
              src={imageUrl}
              width={160}
              height={160}
              style={{
                display: 'block',
                width: 160,
                height: 160,
                objectFit: 'cover',
                objectPosition: 'center center',
              }}
            />
          </td>
          <td valign="top">
            <div
              style={{
                fontFamily,
                fontSize: 22,
                fontWeight: 600,
                color: '#151515',
                marginTop: 0,
                marginBottom: 0,
                paddingBottom: 12,
              }}
            >
              {eventTitle}
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 16,
                fontWeight: 400,
                color: '#151515',
                marginTop: 0,
                marginBottom: 0,
              }}
            >
              {dateLabel}
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 16,
                fontWeight: 400,
                color: '#151515',
                marginTop: 0,
                marginBottom: 0,
                paddingBottom: 12,
              }}
            >
              {timeLabel}
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 16,
                fontWeight: 400,
                color: '#151515',
                marginTop: 0,
                marginBottom: 0,
              }}
            >
              {venueName}
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 14,
                fontWeight: 400,
                color: '#757575',
                marginTop: 0,
                marginBottom: 0,
                paddingBottom: 16,
              }}
            >
              {venueAddress}
            </div>
            <div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venueName}, ${venueAddress}`)}`}
                target="_blank"
                style={{
                  fontFamily,
                  fontSize: 16,
                  fontWeight: 400,
                  color: '#151515',
                  paddingRight: 16,
                }}
              >
                View directions
              </a>
              <a
                href={eventUrl}
                target="_blank"
                style={{
                  fontFamily,
                  fontSize: 16,
                  fontWeight: 400,
                  color: '#151515',
                }}
              >
                View event
              </a>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <div
      style={{
        fontFamily,
        fontSize: 14,
        fontWeight: 400,
        color: '#757575',
        marginTop: 0,
        marginBottom: 0,
        paddingTop: 24,
      }}
    >
      Welcome and look forward to seeing you!
    </div>
  </EmailLayout>
);

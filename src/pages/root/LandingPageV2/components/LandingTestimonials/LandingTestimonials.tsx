import IconStar from '@src/assets/icon-star.svg?react';
import { LandingSectionTitle } from '../LandingSectionTitle/LandingSectionTitle';
import './landing-testimonials.css';

const MAX_TESTIMONIALS = 5;

const TESTIMONIALS = [
  {
    name: 'Olivia',
    imageUrl: '/assets/dummy-data/member-olivia.jpg',
    dateLabel: '12 Nov 2026',
    ratingValue: 5,
    content: 'I came for a poetry night and left with people I now see every week. It felt easy, and not like networking.',
  },
  {
    name: 'Marco',
    imageUrl: '/assets/dummy-data/member-sam.jpg',
    dateLabel: '3 Dec 2026',
    ratingValue: 5,
    content: 'After a year in Madrid I still knew almost nobody. One Sunday walk later, I had a small group that actually meets.',
  },
  {
    name: 'Lucy',
    imageUrl: '/assets/dummy-data/member-lucy.jpg',
    dateLabel: '18 Dec 2026',
    ratingValue: 4,
    content: 'The events are small enough to talk to people. I found a wine table, then a climbing morning, then friends.',
  },
  {
    name: 'Maria',
    imageUrl: '/assets/dummy-data/member-maria.jpg',
    dateLabel: '21 Dec 2026',
    ratingValue: 5,
    content: 'Bachata on a Thursday turned into a regular group. We still meet, even when there is no class.',
  },
  {
    name: 'Caro',
    imageUrl: '/assets/dummy-data/member-caro.jpg',
    dateLabel: '23 Dec 2026',
    ratingValue: 5,
    content: 'I joined for jazz, then stayed for the people. It is the first time Madrid has felt like a place I belong.',
  },
] as const;

export function LandingTestimonials() {
  return (
    <section className="landing-testimonials">
      <div className="width-container">
        <div className="landing-page__divider" />
        <div className="landing-testimonials__row">
          <div className="landing-testimonials__intro">
            <LandingSectionTitle title={'Long Term Communities, Long Term Friends <span class="text--full-color">🌿</span>'} />
            <div className="landing-testimonials__intro-text">
              {/* Socially is a small experiment by people living in Madrid, made for anyone still building a circle here. */}
              <div>How does it feel to be a resident in a foreign city, to build a new life from a fresh, blank canvas?</div>
              <div>Come join us in our little experiment - one event at a time - to create the kind of community we'd love to be a part of, in our shared new home. <span className="text--full-color">🦖</span></div>
            </div>
          </div>
          <div className="landing-testimonials__list">
            {TESTIMONIALS.slice(0, MAX_TESTIMONIALS).map(testimonial => (
              <article key={testimonial.name} className="landing-testimonials__item">
                <img className="landing-testimonials__avatar" src={testimonial.imageUrl} />
                <div className="landing-testimonials__details">
                  <div className="landing-testimonials__name">{testimonial.name}</div>
                  <div className="landing-testimonials__content">{testimonial.content}</div>
                  <div className="landing-testimonials__meta">
                    <div className="landing-testimonials__stars">
                      {Array.from({ length: testimonial.ratingValue }, (_, index) => (
                        <IconStar key={index} className="landing-testimonials__star" />
                      ))}
                    </div>
                    <div className="landing-testimonials__date">{testimonial.dateLabel}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

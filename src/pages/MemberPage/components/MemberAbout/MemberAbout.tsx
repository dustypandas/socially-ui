import { SectionTitle } from '@src/components/SectionTitle/SectionTitle';
import type { MemberQuestionAnswer } from '@src/common-libs/types';
import './member-about.css';

type MemberAboutProps = {
  questionAnswers: Pick<MemberQuestionAnswer, 'question' | 'answer'>[];
};

export function MemberAbout({ questionAnswers }: MemberAboutProps) {
  if (questionAnswers.length === 0) {
    return null;
  }

  return (
    <section className="member-about">
      <SectionTitle title="About" moreHref="#" />
      <dl className="member-about__list">
        {questionAnswers.map(item => (
          <div key={item.question} className="member-about__item">
            <dt className="member-about__key">{item.question}</dt>
            <dd className="member-about__value">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { getJoinCommunityContextSubtitle } from '@src/common-libs/helpers';
import { AUTH_INTENTS } from '@src/common-libs/types';
import { Overlay } from '@src/components';
import { getSessionUserQuestionAnswers, joinCommunity } from '@src/data';
import type { CommunityOverlayJoinProps } from './CommunityOverlayJoin';
import './community-overlay-join.css';

type FetchUserQuestionResponsesState = 'idle' | 'loading' | 'complete';
type JoinStatus = 'idle' | 'loading';

export function CommunityOverlayJoinQuestions({
  communityId,
  communityName,
  entryConditions,
  intent,
  isOpen,
  onClose,
  onJoinSuccess,
  hasCompleted,
}: Omit<CommunityOverlayJoinProps, 'hasJoinQuestions'>) {
  const questions = entryConditions?.questions ?? [];
  const [fetchUserQuestionResponsesState, setFetchUserQuestionResponsesState] =
    useState<FetchUserQuestionResponsesState>('idle');
  const [joinStatus, setJoinStatus] = useState<JoinStatus>('idle');
  const [profileResponses, setProfileResponses] = useState<Record<string, string>>({});
  const [editingQuestionIds, setEditingQuestionIds] = useState<Set<string>>(() => new Set());
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const isSubmitting = joinStatus === 'loading';
  const isLoadingQuestions = !hasCompleted && fetchUserQuestionResponsesState !== 'complete';
  const overlayTitle = hasCompleted
    ? 'All done 👍'
    : intent !== AUTH_INTENTS.communityJoin
      ? 'Members only'
      : 'Community questions';

  useEffect(() => {
    if (isOpen) {
      return;
    }

    const timer = window.setTimeout(() => {
      setFetchUserQuestionResponsesState('idle');
      setJoinStatus('idle');
      setProfileResponses({});
      setEditingQuestionIds(new Set());
      setAnswers({});
    }, 0);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || hasCompleted) {
      return;
    }

    let cancelled = false;

    const timer = window.setTimeout(() => {
      setFetchUserQuestionResponsesState('loading');

      getSessionUserQuestionAnswers()
        .then(responses => {
          if (cancelled) {
            return;
          }

          const profileResponsesById = Object.fromEntries(
            responses.map(response => [response.questionId, response.answer]),
          );
          const initialAnswers = Object.fromEntries(
            responses.map(response => [response.questionId, response.answer]),
          );

          setProfileResponses(profileResponsesById);
          setAnswers(initialAnswers);
          setEditingQuestionIds(new Set());
          setFetchUserQuestionResponsesState('complete');
        })
        .catch(() => {
          if (!cancelled) {
            setFetchUserQuestionResponsesState('idle');
          }
        });
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [hasCompleted, isOpen]);

  function isShowingInput(questionId: string): boolean {
    return !profileResponses[questionId] || editingQuestionIds.has(questionId);
  }

  function getResolvedResponse(questionId: string): string {
    if (isShowingInput(questionId)) {
      return (answers[questionId] ?? '').trim();
    }

    return profileResponses[questionId] ?? '';
  }

  const isSubmitDisabled =
    isSubmitting
    || isLoadingQuestions
    || questions.some(
      question => question.isRequired && !getResolvedResponse(question.questionId),
    );

  const handleEdit = (questionId: string) => {
    setEditingQuestionIds(current => new Set(current).add(questionId));
    setAnswers(current => ({
      ...current,
      [questionId]: profileResponses[questionId] ?? current[questionId] ?? '',
    }));
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitDisabled) {
      return;
    }

    setJoinStatus('loading');

    try {
      const status = await joinCommunity(
        communityId,
        questions.map(question => ({
          ...question,
          response: getResolvedResponse(question.questionId),
        })),
      );
      onJoinSuccess?.(status);
      onClose();
    } catch {
      setJoinStatus('idle');
    }
  };

  return (
    <Overlay isOpen={isOpen} onClose={onClose} title={overlayTitle}>
      {hasCompleted ? (
        <div className="community-overlay-join__has-completed">
          <p className="community-overlay-join__subtitle">
            {intent === AUTH_INTENTS.eventAttend
              ? 'One of the hosts will review your request, and we\'ll send you more details about this event once you are approved'
              : 'One of the organisers will review your request soon'}
          </p>
          <button
            type="button"
            className="community-overlay-join__submit"
            onClick={onClose}
          >
            Continue
          </button>
        </div>
      ) : (
        <form
          className="community-overlay-join__form"
          onSubmit={handleSubmit}
        >
          {intent !== AUTH_INTENTS.communityJoin && (
            <p className="community-overlay-join__subtitle">
              {`Join ${communityName} to ${getJoinCommunityContextSubtitle(intent)}?`}
            </p>
          )}
          {isLoadingQuestions ? (
            <div className="community-overlay-join__loading" />
          ) : questions.map(question => (
            <div key={question.questionId} className="community-overlay-join__field">
              <label
                htmlFor={`community-join-${question.questionId}`}
                className="community-overlay-join__label"
              >
                {question.question}
                {question.isRequired && (
                  <span className="community-overlay-join__label-required"> *</span>
                )}
              </label>
              {isShowingInput(question.questionId) ? (
                <input
                  id={`community-join-${question.questionId}`}
                  name={question.questionId}
                  type="text"
                  className="community-overlay-join__input"
                  value={answers[question.questionId] ?? ''}
                  onChange={event => setAnswers(current => ({
                    ...current,
                    [question.questionId]: event.target.value,
                  }))}
                  disabled={isSubmitting}
                  required={question.isRequired}
                />
              ) : (
                <div className="community-overlay-join__response">
                  <span className="community-overlay-join__response-text">
                    {profileResponses[question.questionId]}
                  </span>
                  <button
                    type="button"
                    className="community-overlay-join__edit"
                    onClick={() => handleEdit(question.questionId)}
                    disabled={isSubmitting}
                  >
                    edit
                  </button>
                </div>
              )}
            </div>
          ))}
          <button
            type="submit"
            className={[
              'community-overlay-join__submit',
              isSubmitting && 'community-overlay-join__submit--loading',
            ].filter(Boolean).join(' ')}
            disabled={isSubmitDisabled}
          >
            Request to Join
          </button>
        </form>
      )}
    </Overlay>
  );
}

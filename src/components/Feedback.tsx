export type FeedbackState = {
  type: 'success' | 'error' | 'info';
  message: string;
};

type FeedbackProps = {
  feedback: FeedbackState | null;
};

export function Feedback({ feedback }: FeedbackProps) {
  if (!feedback) {
    return null;
  }

  return (
    <div className={`feedback-message feedback-${feedback.type}`} role="status">
      {feedback.message}
    </div>
  );
}

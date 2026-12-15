type NoContentDisplayedProps = {
  title?: string;
  description?: string;
  onAction?: () => void;
  actionLabel?: string;
};

export default function NoContentDisplayed({
  title = "Module under construction",
  description = "This experiment has not been published yet. Select another topic from the sidebar to explore the lab.",
  onAction,
  actionLabel = "Back to overview",
}: NoContentDisplayedProps) {
  return (
    <section className="ncd_container" aria-live="polite">
      <div className="ncd_card">
        <span className="ncd_eyebrow">Empty State</span>
        <h2 className="ncd_title">{title}</h2>
        <p className="ncd_description">{description}</p>

        {onAction && (
          <button type="button" className="ncd_btn" onClick={onAction}>
            {actionLabel}
          </button>
        )}
      </div>
    </section>
  );
}
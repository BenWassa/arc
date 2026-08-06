import { SITE } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="eyebrow">Standing note</p>
        <blockquote>{SITE.standingNote}</blockquote>
        <p className="site-footer__note">{SITE.standingNoteAside}</p>
      </div>

      <div className="document-status">
        <span className="document-status__dot" aria-hidden="true" />
        <div>
          <strong>Active manifesto</strong>
          <p>Revise freely. A manifesto that cannot be edited is a cage, not a compass.</p>
          <p>
            <time dateTime={SITE.revision.datetime}>{SITE.revision.label}</time>
          </p>
        </div>
      </div>
    </footer>
  );
}

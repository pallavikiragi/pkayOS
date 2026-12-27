import { AboutContent } from './AboutContent';

interface ProfilePageProps {
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  isMaximized: boolean;
}

export function ProfilePage({
  onClose,
  onMinimize,
  onToggleMaximize,
  isMaximized,
}: ProfilePageProps) {
  return (
    <section
      className={`desktop__profile${isMaximized ? '' : ' desktop__profile--windowed'}`}
      aria-label="Profile"
    >
      <div className="profile-page">
        <header className="os-window__titlebar">
          <button
            type="button"
            className="os-window__close"
            onClick={onClose}
            aria-label="Close window"
          >
            ×
          </button>
          <div className="os-window__titlebar-drag">
            <span className="os-window__title">ABOUT.TXT</span>
          </div>
          <div className="os-window__controls">
            <button
              type="button"
              className="os-window__control os-window__minimize"
              onClick={onMinimize}
              aria-label="Minimize window"
              title="Minimize"
            />
            <button
              type="button"
              className={`os-window__control os-window__maximize${isMaximized ? ' os-window__maximize--active' : ''}`}
              onClick={onToggleMaximize}
              aria-label={isMaximized ? 'Restore window' : 'Maximize window'}
              title={isMaximized ? 'Restore' : 'Maximize'}
            />
          </div>
        </header>
        <div className="profile-page__body">
          <AboutContent />
        </div>
        <footer className="profile-page__status">
          PROFILE DOCUMENT · STATUS: READ ONLY
        </footer>
      </div>
    </section>
  );
}

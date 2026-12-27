import { useEffect, useState, useRef, useCallback } from 'react';
import { DESIGN_MENU_ITEMS, SOUND_MENU_ITEMS } from '../data/content';
import { ABOUT_RESUME } from '../data/about';
import type { OSMode, WindowKind, OSWindow } from '../types';
import navLogo from '../assets/navigation/logo.svg';
import batteryIcon from '../assets/navigation/battery.svg';
import wifiIcon from '../assets/navigation/wifi.svg';
import searchIcon from '../assets/navigation/search.svg';

interface MenuBarProps {
  mode: OSMode;
  activePage: 'home' | 'profile';
  folderLayout: 'floating' | 'window';
  onToggleMode: () => void;
  onFolderLayoutChange: (layout: 'floating' | 'window') => void;
  onOpenPage: (kind: WindowKind, archiveType?: OSWindow['archiveType']) => void;
  onShowHome: () => void;
  onShowProfile: () => void;
}

export function MenuBar({
  mode,
  activePage,
  folderLayout,
  onToggleMode,
  onFolderLayoutChange,
  onOpenPage,
  onShowHome,
  onShowProfile,
}: MenuBarProps) {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }),
      );
      setDate(
        now.toLocaleDateString('en-GB', {
          weekday: 'short',
          day: '2-digit',
          month: 'short',
        }),
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubItemClick = useCallback((subItem: string) => {
    setActiveMenu(null);
    const item = subItem.toLowerCase();

    // ARCHIVE
    if (item === 'all projects') onOpenPage('archive', 'all');
    else if (item === 'featured work') onOpenPage('archive', 'feature');
    else if (item === 'studio work') onOpenPage('archive', 'studio');
    else if (item === 'experiments') onOpenPage('experiments');
    
    // NETWORK
    else if (item === 'collaborations') onOpenPage('collaborations');
    else if (item === 'socials') onOpenPage('socials');
    else if (item === 'contact') onOpenPage('contact');
    else if (item === 'clients') onOpenPage('clients');

    // MEMORY
    else if (item === 'about') onOpenPage('about');
    else if (item === 'resume') onOpenPage('resume');
    else if (item === 'journey') onOpenPage('journey');
    else if (item === 'logs') onOpenPage('logs');
    else if (item === 'inspirations') onOpenPage('inspirations');
    else if (item === 'writings') onOpenPage('writings');
  }, [onOpenPage]);

  const menuItems = mode === 'design' ? DESIGN_MENU_ITEMS : SOUND_MENU_ITEMS;
  const activeMenuItems = menuItems.find((m) => m.label === activeMenu)?.items;

  return (
    <header className="menu-bar">
      <nav className="menu-bar__left" aria-label="System menu" ref={menuRef}>
        <img className="menu-bar__logo" src={navLogo} alt="" />
        <button type="button" className="menu-bar__brand" onClick={() => setActiveMenu(null)}>
          <strong>PALLAVI OS</strong>
        </button>
        <span className="menu-bar__slash" aria-hidden="true">/</span>
        {[
          { label: 'Home', active: activePage === 'home' },
          { label: 'Archive', active: false },
          { label: 'Profile', active: activePage === 'profile' },
          { label: 'Resume', active: false },
        ].map((menu) => (
          <div key={menu.label} className="menu-bar__container">
            <button
              type="button"
              className={`menu-bar__item ${menu.active ? 'menu-bar__item--active' : ''}`}
              onClick={() => {
                if (menu.label === 'Archive') onOpenPage('archive', 'all');
                if (menu.label === 'Resume') {
                  setActiveMenu(null);
                  onOpenPage('resume');
                }
                if (menu.label === 'Profile') {
                  setActiveMenu(null);
                  onShowProfile();
                }
                if (menu.label === 'Home') {
                  setActiveMenu(null);
                  onShowHome();
                }
              }}
            >
              {menu.label}
            </button>
          </div>
        ))}

        {activeMenu && (
          <div className="mega-menu">
            <div className="mega-menu__left">
              <div className="mega-menu__profile">
                <span className="mega-menu__name">Pallavi Kiragi</span>
                <span className="mega-menu__role">Interaction Designer</span>
                <span className="mega-menu__role">Generalist</span>
                <span className="mega-menu__role">UX</span>
                <span className="mega-menu__role">Artist</span>
                <span className="mega-menu__location">Located in Bangalore, India</span>
              </div>
            </div>
            <div className="mega-menu__right">
              {activeMenuItems ? (
                <div className="mega-menu__grid">
                  {activeMenuItems.map((subItem) => (
                    <button 
                      key={subItem} 
                      type="button" 
                      className="mega-menu__item"
                      onClick={() => handleSubItemClick(subItem)}
                    >
                      {subItem}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mega-menu__empty">
                  Select a category to explore the OS.
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
      <div className="menu-bar__controls">
        <div className="menu-bar__system-icons" role="group" aria-label="Contact links and system status">
          <a
            className="menu-bar__social-link"
            href={`mailto:${ABOUT_RESUME.contact.email}`}
            aria-label="Email Pallavi"
            title="Email"
          >
            <svg
              className="menu-bar__contact-icon"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v.38l-10 6.25L2 5.88V5.5Zm0 2.74V18.5A1.5 1.5 0 0 0 3.5 20h17a1.5 1.5 0 0 0 1.5-1.5V8.24l-9.21 5.76a1.5 1.5 0 0 1-1.58 0L2 8.24Z" />
            </svg>
          </a>
          <a
            className="menu-bar__social-link"
            href="https://linkedin.com/in/pallavikiragi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pallavi on LinkedIn"
            title="LinkedIn"
          >
            <svg
              className="menu-bar__contact-icon"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
          </a>
          <span className="menu-bar__divider" aria-hidden="true" />
          <img src={batteryIcon} alt="" />
          <img src={wifiIcon} alt="" />
          <img src={searchIcon} alt="" />
        </div>
        <span className="menu-bar__date">{date}</span>
        <div className="menu-bar__clock" aria-live="polite">
          {time}
        </div>
        <div className="menu-bar__layout-toggle" role="group" aria-label="Folder layout">
          <button
            type="button"
            className={`menu-bar__layout-option${folderLayout === 'floating' ? ' menu-bar__layout-option--active' : ''}`}
            aria-pressed={folderLayout === 'floating'}
            onClick={() => onFolderLayoutChange('floating')}
          >
            FLOATING
          </button>
          <button
            type="button"
            className={`menu-bar__layout-option${folderLayout === 'window' ? ' menu-bar__layout-option--active' : ''}`}
            aria-pressed={folderLayout === 'window'}
            onClick={() => onFolderLayoutChange('window')}
          >
            WINDOW
          </button>
        </div>
        <button
          type="button"
          className="menu-bar__music-toggle"
          aria-label={`Switch to ${mode === 'design' ? 'music' : 'design'} mode`}
          onClick={onToggleMode}
        >
          <svg
            className="menu-bar__music-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M19 3.25a.75.75 0 0 0-.93-.73l-9 2.25A.75.75 0 0 0 8.5 5.5v10.06A3.25 3.25 0 1 0 10 18.25V9.34l7.5-1.88v6.1A3.25 3.25 0 1 0 19 16.25V3.25Z" />
          </svg>
        </button>
      </div>
    </header>
  );
}

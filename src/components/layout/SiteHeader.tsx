import { useUI } from './UIProvider';
import { TransitionLink } from '../ui/TransitionLink';

export default function SiteHeader() {
  const { menuOpen, toggleMenu } = useUI();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        {/* Logo */}
        <TransitionLink
          to="/"
          className="logo-link"
          ariaLabel="Dhanis Fathan Gunawan — Home"
        >
          <span className="logo-mark">DFG</span>
          <svg className="logo-orbit" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path
                id="dfg-orbit-path"
                d="M 100,100 m -65,0 a 65,65 0 1,1 130,0 a 65,65 0 1,1 -130,0"
                fill="none"
              />
            </defs>
            <text
              fill="currentColor"
              fontSize="10"
              fontWeight="700"
              letterSpacing="3"
              style={{ textTransform: 'uppercase' }}
            >
              <textPath href="#dfg-orbit-path" startOffset="0%">
                • Dhanis Fathan Gunawan • Dhanis Fathan Gunawan
              </textPath>
            </text>
          </svg>
        </TransitionLink>

        {/* Toggle */}
        <button
          type="button"
          id="site-menu-toggle"
          className="menu-toggle cursor-pointer"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={toggleMenu}
        >
          <div className="menu-toggle__lines" aria-hidden="true">
            <span />
            <span />
          </div>
          <span className="toggle-label">
            <span className="toggle-label__inner">
              <span>MENU</span>
              <span>CLOSE</span>
            </span>
          </span>
        </button>
      </div>
    </header>
  );
}

import clubLogo from '../assets/images/dung-chung/logo/logo-clb.png'
import { trainingTitle } from '../content/site.js'
import JoinClubButton from './JoinClubButton.jsx'
import MusicToggle from './MusicToggle.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function SiteHeader({ page = 'home' }) {
  const home = page === 'home' ? '' : './index.html'

  return (
    <header className="masthead" id="trang-chu">
      <div className="wrap masthead-inner">
        <a className="brand" href={`${home}#trang-chu`}>
          <img className="brand-mark" src={clubLogo} alt="" width="48" height="48" />
          <span>VÕ CỔ TRUYỀN UTE</span>
        </a>
        <nav aria-label="Điều hướng chính">
          <a href={`${home}#trang-chu`} aria-current={page === 'home' ? 'page' : undefined}>Trang chủ</a>
          <a href={`${home}#gioi-thieu`}>Giới thiệu</a>
          <a href="./lo-trinh-tap-luyen.html" aria-current={page === 'training' ? 'page' : undefined}>{trainingTitle}</a>
          <a href="./hoat-dong.html" aria-current={page === 'activities' ? 'page' : undefined}>Hoạt động</a>
        </nav>
        <ThemeToggle />
        <JoinClubButton className="button header-action" />
        <MusicToggle />
      </div>
    </header>
  )
}

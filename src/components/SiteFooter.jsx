import { useEffect, useState } from 'react'
import clubLogo from '../assets/images/dung-chung/logo/logo-clb.png'
import { getVisitorCount } from '../visitorCounter.js'
import JoinClubButton from './JoinClubButton.jsx'

const copyrightYear = new Date().getFullYear()

function VisitCounter() {
  const [visits, setVisits] = useState({ status: 'loading', count: null })

  useEffect(() => {
    let active = true
    getVisitorCount()
      .then((count) => { if (active) setVisits({ status: 'ready', count }) })
      .catch(() => { if (active) setVisits({ status: 'unavailable', count: null }) })
    return () => { active = false }
  }, [])

  return (
    <div className="wrap footer-stats" aria-label="Thống kê lượt truy cập website">
      <div className="footer-stats-intro">
        <span className="footer-stats-icon" aria-hidden="true">◉</span>
        <div>
          <p className="footer-stats-label">Lượt truy cập website</p>
          <p className="footer-stats-note">{visits.status === 'unavailable' ? 'Chưa thể tải số liệu' : 'Đang truy cập'}</p>
        </div>
      </div>
      <strong className="footer-stats-value" role="status">
        {visits.status === 'ready' ? new Intl.NumberFormat('vi-VN').format(visits.count) : visits.status === 'loading' ? '…' : '—'}
      </strong>
    </div>
  )
}

export default function SiteFooter({ page = 'home' }) {
  const home = page === 'home' ? '' : './index.html'

  return (
    <footer className="footer">
      <div className="wrap footer-main">
        <div className="footer-about">
          <a className="footer-brand" href={`${home}#trang-chu`}>
            <img src={clubLogo} alt="" width="58" height="58" />
            <span>VÕ CỔ TRUYỀN UTE</span>
          </a>
          <p>Cùng rèn luyện, học hỏi và gắn kết qua tình yêu võ cổ truyền Việt Nam.</p>
          <span className="footer-motto">Rèn thể chất · Vững bản lĩnh</span>
        </div>
        <nav className="footer-nav" aria-label="Điều hướng cuối trang">
          <h2>Khám phá</h2>
          <a href={`${home}#trang-chu`}>Trang chủ</a>
          <a href={`${home}#gioi-thieu`}>Giới thiệu CLB</a>
          <a href="./lo-trinh-tap-luyen.html">Lộ trình – Tập luyện</a>
          <a href="./hoat-dong.html">Hoạt động</a>
        </nav>
        <div className="footer-invite">
          <h2>Hẹn gặp tại sân tập</h2>
          <p>Dù mới bắt đầu hay đã có nền tảng, bạn luôn được chào đón.</p>
          <JoinClubButton className="button footer-button">Tham gia CLB <span aria-hidden="true">↗</span></JoinClubButton>
        </div>
      </div>
      <VisitCounter />
      <div className="footer-bottom">
        <div className="wrap footer-bottom-inner">
          <p>© {copyrightYear} Võ cổ truyền UTE</p>
          <a href="#trang-chu">Về đầu trang ↑</a>
        </div>
      </div>
    </footer>
  )
}

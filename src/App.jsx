import { useEffect, useState } from 'react'
import introImage from './assets/images/trang-chu/gioi-thieu-ngan/vo-sinh-chao.jpg'
import trainingImage from './assets/images/lo-trinh-tap-luyen/buoi-tap/buoi-tap-ute.png'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import ActivityCards from './components/ActivityCards.jsx'
import HomeVideos from './components/HomeVideos.jsx'
import JoinClubButton from './components/JoinClubButton.jsx'
import { trainingTitle } from './content/site.js'
import { trainingSchedule } from './content/training.js'
import { homeBannerImages } from './content/homeImages.js'

export default function App() {
  const [activeBannerIndex, setActiveBannerIndex] = useState(0)

  useEffect(() => {
    const targetId = window.location.hash.slice(1)
    if (!targetId) return

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView()
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (homeBannerImages.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => {
      setActiveBannerIndex((index) => (index + 1) % homeBannerImages.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <>
      <a className="skip-link" href="#noi-dung">Đến nội dung chính</a>
      <SiteHeader />

      <main id="noi-dung">
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-inner">
            <div className="hero-content">
              <p className="eyebrow">Võ cổ truyền UTE</p>
              <h1 id="hero-title">
                <span>Rèn thể chất.</span>{' '}
                <em>Vững bản lĩnh.</em>
              </h1>
              <p className="hero-copy">Một sân tập dành cho tất cả những ai yêu võ Việt, nơi bạn có thể rèn sức khỏe, học hỏi và kết bạn. Dù đã có nền tảng hay mới bắt đầu, hãy đến với chúng tôi tại CLB Võ cổ truyền UTE!</p>
              <div className="hero-actions">
                <JoinClubButton />
                <a className="button button-outline" href="#gioi-thieu">Tìm hiểu CLB</a>
              </div>
            </div>
            {homeBannerImages.length > 0 && (
              <div className="hero-photo" aria-hidden="true">
                {homeBannerImages.map((src, index) => (
                  <img
                    className={`hero-image${index === activeBannerIndex ? ' is-active' : ''}`}
                    src={src}
                    alt=""
                    key={src}
                    fetchPriority={index === 0 ? 'high' : undefined}
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <div className="values">
          <ul className="wrap values-list" aria-label="Giá trị của CLB">
            <li className="value-teamwork">
              <strong>Đoàn kết</strong>
              <p className="values-caption">Xây dựng tinh thần đồng đội qua sự lắng nghe, tôn trọng và hỗ trợ lẫn nhau trong từng buổi tập.</p>
            </li>
            <li className="value-confidence">
              <strong>Bản lĩnh</strong>
              <p className="values-caption">Rèn sự tự tin, giữ kỷ luật và kiên trì vượt qua thử thách trong quá trình tập luyện.</p>
            </li>
            <li className="value-energy">
              <strong>Năng động</strong>
              <p className="values-caption">Phát huy sức trẻ qua tập luyện, biểu diễn, giao lưu võ thuật và các hoạt động chung của CLB.</p>
            </li>
          </ul>
        </div>

        <section className="intro" id="gioi-thieu" aria-labelledby="intro-title">
          <div className="wrap intro-inner">
            <div className="intro-heading">
              <p className="eyebrow">Về câu lạc bộ</p>
              <h2 id="intro-title">Giữ gìn và phát huy võ Việt</h2>
            </div>
            <div className="intro-photo">
              <img
                className="intro-image"
                src={introImage}
                alt="Võ sinh mặc võ phục và thực hiện động tác chào võ cổ truyền"
                width="1724"
                height="2300"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="intro-copy">
              <p>Năm <strong>2011</strong>, câu lạc bộ được thành lập với tên gọi <strong>Việt Nam Võ Ta Sư phạm Kỹ thuật</strong>. Từ những buổi tập đầu tiên, sân tập đã là nơi sinh viên gặp gỡ, rèn luyện thể chất và tìm hiểu võ cổ truyền Việt Nam. Qua việc cùng tập luyện và chỉ dẫn nhau từng động tác, các thành viên dần xây dựng được một tập thể gắn bó.</p>
              <p>Trong <strong>15 năm</strong> hoạt động, câu lạc bộ đã trải qua những giai đoạn phát triển thuận lợi và cả những lúc gặp khó khăn trong việc duy trì sinh hoạt. Có thời điểm chỉ còn một, hai người đến tập. Những thành viên còn lại vẫn kiên trì giữ các buổi tập, để những bạn sinh viên muốn học võ tiếp tục có nơi rèn luyện và gặp gỡ những người cùng niềm đam mê.</p>
              <p>Qua <strong>8 đời chủ nhiệm</strong>, công việc duy trì sân tập được trao lại từ thế hệ này sang thế hệ khác. Mỗi thế hệ đã góp sức giữ nề nếp sinh hoạt, chia sẻ kinh nghiệm tập luyện và đón nhận thành viên mới. Sự tiếp nối ấy giúp câu lạc bộ vượt qua những giai đoạn thưa người và từng bước ổn định trở lại.</p>
              <p>Ngày nay, <strong>CLB Võ cổ truyền Đại học Công nghệ Kỹ thuật</strong> sinh hoạt ổn định. Qua các thế hệ, CLB đã có <strong>hơn 300 thành viên</strong> cùng góp sức gìn giữ sân tập, rèn luyện thể chất, học hỏi võ đức và lan tỏa tình yêu võ cổ truyền trong đời sống sinh viên.</p>
            </div>
          </div>
        </section>

        <section className="training-section" id="lo-trinh-tap-luyen" aria-labelledby="training-title">
          <div className="wrap training-layout">
            <div>
              <p className="eyebrow">{trainingTitle}</p>
              <h2 id="training-title">Lịch tập luyện</h2>
              <div className="training-schedule" aria-label="Lịch tập luyện">
                {trainingSchedule.map(({ day, topic, time }) => (
                  <div className="schedule-row" key={day}><strong>{day}</strong><span>{topic}</span><time>{time}</time></div>
                ))}
              </div>
              <a className="training-more" href="./lo-trinh-tap-luyen.html">Xem lộ trình tập luyện <span aria-hidden="true">→</span></a>
            </div>
            <figure className="training-photo">
              <img src={trainingImage} alt="Các thành viên tập võ cổ truyền ngoài sân vào buổi tối" width="1448" height="1086" loading="lazy" decoding="async" />
            </figure>
          </div>
        </section>

        <section className="activities-section" id="hoat-dong" aria-labelledby="activities-title">
          <div className="wrap">
            <p className="eyebrow">Hoạt động CLB</p>
            <h2 id="activities-title">Hoạt động nổi bật</h2>
            <ActivityCards />
          </div>
        </section>

        <HomeVideos />

        <section className="join" id="tham-gia" aria-labelledby="join-title">
          <div className="wrap join-inner">
            <h2 id="join-title">Bạn muốn tham gia CLB?</h2>
            <div>
              <p>Hãy nhắn tin cho fanpage Facebook của CLB để được hướng dẫn và bắt đầu cùng chúng tôi.</p>
              <JoinClubButton />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}

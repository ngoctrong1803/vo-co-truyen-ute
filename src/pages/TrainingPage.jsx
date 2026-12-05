import { useEffect, useState } from 'react'
import trainingImage from '../assets/images/lo-trinh-tap-luyen/buoi-tap/buoi-tap-ute.png'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import JoinClubButton from '../components/JoinClubButton.jsx'
import { foundationForms, sparringBasics, trainingSchedule, weapons } from '../content/training.js'
import { getTrainingImages } from '../content/trainingImages.js'

export default function TrainingPage() {
  const bannerImages = getTrainingImages('anh-bia')
  const [activeBannerIndex, setActiveBannerIndex] = useState(0)
  const sessionImages = getTrainingImages('buoi-tap')
  const exerciseImages = getTrainingImages('bai-tap')
  const scheduleImage = sessionImages[0] || trainingImage

  useEffect(() => {
    if (bannerImages.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => {
      setActiveBannerIndex((index) => (index + 1) % bannerImages.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [bannerImages.length])

  return (
    <>
      <a className="skip-link" href="#noi-dung">Đến nội dung chính</a>
      <SiteHeader page="training" />
      <main id="noi-dung">
        <section className="training-page-hero" aria-labelledby="training-page-title">
          {bannerImages.length > 0 && (
            <div className="training-page-hero-slides" aria-hidden="true">
              {bannerImages.map((src, index) => (
                <div className={`training-page-hero-slide${index === activeBannerIndex ? ' is-active' : ''}`} key={src}>
                  <img className="training-page-hero-backdrop" src={src} alt="" loading={index === 0 ? 'eager' : 'lazy'} />
                  <img className="training-page-hero-image" src={src} alt="" fetchPriority={index === 0 ? 'high' : undefined} loading={index === 0 ? 'eager' : 'lazy'} />
                </div>
              ))}
            </div>
          )}
          <div className="wrap training-page-hero-content">
            <p className="eyebrow">Võ cổ truyền UTE · Lộ trình tập luyện</p>
            <h1 id="training-page-title">TỪ NHỮNG BƯỚC ĐẦU, ĐẾN BẢN LĨNH VỮNG VÀNG</h1>
            <p>Dù mới bắt đầu hay đã có nền tảng, bạn có thể từng bước rèn thể lực, học kỹ thuật và tiến bộ cùng các thành viên CLB.</p>
            <div className="training-page-hero-actions">
              <a className="button" href="#lo-trinh">Khám phá lộ trình</a>
              <a className="button button-outline" href="#lich-tap">Xem lịch tập</a>
            </div>
          </div>
        </section>

        <section className="training-path" id="lo-trinh" aria-labelledby="training-path-title">
          <div className="wrap">
            <p className="eyebrow">Từng bước rèn luyện</p>
            <h2 id="training-path-title">Lộ trình tập luyện</h2>
            <p className="training-path-intro">Ba nội dung giúp thành viên rèn kỹ thuật, thể lực và khả năng phối hợp: quyền thuật, đối kháng và võ nhạc.</p>
            <div className="training-tracks">
              <article className="training-track" id="quyen-thuat" aria-labelledby="quyen-thuat-title">
                <div className="training-track-heading">
                  <span className="training-track-index">01</span>
                  <div>
                    <h3 id="quyen-thuat-title">Quyền thuật</h3>
                    <p>Rèn nền tảng, tiếp tục với quyền tay không, binh khí và các bài tập nâng cao.</p>
                  </div>
                </div>
                <div className="training-track-stages">
                  <div className="training-track-stage">
                    <span className="training-level">Level 1–5</span>
                    <h4>Nền tảng quyền thuật</h4>
                    <ul>
                      {foundationForms.map((form) => <li key={form}>{form}</li>)}
                    </ul>
                  </div>
                  <div className="training-track-stage">
                    <span className="training-level">Level 6–9</span>
                    <h4>Quyền tay không & binh khí</h4>
                    <ul>
                      <li>Các bài quyền tay không</li>
                      {weapons.map((weapon) => <li key={weapon}>{weapon}</li>)}
                    </ul>
                  </div>
                  <div className="training-track-stage training-track-stage-wide">
                    <span className="training-level">Sau level 9</span>
                    <h4>Bài tập nâng cao</h4>
                    <p>Tiếp tục luyện các bài tập nâng cao tương ứng với quyền tay không và các loại binh khí đã học.</p>
                  </div>
                </div>
              </article>
              <article className="training-track" id="doi-khang" aria-labelledby="doi-khang-title">
                <div className="training-track-heading">
                  <span className="training-track-index">02</span>
                  <div>
                    <h3 id="doi-khang-title">Đối kháng</h3>
                    <p>Làm quen với đòn thế cơ bản, cách di chuyển và vận dụng kỹ thuật trong tập luyện.</p>
                  </div>
                </div>
                <div className="training-track-stages">
                  <div className="training-track-stage">
                    <span className="training-level">Kỹ thuật cơ bản</span>
                    <h4>Đòn thế và di chuyển</h4>
                    <ul>
                      {sparringBasics.map((technique) => <li key={technique}>{technique}</li>)}
                    </ul>
                  </div>
                  <div className="training-track-stage">
                    <span className="training-level">Tiếp nối</span>
                    <h4>Kỹ thuật nâng cao</h4>
                    <p>Tiếp tục học và thực hành các kỹ thuật đối kháng nâng cao khác dưới sự hướng dẫn của CLB.</p>
                  </div>
                </div>
              </article>
              <article className="training-track" id="vo-nhac" aria-labelledby="vo-nhac-title">
                <div className="training-track-heading">
                  <span className="training-track-index">03</span>
                  <div>
                    <h3 id="vo-nhac-title">Võ nhạc</h3>
                    <p>Kết hợp động tác võ thuật với nhịp nhạc để rèn sự linh hoạt và khả năng phối hợp.</p>
                  </div>
                </div>
                <div className="training-track-stages">
                  <div className="training-track-stage training-track-stage-wide">
                    <span className="training-level">Nội dung tập luyện</span>
                    <h4>Đấm, đá và di chuyển theo nhịp nhạc</h4>
                    <p>Thực hành các bài tập đấm, đá và di chuyển theo nhịp nhạc; phối hợp động tác cùng các thành viên trong buổi tập.</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="training-page-schedule" id="lich-tap" aria-labelledby="training-page-schedule-title">
          <div className="wrap training-page-schedule-inner">
            <div>
              <p className="eyebrow">Gặp nhau trên sân tập</p>
              <h2 id="training-page-schedule-title">Lịch tập luyện</h2>
              <p className="training-schedule-intro">Ba buổi mỗi tuần, từ 19h đến 21h. Mỗi buổi tập tập trung vào một nội dung để các thành viên cùng rèn luyện và hỗ trợ nhau.</p>
              <div className="training-schedule" aria-label="Lịch tập luyện">
                {trainingSchedule.map(({ day, topic, time }) => (
                  <div className="schedule-row" key={day}><strong>{day}</strong><span>{topic}</span><time>{time}</time></div>
                ))}
              </div>
            </div>
            <figure className="training-photo training-page-photo">
              <img src={scheduleImage} alt="Các thành viên CLB tập võ cổ truyền ngoài sân vào buổi tối" loading="lazy" decoding="async" />
              <figcaption>Buổi tập của CLB Võ cổ truyền UTE</figcaption>
              {sessionImages.length > 1 && (
                <div className="training-session-gallery">
                  {sessionImages.slice(1).map((src, index) => (
                    <img src={src} alt={`Hình ảnh buổi tập ${index + 2}`} key={src} loading="lazy" decoding="async" />
                  ))}
                </div>
              )}
            </figure>
          </div>
        </section>

        {exerciseImages.length > 0 && (
          <section className="training-exercises" aria-labelledby="training-exercises-title">
            <div className="wrap">
              <p className="eyebrow">Hình ảnh tập luyện</p>
              <h2 id="training-exercises-title">Bài tập trên sân</h2>
              <div className="training-exercise-grid">
                {exerciseImages.map((src, index) => (
                  <img src={src} alt={`Bài tập võ cổ truyền ${index + 1}`} key={src} loading="lazy" decoding="async" />
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="training-page-invite" aria-labelledby="training-invite-title">
          <div className="wrap training-page-invite-inner">
            <div>
              <p className="eyebrow">Cùng bắt đầu</p>
              <h2 id="training-invite-title">Hẹn gặp bạn tại sân tập</h2>
              <p>Không cần có kinh nghiệm từ trước. Hãy đến, làm quen với các thành viên và bắt đầu từ buổi tập phù hợp với bạn.</p>
            </div>
            <JoinClubButton>Tìm hiểu cách tham gia <span aria-hidden="true">↗</span></JoinClubButton>
          </div>
        </section>
      </main>
      <SiteFooter page="training" />
    </>
  )
}

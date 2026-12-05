import { useEffect, useState } from 'react'
import heroImage from '../assets/images/trang-chu/anh-bia/doi-dien-vo.jpg'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import { activities } from '../content/activities.js'
import { getActivityImages } from '../content/activityImages.js'

function ActivitySlideshow({ photos, title }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const slideCount = photos.length
  const currentIndex = activeIndex % slideCount

  useEffect(() => {
    if (slideCount < 2 || isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setTimeout(() => setActiveIndex((index) => (index + 1) % slideCount), 5000)
    return () => window.clearTimeout(timer)
  }, [activeIndex, isPaused, slideCount])

  return (
    <div
      className="activity-slideshow"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false) }}
      aria-label={`Ảnh khác của ${title}`}
    >
      <div className="activity-slideshow-heading">
        <p>Hình ảnh khác</p>
        {slideCount > 1 && (
          <div className="activity-slideshow-controls">
            <button type="button" aria-label={`Ảnh trước: ${title}`} onClick={() => setActiveIndex((index) => (index - 1 + slideCount) % slideCount)}>←</button>
            <span>{currentIndex + 1} / {slideCount}</span>
            <button type="button" aria-label={`Ảnh tiếp theo: ${title}`} onClick={() => setActiveIndex((index) => (index + 1) % slideCount)}>→</button>
          </div>
        )}
      </div>
      <img
        key={photos[currentIndex]}
        src={photos[currentIndex]}
        alt={`${title} – ảnh ${currentIndex + 4}`}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

function ActivityPhotos({ activity }) {
  const images = getActivityImages(activity.imageFolder || activity.id)
  const photos = images.length ? images : activity.fallbackImage ? [activity.fallbackImage] : []
  const slideshowPhotos = photos.slice(3)

  if (!photos.length) return null

  return (
    <div className="activity-detail-gallery">
      <figure className={`activity-detail-photo${images.length ? '' : ' is-fallback'}`}>
        <img
          src={photos[0]}
          alt={images.length ? `${activity.title} – ảnh 1` : activity.fallbackAlt}
          loading="lazy"
          decoding="async"
        />
        <figcaption>{images.length ? `Hình ảnh ${activity.title.toLowerCase()}` : activity.fallbackCaption}</figcaption>
      </figure>
      {photos.length > 1 && (
        <div className="activity-photo-grid">
          {photos.slice(1, 3).map((src, index) => (
            <img key={src} src={src} alt={`${activity.title} – ảnh ${index + 2}`} loading="lazy" decoding="async" />
          ))}
        </div>
      )}
      {slideshowPhotos.length > 0 && <ActivitySlideshow photos={slideshowPhotos} title={activity.title} />}
    </div>
  )
}

function ActivityStory({ items, title }) {
  return (
    <article className="wrap activity-story" aria-label={`Các hoạt động thuộc ${title}`}>
      {items.map((item, index) => (
        <section className="activity-story-section" id={item.id} aria-labelledby={`${item.id}-title`} key={item.id}>
          <p className="activity-story-number">{String(index + 1).padStart(2, '0')}</p>
          <h3 id={`${item.id}-title`}>{item.title}</h3>
          {item.paragraphs.map((paragraph) => <p className="activity-story-text" key={paragraph}>{paragraph}</p>)}
          {item.articles ? (
            <div className="activity-story-articles">
              {item.articles.map((article) => (
                <article className="activity-story-article" id={article.id} aria-labelledby={`${article.id}-title`} key={article.id}>
                  <h4 id={`${article.id}-title`}>{article.title}</h4>
                  {article.paragraphs.map((paragraph) => <p className="activity-story-text" key={paragraph}>{paragraph}</p>)}
                  <ActivityPhotos activity={article} />
                </article>
              ))}
            </div>
          ) : <ActivityPhotos activity={item} />}
        </section>
      ))}
    </article>
  )
}

export default function ActivitiesPage() {
  const uploadedBannerImages = getActivityImages('anh-bia')
  const bannerImages = uploadedBannerImages.length > 0 ? uploadedBannerImages : [heroImage]
  const [activeBannerIndex, setActiveBannerIndex] = useState(0)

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
      <SiteHeader page="activities" />
      <main id="noi-dung">
        <section className="activity-hero" aria-labelledby="activities-title">
          <div className="activity-hero-slides" aria-hidden="true">
            {bannerImages.map((src, index) => (
              <img
                className={`activity-hero-image${index === activeBannerIndex ? ' is-active' : ''}`}
                src={src}
                alt=""
                key={src}
                fetchPriority={index === 0 ? 'high' : undefined}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            ))}
          </div>
          <div className="wrap activity-hero-content">
            <p className="eyebrow">Hoạt động CLB</p>
            <h1 id="activities-title">Cùng nhau tạo nên dấu ấn</h1>
            <p>Từ sân tập đến sân khấu và những cuộc gặp gỡ, mỗi hoạt động là một dịp để rèn luyện, sẻ chia và thêm gắn bó với võ Việt.</p>
          </div>
        </section>
        <nav className="wrap activity-shortcuts" aria-label="Chuyển đến hoạt động">
          {activities.map((activity, index) => (
            <a href={`#${activity.id}`} key={activity.id}>
              <span className="activity-shortcut-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="activity-shortcut-title">{activity.title}</span>
              <span className="activity-shortcut-arrow" aria-hidden="true">↘</span>
            </a>
          ))}
        </nav>
        {activities.map((activity, index) => (
          <section className="activity-detail" id={activity.id} aria-labelledby={`${activity.id}-title`} key={activity.id}>
            <div className="wrap activity-detail-inner">
              <div className="activity-detail-copy">
                <p className="eyebrow">Hoạt động {String(index + 1).padStart(2, '0')}</p>
                <h2 id={`${activity.id}-title`}>{activity.title}</h2>
                <p>{activity.detail}</p>
              </div>
              <ActivityPhotos activity={activity} />
            </div>
            {activity.subactivities && <ActivityStory items={activity.subactivities} title={activity.title} />}
          </section>
        ))}
      </main>
      <SiteFooter page="activities" />
    </>
  )
}

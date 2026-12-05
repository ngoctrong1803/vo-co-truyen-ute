import { homeVideos } from '../content/youtubeVideos.js'

function getYouTubeEmbedUrl(link) {
  try {
    const url = new URL(link)
    const host = url.hostname.replace(/^(www\.|m\.)/, '')
    let videoId

    if (host === 'youtu.be') {
      videoId = url.pathname.split('/')[1]
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const path = url.pathname.split('/').filter(Boolean)
      videoId = path[0] === 'watch' ? url.searchParams.get('v') : ['shorts', 'live', 'embed'].includes(path[0]) ? path[1] : null
    }

    return /^[\w-]{11}$/.test(videoId || '') ? `https://www.youtube-nocookie.com/embed/${videoId}` : null
  } catch {
    return null
  }
}

export default function HomeVideos() {
  return (
    <section className="home-videos" aria-labelledby="home-videos-title">
      <div className="wrap">
        <p className="eyebrow">Video CLB</p>
        <h2 id="home-videos-title">Khoảnh khắc hoạt động</h2>
        <div className="home-video-grid">
          {homeVideos.map(({ id, title, youtubeUrl }) => {
            const embedUrl = getYouTubeEmbedUrl(youtubeUrl)

            return (
              <article className="home-video-card" key={id} aria-labelledby={`${id}-title`}>
                <h3 id={`${id}-title`}>{title}</h3>
                <div className="home-video-frame">
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      title={title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  ) : (
                    <p>Video sẽ được cập nhật tại đây.</p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

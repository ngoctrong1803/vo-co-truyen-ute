import { useRef } from 'react'
import { facebookPageUrl } from '../content/socialLinks.js'

function getFacebookPageUrl(pageUrl) {
  try {
    const url = new URL(pageUrl)
    if (url.protocol !== 'https:') return null

    const host = url.hostname.replace(/^(www\.|web\.|m\.)/, '')
    return host === 'facebook.com' || host === 'fb.com' ? url.href : null
  } catch {
    return null
  }
}

export default function JoinClubButton({ children = 'Tham gia CLB', className = 'button' }) {
  const dialogRef = useRef(null)
  const pageUrl = getFacebookPageUrl(facebookPageUrl)

  return (
    <>
      <button className={className} type="button" onClick={() => dialogRef.current?.showModal()}>{children}</button>
      <dialog className="join-dialog" ref={dialogRef} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}>
        <div className="join-dialog-content">
          <button className="join-dialog-close" type="button" aria-label="Đóng thông báo" onClick={() => dialogRef.current?.close()}>×</button>
          <p className="eyebrow">Tham gia CLB</p>
          <h2>Hẹn gặp bạn tại sân tập</h2>
          <p>Để đăng ký tham gia tập luyện, bạn vui lòng nhắn tin cho fanpage CLB Võ cổ truyền UTE. Chúng tôi sẽ phản hồi và hướng dẫn bạn.</p>
          <div className="join-dialog-actions">
            {pageUrl && <a className="button" href={pageUrl} target="_blank" rel="noopener noreferrer" onClick={() => dialogRef.current?.close()}>Mở fanpage để nhắn tin <span aria-hidden="true">↗</span></a>}
            <button className="button button-outline" type="button" onClick={() => dialogRef.current?.close()}>Đã hiểu</button>
          </div>
        </div>
      </dialog>
    </>
  )
}

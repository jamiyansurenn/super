import { useCallback, useState } from 'react'

const RED = '#ED1C24'
const GREEN = '#00A651'
const BLUE = '#1E4BA0'

type Heart = {
  id: number
  left: string
  delay: string
  size: string
  tone: 'red' | 'rose' | 'deep'
}

export function App() {
  const [hearts, setHearts] = useState<Heart[]>([])

  const sendLove = useCallback(() => {
    setHearts((prev) => {
      const id = (prev[prev.length - 1]?.id ?? 0) + 1
      const tones: Heart['tone'][] = ['red', 'rose', 'deep']
      const h: Heart = {
        id,
        left: `${8 + Math.random() * 84}%`,
        delay: `${Math.random() * 0.25}s`,
        size: `${17 + Math.random() * 16}px`,
        tone: tones[Math.floor(Math.random() * tones.length)]!,
      }
      return [...prev, h].slice(-36)
    })
  }, [])

  return (
    <div className="page">
      <div className="bg-blobs" aria-hidden>
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
      </div>

      <div className="floaters" aria-hidden>
        {hearts.map((h) => (
          <span
            key={h.id}
            className={`heart heart--${h.tone}`}
            style={{ left: h.left, animationDelay: h.delay, fontSize: h.size }}
          >
            {'\u2764'}
          </span>
        ))}
      </div>

      <header className="top">
        <div className="konti-row">
          <span className="spark" aria-hidden>
            ✦
          </span>
          <div className="konti-badge" style={{ background: BLUE }}>
            Konti
          </div>
        </div>
        <p className="eyebrow" style={{ color: RED }}>
          печенье-сэндвич · с орехом
        </p>
        <h1 className="title title-shout">Супер Контик</h1>
        <p className="sub">
          <span className="sub-line">Түргэн эдгэрээрэй</span>
          <span className="sub-dot" aria-hidden>
            ·
          </span>
          <span className="sub-line sub-line--en">Get well soon</span>
        </p>
      </header>

      <section className="card" aria-labelledby="msg-title">
        <div className="card-strip" style={{ background: GREEN }} />
        <div className="card-inner">
          <div className="photo-wrap">
            <div className="photo-ring" />
            <img
              className="product"
              src={`${import.meta.env.BASE_URL}super-kontik.png`}
              alt="Супер Контик — шоколадтой самарын амт"
              width={520}
              height={520}
              loading="eager"
              decoding="async"
            />
            <p className="chip" style={{ color: GREEN, borderColor: `${GREEN}55` }}>
              с орехом
            </p>
          </div>
          <div className="message">
            <h2 id="msg-title">Ханиад нь зүгээр — чи супер!</h2>
            <p>
              Чи хамгийн дуртай амттай, тиймээс эдгэрэх нь бүр илүү амттай
              хэрэг. Өнөөдөр дулаан цай, амттан санаа, нэг багахан амралт чамд.
            </p>
            <blockquote
              className="pullquote"
              style={{ borderLeftColor: GREEN, color: GREEN }}
            >
              «Супер Контик»-ыг санаж байна — эдгэрсний дараа баярлаад идье 😊
            </blockquote>
            <div className="cta-row">
              <button
                type="button"
                className="cta"
                style={{ background: RED, borderColor: RED }}
                onClick={sendLove}
              >
                <span className="cta-icon" aria-hidden>
                  {'\u2665'}
                </span>
                <span className="cta-label">Сэтгэл дулаан илгээе</span>
              </button>
            </div>
            <p className="hint">
              Товчоор зүрх илгээнэ — дарах бүрт жаахан нэмэгддэг.
            </p>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="foot-line" />
        <p>
          <span className="foot-brand" style={{ color: BLUE }}>
            Konti
          </span>
          <span className="foot-sep">·</span>
          <span>Чиний эрүүл мэнд — хамгийн чухал</span>
        </p>
      </footer>
    </div>
  )
}

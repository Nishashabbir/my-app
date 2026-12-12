import { useEffect } from 'react'

const tallyScriptUrl = 'https://tally.so/widgets/embed.js'

export default function ContactSection() {
  useEffect(() => {
    const loadEmbeds = () => {
      if (window.Tally) {
        window.Tally.loadEmbeds()
        return
      }

      document.querySelectorAll('iframe[data-tally-src]:not([src])').forEach((frame) => {
        frame.src = frame.dataset.tallySrc
      })
    }

    if (window.Tally) {
      loadEmbeds()
      return undefined
    }

    let script = document.querySelector(`script[src="${tallyScriptUrl}"]`)
    if (!script) {
      script = document.createElement('script')
      script.src = tallyScriptUrl
      script.async = true
      script.onload = loadEmbeds
      script.onerror = loadEmbeds
      document.body.appendChild(script)
    } else {
      script.addEventListener('load', loadEmbeds, { once: true })
    }

    return undefined
  }, [])

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="contact-section__inner">
        <header className="contact-section__heading">
          <p className="contact-section__eyebrow">OPEN CHANNEL / NEW PROJECTS</p>
          <h2 id="contact-heading">Let’s make<br /><span>something matter.</span></h2>
        </header>

        <div className="contact-section__embed">
          <iframe
            data-tally-src="https://tally.so/embed/jeBM7a?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
            loading="lazy"
            width="100%"
            height="705"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
            title="Let’s Connect."
          />
        </div>
      </div>
    </section>
  )
}

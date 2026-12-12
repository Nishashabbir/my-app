import { useEffect, useRef, useState } from 'react'
import fallingVideo from '../assets/character-falling2.mp4'

export default function FallingScene() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const audioRef = useRef(null)
  const setbackRef = useRef(null)
  const riseRef = useRef(null)
  const targetTimeRef = useRef(0)
  const soundEnabledRef = useRef(true)
  const audioUnlockRef = useRef(null)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [audioReady, setAudioReady] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return undefined

    let duration = 0
    let targetTime = 0
    let easedTime = 0
    let previousTime = performance.now()
    let lastSeekTime = 0
    let animationFrame = 0
    let audioAllowed = false
    let audioStartPending = false
    let audioStartedThisPass = false

    const startAudio = async () => {
      const audio = audioRef.current
      if (!soundEnabledRef.current || !audio) return
      if (audioStartPending || !audio.paused) return
      audioStartPending = true
      audio.currentTime = Math.min(easedTime, audio.duration || duration)
      audio.muted = false
      try {
        await audio.play()
        audioAllowed = true
        audioStartedThisPass = true
        setAudioReady(true)
      } catch {
        audioAllowed = false
        setAudioReady(false)
      } finally {
        audioStartPending = false
      }
    }

    const primeAudioFromGesture = () => {
      updateScrollTarget(false)
      if (targetTime <= 0 || targetTime >= duration) return
      startAudio()
    }

    audioUnlockRef.current = primeAudioFromGesture

    const updateScrollTarget = (allowStart = true) => {
      if (!duration) return
      const sectionTop = section.getBoundingClientRect().top
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - sectionTop) / section.offsetHeight),
      )
      targetTime = progress * duration
      targetTimeRef.current = targetTime

      const audio = audioRef.current
      if (progress <= 0) {
        audio?.pause()
        if (audio) audio.currentTime = 0
        audioAllowed = false
        audioStartedThisPass = false
        setAudioReady(false)
      } else if (allowStart && progress < 1 && soundEnabledRef.current && audio && !audioAllowed && !audioStartedThisPass) {
        startAudio()
      }
    }

    const onMetadata = () => {
      duration = video.duration
      easedTime = 0
      video.pause()
      audioRef.current?.pause()
      updateScrollTarget()
    }

    const animateScrub = (time) => {
      const elapsed = Math.min(time - previousTime, 40)
      previousTime = time

      const catchUp = 1 - Math.exp(-elapsed / 95)
      easedTime += (targetTime - easedTime) * catchUp

      if (duration && !video.seeking && time - lastSeekTime >= 32) {
        if (Math.abs(video.currentTime - easedTime) > 0.025) {
          video.currentTime = Math.min(duration, Math.max(0, easedTime))
          lastSeekTime = time
        }
      }

      const fallProgress = duration ? easedTime / duration : 0
      setbackRef.current?.classList.toggle(
        'is-visible',
        fallProgress >= 0.08 && fallProgress < 0.77,
      )
      riseRef.current?.classList.toggle('is-visible', fallProgress >= 0.77)

      animationFrame = window.requestAnimationFrame(animateScrub)
    }

    video.pause()
    video.addEventListener('loadedmetadata', onMetadata)
    const audio = audioRef.current
    const onAudioEnded = () => {
      audioAllowed = false
      setAudioReady(false)
    }
    audio?.addEventListener('ended', onAudioEnded)
    window.addEventListener('scroll', updateScrollTarget, { passive: true })
    window.addEventListener('resize', updateScrollTarget)
    window.addEventListener('pointerdown', primeAudioFromGesture, { passive: true })
    window.addEventListener('keydown', primeAudioFromGesture)
    window.addEventListener('wheel', primeAudioFromGesture, { passive: true })
    window.addEventListener('touchstart', primeAudioFromGesture, { passive: true })
    if (video.readyState >= 1) onMetadata()
    animationFrame = window.requestAnimationFrame(animateScrub)

    return () => {
      video.pause()
      video.removeEventListener('loadedmetadata', onMetadata)
      audio?.removeEventListener('ended', onAudioEnded)
      window.removeEventListener('scroll', updateScrollTarget)
      window.removeEventListener('resize', updateScrollTarget)
      window.removeEventListener('pointerdown', primeAudioFromGesture)
      window.removeEventListener('keydown', primeAudioFromGesture)
      window.removeEventListener('wheel', primeAudioFromGesture)
      window.removeEventListener('touchstart', primeAudioFromGesture)
      audioUnlockRef.current = null
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  const toggleSound = () => {
    if (soundEnabledRef.current && !audioReady) {
      audioUnlockRef.current?.()
      return
    }

    const nextEnabled = !soundEnabledRef.current
    soundEnabledRef.current = nextEnabled
    setSoundEnabled(nextEnabled)

    const audio = audioRef.current
    if (!audio) return
    if (!nextEnabled) {
      audio.pause()
      setAudioReady(false)
      return
    }

    audio.currentTime = Math.min(targetTimeRef.current, audio.duration || targetTimeRef.current)
    audio.play().then(() => setAudioReady(true)).catch(() => setAudioReady(false))
  }

  return (
    <section className="falling-scene" ref={sectionRef} aria-label="A figure falling through a red atmosphere">
      <div className="falling-scene__stage">
        <video
          className="falling-scene__video"
          ref={videoRef}
          src={fallingVideo}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <audio ref={audioRef} src={fallingVideo} preload="auto" />
        <div className="falling-scene__quotes">
          <p className="falling-scene__quote falling-scene__quote--setback" ref={setbackRef}>
            Every fall feels like failure.
          </p>
          <p className="falling-scene__quote falling-scene__quote--rise" ref={riseRef}>
            BUT EVERY FALL TEACHES YOU TO RISE.
          </p>
        </div>
        <button
          className="falling-scene__sound"
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled
            ? audioReady ? 'Turn falling-scene sound off' : 'Sound is on; activate to start playback'
            : 'Turn falling-scene sound on'}
          aria-pressed={soundEnabled}
          title={soundEnabled ? audioReady ? 'Turn sound off' : 'Sound on — click to start if silent' : 'Turn sound on'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4Z" />
            {soundEnabled
              ? <><path d="M16 9a4 4 0 0 1 0 6" /><path d="M18.5 6.5a8 8 0 0 1 0 11" /></>
              : <path d="m16 9 5 6m0-6-5 6" />}
          </svg>
        </button>
      </div>
    </section>
  )
}

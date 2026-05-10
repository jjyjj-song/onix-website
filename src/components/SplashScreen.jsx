import { useEffect, useRef } from 'react'

export default function SplashScreen({ onComplete }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const timer1 = setTimeout(() => {
      if (containerRef.current) {
        containerRef.current.style.opacity = '0'
      }
    }, 1800)
    const timer2 = setTimeout(() => {
      onComplete()
    }, 2300)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: '#1A1A1A',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 1,
        transition: 'opacity 0.5s ease-out',
      }}
    >
      <div style={{
        width: '33vw',
        maxWidth: '480px',
        maxHeight: '480px',
        aspectRatio: '1',
        backgroundColor: '#c55e16',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 'clamp(28px, 5vw, 48px)',
        fontWeight: 'bold',
        color: 'white',
        border: '3px solid rgba(197, 94, 22, 0.7)',
        boxShadow: '0 8px 50px rgba(197, 94, 22, 0.5)',
        marginBottom: '40px',
      }}>
        <span>ONIX</span>
      </div>

      <div style={{
        width: '30vw',
        maxWidth: '400px',
        height: '4px',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: '2px',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: '0%',
          background: 'linear-gradient(90deg, #c55e16, #FFB300)',
          animation: 'fillBar 1.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
        }} />
      </div>

      <style>{`
        @keyframes fillBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  )
}
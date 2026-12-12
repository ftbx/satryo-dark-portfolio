import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { terminalTabs } from '../data/portfolio'

gsap.registerPlugin(useGSAP, ScrambleTextPlugin)

export function HeroTerminal() {
  const [activeTabId, setActiveTabId] = useState(terminalTabs[0].id)
  const terminalRef = useRef(null)
  const hasInteractedRef = useRef(false)

  const activeTab = terminalTabs.find((tab) => tab.id === activeTabId) ?? terminalTabs[0]

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { reduceMotion } = context.conditions

          if (reduceMotion) {
            gsap.set('.terminal-line, .terminal-prompt', { clearProps: 'all' })
            return
          }

          const tl = gsap.timeline({
            defaults: { ease: 'power2.out' },
            delay: hasInteractedRef.current ? 0 : 0.45,
          })

          tl.to('.terminal-command-text', {
            duration: 0.65,
            scrambleText: {
              text: activeTab.command,
              chars: 'lowerCase',
              revealDelay: 0.1,
              speed: 0.7,
            },
          })
            .from(
              '.terminal-line',
              {
                autoAlpha: 0,
                x: -10,
                duration: 0.34,
                stagger: 0.045,
                clearProps: 'transform,opacity,visibility',
              },
              '<0.08',
            )
            .to(
              '.terminal-status-label',
              {
                duration: 0.55,
                scrambleText: {
                  text: activeTab.statusText,
                  chars: 'upperCase',
                  speed: 0.65,
                },
              },
              '<0.12',
            )
        },
      )

      return () => mm.revert()
    },
    { scope: terminalRef, dependencies: [activeTabId], revertOnUpdate: true },
  )

  const handleSelectTab = (id) => {
    if (id === activeTabId) return
    hasInteractedRef.current = true
    setActiveTabId(id)
  }

  return (
    <div ref={terminalRef} className="terminal-window panel">
      <div className="terminal-bar">
        <div className="window-controls" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span className="terminal-host">satryo@portfolio: ~</span>
        <span className="terminal-menu" aria-hidden="true">•••</span>
      </div>

      <div className="terminal-tabs" role="tablist" aria-label="Developer profile views">
        {terminalTabs.map((tab) => {
          const isActive = tab.id === activeTab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`terminal-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => handleSelectTab(tab.id)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div className="terminal-content" role="tabpanel">
        <p className="terminal-command-line">
          <span className="terminal-prompt-arrow">$</span>{' '}
          <span className="terminal-command-text">{activeTab.command}</span>
        </p>

        <p className="terminal-muted terminal-line">{activeTab.comment}</p>
        <p className="terminal-line">
          <span className="terminal-purple">{activeTab.declaration}</span>
        </p>
        <div className="terminal-indent">
          {activeTab.entries.map((entry) => (
            <p key={entry.key} className="terminal-line">
              <span className="terminal-key">{entry.key}</span>:{' '}
              <span className="terminal-green">{entry.value}</span>,
            </p>
          ))}
        </div>
        <p className="terminal-line">
          <span className="terminal-purple">{activeTab.closing}</span>
        </p>

        <div className="terminal-prompt terminal-line">
          <span>➜</span> {activeTab.prompt}
          <span className="terminal-cursor">_</span>
        </div>
      </div>

      <div className="terminal-bottom">
        <span>
          <span className="terminal-live-dot" />
          <span className="terminal-status-label">{activeTab.statusText}</span>
        </span>
        <span>REACT · VITE · GSAP</span>
      </div>
    </div>
  )
}

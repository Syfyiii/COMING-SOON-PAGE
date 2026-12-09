import { ArrowUpRight, LockKeyhole } from 'lucide-react'
import { ChapterIntro } from './ChapterIntro'

export function VaultPanel() {
  return (
    <>
      <ChapterIntro
        eyebrow="Creator portfolios"
        title="Vault"
        copy="Choose a portfolio and enter the passcode shared with you."
      />
      <div className="vault-directory">
        <a className="vault-entry" href="/vault/ferris-wheeljay/">
          <div>
            <span className="eyebrow">UGC portfolio</span>
            <h2>Ferris Wheeljay</h2>
          </div>
          <span className="vault-access">
            <LockKeyhole size={16} aria-hidden="true" />
            Passcode required
          </span>
          <ArrowUpRight size={28} aria-hidden="true" />
        </a>
      </div>
    </>
  )
}

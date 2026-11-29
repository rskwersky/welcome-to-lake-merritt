import { TOKEN_GUIDE } from '../../data/explore'
import { dropIn } from '../dropIn'
import { TokenIcon } from '../TokenIcon'

// Explore mode, bottom right (under the character cards): what the three
// kinds of token stand for. A cream card in the same style as the city
// bank's, as wide as the cards above it. The words are in data/explore.ts.
//
// The card is small, so clicking it opens the same guide at a readable size
// (TokenGuidePopup), like clicking a character card opens its description.

/** The guide's contents. `big`: the popup version, with larger type and icons. */
function GuideContent({ big = false, titleId }: { big?: boolean; titleId: string }) {
  return (
    <>
      <h2 id={titleId} className={`font-mono leading-none text-ink italic ${big ? 'text-[30px]' : 'text-[18px]'}`}>
        {TOKEN_GUIDE.title}
      </h2>
      <ul className={`flex flex-col ${big ? 'mt-[20px] gap-[18px]' : 'mt-[10px] gap-[8px]'}`}>
        {TOKEN_GUIDE.types.map(({ type, name, meaning }) => (
          <li key={type} className={`flex text-left ${big ? 'gap-[16px]' : 'gap-[10px]'}`}>
            <TokenIcon type={type} size={big ? 44 : 24} className="mt-[1px] shrink-0 drop-shadow-[0px_2px_2px_rgba(0,0,0,0.2)]" />
            {/* The name on its own line, then what it stands for */}
            <p className={`font-mono text-ink-soft ${big ? 'text-[19px] leading-[1.35]' : 'text-[12px] leading-[1.25]'}`}>
              <span className={`block text-ink ${big ? 'text-[21px]' : 'text-[13px]'}`}>{name}</span>
              {meaning}
            </p>
          </li>
        ))}
      </ul>
      <p className={`border-t border-ink-soft/20 text-left font-mono text-ink-soft ${big ? 'mt-[20px] pt-[16px] text-[18px] leading-[1.35]' : 'mt-[10px] pt-[8px] text-[12px] leading-[1.25]'}`}>
        {TOKEN_GUIDE.footer}
      </p>
    </>
  )
}

export function TokenGuide({ onOpen }: { onOpen?: () => void }) {
  // Falls into place after the character cards above it
  const fall = dropIn(7)
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Token guide: what the three kinds of token stand for. Open it larger."
      // Hover: the small lift every clickable card has
      className={`absolute z-20 block w-[246px] cursor-pointer rounded-[5px] border border-black bg-cream px-[14px] pt-[12px] pb-[14px] text-left shadow-[-4px_4px_2px_0px_rgba(0,0,0,0.25)] transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[-4px_8px_8px_0px_rgba(0,0,0,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${fall.className}`}
      style={{ ...fall.style, left: 1112.86, top: 566 }}
    >
      <GuideContent titleId="token-guide-title" />
    </button>
  )
}

/** The token guide at a readable size, in the middle of the table (explore mode). */
export function TokenGuidePopup() {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-1/2">
      <div role="dialog" aria-labelledby="token-guide-popup-title" className="w-[520px] animate-pop-in rounded-[7px] border border-black bg-cream px-[32px] pt-[28px] pb-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] motion-reduce:animate-none">
        <GuideContent big titleId="token-guide-popup-title" />
      </div>
    </div>
  )
}

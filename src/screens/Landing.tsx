import { useState } from 'react'
import { Button } from '../components/Button'
import { POSTCARD_HEIGHT, POSTCARD_WIDTH, Postcard } from '../components/Postcard'
import { dropIn } from '../components/dropIn'
import { PhoneStage } from '../components/phone/PhoneStage'
import { Stage } from '../components/Stage'
import { usePhoneLayout } from '../hooks/usePhoneLayout'

// Figma screens "02 landing" → "03 did you know".
// They're one component because 03 is just 02 after the postcard flips:
// hover the postcard and it lifts; click it and it turns over to the
// "did you know" fact, then "learn more" fades in underneath.
//
// On a phone the desktop frame would shrink the postcard to a stamp, so the
// phone gets its own layout: the same postcard, scaled to nearly the full
// width of the screen, in the middle of the same sunset.

/** Phone: the postcard's width on a 390-wide screen, and the scale that gives */
const PHONE_CARD_WIDTH = 354
const PHONE_SCALE = PHONE_CARD_WIDTH / POSTCARD_WIDTH

type LandingProps = {
  onLearnMore: () => void
}

export function Landing({ onLearnMore }: LandingProps) {
  const [flipped, setFlipped] = useState(false)
  const phone = usePhoneLayout()

  const learnMore = (
    // The button is in the layout from the start (just invisible),
    // so the postcard doesn't jump when it fades in after the flip.
    <div
      className={`transition-opacity delay-500 duration-500 motion-reduce:delay-0 ${
        flipped ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!flipped}
    >
      <Button onClick={onLearnMore} tabIndex={flipped ? 0 : -1}>
        learn more
      </Button>
    </div>
  )

  if (phone) {
    const drop = dropIn(1)
    return (
      <PhoneStage className="bg-sky">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-[28px] pb-[40px]">
          {/* A box the size of the scaled card, so the layout around it is right */}
          <div className={drop.className} style={{ ...drop.style, width: PHONE_CARD_WIDTH, height: POSTCARD_HEIGHT * PHONE_SCALE }}>
            <div className="origin-top-left" style={{ transform: `scale(${PHONE_SCALE})` }}>
              <Postcard flipped={flipped} onClick={flipped ? undefined : () => setFlipped(true)} />
            </div>
          </div>
          {learnMore}
        </div>
      </PhoneStage>
    )
  }

  return (
    <Stage className="bg-sky">
      {/* Figma: the card sits 334px from the top, the button 29px below it */}
      <div className="absolute inset-x-0 top-[334px] flex flex-col items-center gap-[29px]">
        {/* The postcard falls into place when the screen appears */}
        <div {...dropIn(1)}>
          <Postcard flipped={flipped} onClick={flipped ? undefined : () => setFlipped(true)} />
        </div>

        {learnMore}
      </div>
    </Stage>
  )
}

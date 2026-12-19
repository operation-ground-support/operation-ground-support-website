/**
 * `just social-card`: the road sign in `src/assets/logo/sign.svg`, centred on navy, as the
 * bitmaps other sites need.
 *
 * - `social-card.png`, 1200 × 630: the picture a link to the site shows when it is pasted into a
 *   text message, a social post, or a chat. It has to be a bitmap: iMessage, Facebook, LinkedIn,
 *   Slack, and the rest do not accept an SVG here. Without one, iMessage picks a photograph off the
 *   page instead, which is how a link to the homepage came to be previewed as an event photo.
 *   1200 × 630 is the shape all of them expect. The sign sits in the middle with wide margins,
 *   because some apps crop the picture to a square and the sign has to survive that.
 * - `social-card-square.png`, 500 × 500: the same, for the profile pictures on outside services
 *   (PayPal Giving Fund, Donorbox, and the like). Many show it in a circle, so the sign is small
 *   enough that its corners stay inside one.
 */
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const SOURCE = 'src/assets/logo/sign.svg'
/** The site's `--paper`. */
const NAVY = '#0d1129'

const CARDS = [
  // Narrower than the 630 px square a cropping app keeps, with room to spare on either side.
  { target: 'public/social-card.png', width: 1200, height: 630, signWidth: 560 },
  // Its corners are about 233 px from the centre, inside the 250 px circle.
  { target: 'public/social-card-square.png', width: 500, height: 500, signWidth: 400 },
]

const svg = await readFile(SOURCE)
const { width: svgWidth } = await sharp(svg).metadata()

for (const { target, width, height, signWidth } of CARDS) {
  // Rendered straight at its final size from the vectors, not drawn small and scaled up.
  const sign = await sharp(svg, { density: (72 * signWidth) / svgWidth })
    .resize({ width: signWidth })
    .png()
    .toBuffer()

  await sharp({ create: { width, height, channels: 3, background: NAVY } })
    .composite([{ input: sign, gravity: 'center' }])
    .flatten({ background: NAVY })
    .png({ compressionLevel: 9 })
    .toFile(target)

  console.log(`wrote ${target} (${width} × ${height})`)
}

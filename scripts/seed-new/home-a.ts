import {button, image, key} from '../seed-helpers'
import type {AssetFn} from './types'

// All images of these blocks are already in Sanity (the designer's redesign preview), so they are
// referenced by asset id and nothing needs uploading.
export const assetFiles: string[] = []

const IMAGES = {
  laptop: 'image-cba235f28afe7e7e9e658c026d6e452bf6872f67-1571x1001-png',
  landscape: 'image-6d0fb41fb12e53fda1fc7f3470cd30449db4dfd1-1536x624-png',
  showcase: 'image-953e31d4478ce2e7d1c42fdad2e6c4a63966cf6d-1536x1024-png',
  bookings: 'image-e0509bd41f7d8aea0af0b8f61591680ebc2efa4a-1254x1254-svg',
  tyreHotel: 'image-22f06b3172b65303ee58f0db0af3fc36d525894e-1254x1254-svg',
  stock: 'image-4829d1b4712521a469c566ca36b594ba675750b7-1254x1254-svg',
  invoicing: 'image-b4fe41d4803f542b8e7ad1a33cc8519286081b28-1254x1254-svg',
  connection: 'image-6947f87b91e7a8a2233b80ec2354a071973f1046-1254x1254-svg',
}

const settings = () => ({theme: 'dark', background: 'default', paddingTop: 'default'})

/** The first four sections of the home page: hero, platform, workflow tabs and the connected stack. */
export function blocks(asset: AssetFn): object[] {
  void asset
  const {_key: _unused, ...demoButton} = button('Request a demo', '/request-demo')
  void _unused

  return [
    {
      _key: key(),
      _type: 'heroSceneBlock',
      overline: 'EONTYRE',
      heading: 'World of Tires',
      subtitle: 'Connecting the tyre industry through data, technology and AI.',
      button: demoButton,
      laptopImage: image(IMAGES.laptop, 'Eontyre dashboard on a laptop'),
      landscapeImage: image(IMAGES.landscape, 'Black sand dunes'),
      ...settings(),
    },
    {
      _key: key(),
      _type: 'platformBlock',
      label: '01 / BUSINESS SOLUTIONS',
      heading: 'It starts in the workshop.',
      description:
        'Every booking connects a driver, a vehicle and a set of tyres. Eontyre brings those records together so the workshop can plan the job, fit the wheels and invoice the work.',
      metrics: [
        {_key: key(), _type: 'platformMetric', label: 'Connected workspace', value: '01'},
        {_key: key(), _type: 'platformMetric', label: 'Wheels in every set', value: '04'},
        {_key: key(), _type: 'platformMetric', label: 'Seasons, one history', value: '02'},
      ],
      showcaseImage: image(
        IMAGES.showcase,
        'Eontyre’s day calendar showing bookings across six workshop lifts on a monitor',
      ),
      ...settings(),
    },
    {
      _key: key(),
      _type: 'workflowTabsBlock',
      label: '02 / DATA & CONNECTIVITY',
      heading: 'Follow a wheel set from booking to invoice.',
      items: [
        {
          _key: key(),
          _type: 'workflowStep',
          title: 'Bookings and orders',
          description: 'Bring appointments, customers and work orders together.',
          image: image(IMAGES.bookings, 'Bookings and orders web app preview'),
        },
        {
          _key: key(),
          _type: 'workflowStep',
          title: 'Tyre hotel',
          description: 'Track every wheel set, its condition and storage position.',
          image: image(IMAGES.tyreHotel, 'Tyre hotel web app preview'),
        },
        {
          _key: key(),
          _type: 'workflowStep',
          title: 'Stock and suppliers',
          description: 'Keep purchasing and incoming stock close to daily work.',
          image: image(IMAGES.stock, 'Stock and suppliers web app preview'),
        },
        {
          _key: key(),
          _type: 'workflowStep',
          title: 'Sales and invoicing',
          description: 'Connect completed workshop jobs with sales and invoices.',
          image: image(IMAGES.invoicing, 'Sales and invoicing web app preview'),
        },
      ],
      ...settings(),
    },
    {
      _key: key(),
      _type: 'connectedStackBlock',
      label: '03 / AI & INTELLIGENCE',
      heading: 'Building an AI engine for the tyre industry.',
      image: image(IMAGES.connection, 'Connected workshop tools'),
      composerLabel: 'Eontyre AI · Concept preview',
      prompts: [
        'Which jobs are waiting on tyres?',
        'Which tyre sizes will run short next week?',
        'Which supplier order should we bring forward?',
      ],
      ...settings(),
    },
  ]
}

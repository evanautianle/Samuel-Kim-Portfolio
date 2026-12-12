import { mongooseAdapter } from '@payloadcms/db-mongodb'
import sharp from 'sharp'
import path from 'path'
import { buildConfig, type CollectionConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { Categories } from './collections/Categories'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Users } from './collections/Users'
import { Projects } from './collections/Projects'
import { ShortFilms, Stills, Writing } from './collections/PortfolioWork'
import { Timeline } from './collections/Timeline'
import { Awards } from './collections/Awards'
import { SiteSettings } from './collections/SiteSettings'
import { ContactSubmissions } from './collections/ContactSubmissions'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { plugins } from './plugins'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'
import { vercelBlobStorage } from './utilities/vercelBlobStorageAdapter'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const withAdminGroup = (collections: CollectionConfig[], group: string | false): CollectionConfig[] =>
  collections.map((collection) => ({
    ...collection,
    admin: { ...collection.admin, group, hideAPIURL: true },
  }))

export default buildConfig({
  admin: {
    components: {
      beforeLogin: ['@/components/BeforeLogin'],
      beforeDashboard: ['@/components/BeforeDashboard'],
      graphics: {
        Logo: '@/components/PortfolioBrand#PortfolioLogo',
        Icon: '@/components/PortfolioBrand#PortfolioIcon',
      },
    },
    meta: { titleSuffix: ' | Portfolio Admin' },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
  storage: vercelBlobStorage(),
  collections: [
    ...withAdminGroup([SiteSettings, ShortFilms, Writing, Stills, Timeline], 'Portfolio'),
    ...withAdminGroup([Awards], false),
    ...withAdminGroup([Media, ContactSubmissions], 'Portfolio'),
    ...withAdminGroup([Pages], 'Website'),
    ...withAdminGroup([Posts, Categories, Projects], false),
    ...withAdminGroup([Users], 'Advanced'),
  ],
  cors: [getServerSideURL()].filter(Boolean),
  globals: [
    { ...Header, admin: { ...Header.admin, group: 'Website' } },
    { ...Footer, admin: { ...Footer.admin, group: 'Website' } },
  ],
  plugins,
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true

        const secret = process.env.CRON_SECRET
        if (!secret) return false

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${secret}`
      },
    },
    tasks: [],
  },
})

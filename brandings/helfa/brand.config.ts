// helfa.social brand on the runtime branding mechanism (replaces branding/constants/*.js).
//
// Authored in TypeScript against @ocelot-social/branding: `defineBranding` type-checks these
// overrides against the branding schema; a wrong key or type FAILS the build. Only values that
// differ from the framework defaults are set (sparse override) — this brand is deliberately close to
// vanilla, so most of the old constants files map to nothing at all here:
//   • donation (gradient), group name lengths, the logo header width/click, the landing page and the
//     footer order all already MATCH the framework default;
//   • there was no THEME_COLOR, so the brand keeps the framework palette (no theme stylesheet).
//
// Content layout (one served assets folder, dynamically bound at runtime): assets/ = images,
// html/ = static page HTML per locale. Paths are ROOT-relative; the multi-brand build namespaces
// them to /branding/helfa/… (collision-free).
//
// NOT here: e-mails / e-mail links (SUPPORT_EMAIL, ORGANIZATION_LINK, SUPPORT_LINK) are ENV → set in
// helmfile/environments/*.yaml.gotmpl.
import { defineBranding, type LinkPageKey } from '@ocelot-social/branding'

const HTML_FILE: Partial<Record<LinkPageKey, string>> = {
  organization: 'organization',
  donate: 'donate',
  imprint: 'imprint',
  termsAndConditions: 'terms-and-conditions',
  codeOfConduct: 'code-of-conduct',
  dataPrivacy: 'data-privacy',
  faq: 'faq',
  support: 'support',
}
const html = Object.fromEntries(
  Object.entries(HTML_FILE).map(([page, file]) => [
    page,
    { de: `html/de/${file}.html`, en: `html/en/${file}.html` },
  ]),
)

export default defineBranding({
  about: {
    description: 'helfa.social — the H.e.l.f.a. community network, driven by ocelot.social.',
  },
  metadata: {
    applicationName: 'helfa.social',
    applicationShortName: 'helfa.social',
    applicationDescription: 'H.e.l.f.a. Community Network driven by ocelot.social',
    organizationName: 'H.e.l.f.a. Community',
    organizationJurisdiction: 'Deutschland',
    // Link previews (Discord, WhatsApp, …) render no SVG, so the squared logo cannot stand in: without
    // a raster image of its own the preview shows the framework's ocelot. Rendered from
    // assets/logo-squared.svg at 1200x1140 on white (transparency turns black in some previews).
    ogImage: 'assets/og-image.png',
    ogImageAlt: 'helfa.social Logo',
  },
  group: {
    descriptionMinLength: 10,
  },
  theme: {
    colorScheme: 'light dark',
    // The e-mails stay light. Needs an Ocelot release with `theme.emailColorScheme`.
    emailColorScheme: 'light',
  },
  logos: {
    headerPath: 'assets/logo-horizontal.svg',
    headerMobilePath: 'assets/logo-horizontal.svg',
    signupPath: 'assets/logo-squared.svg',
    welcomePath: 'assets/logo-squared.svg',
    logoutPath: 'assets/logo-squared.svg',
    passwordResetPath: 'assets/logo-squared.svg',
    // The dark theme: the lettering in the text colour of the dark theme, the brown of the tree a light tan, the green as it is.
    light: {},
    dark: {
      headerPath: 'assets/logo-horizontal-dark.svg',
      headerMobilePath: 'assets/logo-horizontal-dark.svg',
      signupPath: 'assets/logo-squared-dark.svg',
      welcomePath: 'assets/logo-squared-dark.svg',
      logoutPath: 'assets/logo-squared-dark.svg',
      passwordResetPath: 'assets/logo-squared-dark.svg',
    },
  },
  headerMenu: {
    // Donation button; the icon used to be the framework-served /icon.png and is now a brand asset.
    customButton: {
      // The tree of the logo, without lettering, for each theme. The app icon (icon.png) has its own ground.
      iconPath: 'assets/donate-icon.svg',
      light: { iconPath: 'assets/donate-icon.svg' },
      dark: { iconPath: 'assets/donate-icon-dark.svg' },
      iconWidth: '28px',
      iconAltText: 'Donate',
      toolTipIdent: 'rebranding.header.donate.tooltip',
      path: '/donate',
    },
  },
  links: {
    // Every static page is INTERNAL here. The framework defaults point four of them at ocelot.social,
    // so they have to be cleared explicitly — `null` means "no external link", which is distinct from
    // omitting the field (that would inherit the default).
    pages: {
      organization: { externalLink: null },
      donate: { externalLink: null },
      imprint: { externalLink: null },
      support: { externalLink: null },
    },
  },
  assets: {
    // The tokens of the brand: none are set on purpose, the framework colours apply.
    tokens: 'assets/css/tokens.css',
    css: [],
    html,
    favicon: 'assets/favicon.ico',
    // The square raster icon: apple-touch-icon (iOS home screen) + PWA install icon. Unset, both fall
    // back to the framework's own file — the vanilla ocelot — on this fully branded instance.
    icon: 'assets/icon.png',
  },
  locales: {
    de: { rebranding: { header: { donate: { tooltip: 'Spenden' } } } },
    en: { rebranding: { header: { donate: { tooltip: 'Donate' } } } },
  },
})

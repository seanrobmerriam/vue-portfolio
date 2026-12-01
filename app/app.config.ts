export default defineAppConfig({
  ui: {
    colors: {
      primary: 'yellow',
      neutral: 'slate'
    },
    pageLogos: {
      slots: {
        root: 'relative overflow-hidden',
        logos: 'mt-0',
        logo: 'size-12 shrink-0'
      },
      variants: {
        marquee: {
          false: {
            logos: 'flex shrink justify-start gap-(--gap) [--gap:--spacing(16)]'
          }
        }
      }
    }
  }
  }
)

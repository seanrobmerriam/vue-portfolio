export default defineAppConfig({
  ui: {
    colors: {
      primary: 'yellow',
      neutral: 'slate'
    },
    pageLogos: {
      slots: {
        root: 'relative overflow-hidden',
        title: 'text-lg text-center font-semibold text-highlighted',
        logos: 'mt-0',
        logo: 'size-12 shrink-0'
      },
      variants: {
        marquee: {
          false: {
            logos: 'flex items-center shrink justify-end     <UPageLogos
     orientation="vertical"
    :items="[
      'i-simple-icons-github',
      'i-simple-icons-discord',
      'i-simple-icons-twitter',
      'i-simple-icons-linkedin',
    ]"
  /> gap-(--gap) [--gap:--spacing(16)]'
          }
        }
      }
    }
  }
  }
)

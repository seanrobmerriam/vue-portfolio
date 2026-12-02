<template>
<UPageHero
  orientation="horizontal"
  title="Hi, I'm Sean."
  description="Based out of Santa Cruz, CA — I design and build production-ready products for the modern web."
  :links="[
    {
      label: 'Contact',
      to: '/contact',
      target: '_blank',
      trailingIcon: 'i-lucide-arrow-right',
      size: 'xl',
    },
    {
      label: 'View work',
      to: 'https://github.com/nuxt-ui-templates/starter',
      target: '_blank',
      icon: 'i-simple-icons-github',
      size: 'xl',
      color: 'neutral',
      variant: 'subtle',
    },
  ]"
>
  <img
    src="/img/sean.png"
    alt="Sean Merriam Illustration"
    class="size-80 shadow-xl shadow-white rotate-4 justify-self-center"
  />
  <UPageLogos
    orientation="vertical"
    :items="[
      'i-simple-icons-github',
      'i-simple-icons-discord',
      'i-simple-icons-twitter',
      'i-simple-icons-linkedin',
    ]"
  />
</UPageHero>
</template>

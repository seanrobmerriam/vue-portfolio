<template>
  <UPageCTA
    title="Ready to build your next product?"
    reverse="true"
    orientation="vertical"
    description="Send me a message with your project requirements and I'll get back to you soon."
    variant="outline"
    :links="[
      {
        label: 'Start building',
        to: 'https://ui.nuxt.com/docs/getting-started/installation/nuxt',
        target: '_blank',
        trailingIcon: 'i-lucide-arrow-right',
        color: 'neutral',
      },
      {
        label: 'View on GitHub',
        to: 'https://github.com/nuxt-ui-templates/starter',
        target: '_blank',
        icon: 'i-simple-icons-github',
        color: 'neutral',
        variant: 'outline',
      },
    ]"
  />
</template>

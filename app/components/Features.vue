<template>
  <UPageSection
    headline="Features"
    orientation="vertical"
    reverse="false"
    id="features"
    title="Platforms built to serve content"
    description="Keep your users coming back with a modern web experience."
    :features="[
      {
        icon: 'i-lucide-rocket',
        title: 'Production-ready from day one',
        description:
          'Industry best practices keep your sites and applications running smoothly.',
      },
      {
        icon: 'i-lucide-palette',
        title: 'Beautiful by default',
        description:
          'A token based design system with consistent spacing and polished, accessible components that look great out of the box.',
      },
      {
        icon: 'i-lucide-zap',
        title: 'Lightning fast',
        description:
          'Optimized for performance with support for server-side rendering, serverless postgres, object storage, and edge-ready deployments. Your users will love the speed.',
      },
      {
        icon: 'i-lucide-blocks',
        title: 'Components included',
        description:
          'Custom component library included with every web product. From forms to navigation, everything is accessible, responsive, and fully customizable.',
      },
      {
        icon: 'i-lucide-code-2',
        title: 'Content first design',
        description:
          'Support for MDX, markdoc, and other markdown based content workflows. Don\'t spend another second adding new features to a legacy CMS.',
      },
      {
        icon: 'i-lucide-shield-check',
        title: 'Built for scale',
        description:
          'Enterprise-ready architecture with proper error handling, SEO optimization, and security best practices built-in.',
      },
    ]"
  >
  </UPageSection>
</template>

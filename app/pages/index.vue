<template>
  <UPageSection id="hero">
    <Hero />
  </UPageSection>

  <UPageSection>
    <CTA />
  </UPageSection>

  <UPageSection>
     <Features />
  </UPageSection>

  <UPageSection>
    <RecentPosts />
  </UPageSection>



  <UPageSection id="demos">
    <DemoSites>
      <NuxtImg
        :src="item"
        width="400"
        height="250"
        class="rounded-lg"
        loading="eager"
      />
    </DemoSites>
  </UPageSection>

</template>

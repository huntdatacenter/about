<script lang="ts">
import artworksData from "../../../../gallery/data/artworks.json"

interface Artwork {
  id: string
  artworkId: string
  title: string
  category: string
  subcategory: string
  description: string
  creator: string
  year: string
  version: string
  tags: string[]
  thumbnail: string
  sizes: {
    full: string
    medium: string
    small: string
    xsmall: string
  }
}

export default {
  computed: {
    illustrations(): Artwork[] {
      return (artworksData.artworks as Artwork[]).filter((a) => a.category === "Illustrations")
    },
    illustrationsCount(): number {
      return this.illustrations.length
    },
  },
}
</script>

<template>
  <div class="hc-home-page">
    <div class="hc-header" style="display: none;"></div>

    <div class="gallery-section-white">
      <div class="hc-block-container">
        <div class="gallery-breadcrumb">
          <a href="/">Home</a>
          <span class="gallery-breadcrumb-sep">/</span>
          <span>Gallery</span>
        </div>

        <div class="hc-new-title">
          The HUNT Cloud gallery
        </div>
        <div class="hc-new-subtitle" style="margin-bottom: 48px;">
          We enjoy working at the intersection of art and technology. These pages proudly present artworks by members of our HUNT Cloud team.
        </div>

        <v-row class="hc-cards" justify="center">
          <GalleryCategoryCard
            title="Illustrations"
            description="Our magical world of data science is filled with abstract ideas. Here, we present illustrations where we imagine such ideas in practical forms to ease dialogues and strengthen cooperation."
            href="/gallery/illustrations/"
            :count="illustrationsCount"
            image="https://assets.hdc.ntnu.no/assets/artworks/hunt-cloud_explore-the-new-world_small.jpg"
          />
          <GalleryCategoryCard
            title="Videos"
            description="There are so many great ideas out there. Here, we explore perspectives in the intersections of knowledge, collaboration and creativity - all to advance knowledge from sensitive data."
            href="/gallery/videos/"
            :count="7"
            type="video"
            image="https://img.youtube.com/vi/eMbw9XUXxA0/maxresdefault.jpg"
          />
        </v-row>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gallery-section-white {
  background: #ffffff;
  width: 100vw;
  max-width: 100%;
  min-height: 100px;
  line-height: 1.2;
}

.gallery-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  font-size: 0.9rem;
  color: var(--vp-c-text-3);
  flex-wrap: wrap;
}

.gallery-breadcrumb a {
  color: var(--ntnu-blue);
  text-decoration: none;
  font-weight: 500;
  transition: opacity 0.2s ease;
}

.gallery-breadcrumb a:hover {
  opacity: 0.8;
  text-decoration: underline;
}

.gallery-breadcrumb-sep {
  color: var(--vp-c-text-3);
  opacity: 0.5;
}
</style>

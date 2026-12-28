<script lang="ts">
import artworksData from "../../../../gallery/data/artworks.json"

interface Artwork {
  id: string
  artworkId: string
  title: string
  category: string
  subcategory: string
  description: string
  reflections: string
  stories: string[]
  creator: string
  license: string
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
  data() {
    return {
      detailArtwork: null as Artwork | null,
    }
  },
  mounted() {
    const params = new URLSearchParams(window.location.search)
    const artworkId = params.get('artwork')
    if (artworkId) {
      const found = (artworksData.artworks as Artwork[]).find(
        (a) => a.id === artworkId || a.artworkId === artworkId
      )
      if (found) this.detailArtwork = found
    }
  },
}
</script>

<template>
  <div class="hc-home-page">
    <div class="gallery-section-white">
      <div class="hc-block-container" style="max-width: 1400px;">
        <!-- Grid view -->
        <div v-if="!detailArtwork">
          <div class="gallery-breadcrumb">
            <a href="/gallery/">Gallery</a>
            <span class="gallery-breadcrumb-sep">/</span>
            <span>Illustrations</span>
          </div>

          <div class="hc-subsection-title">
            Illustrations
          </div>
          <div class="hc-subsection-subtitle">
            Imagining data science in practical forms
          </div>

          <div class="gallery-intro" style="max-width: 800px; margin: -20px 0 20px;">
            <p>
              Our fascinating world of data science is filled with abstract ideas that are hard to grasp and harder to discuss - such as data value, data space, clouds and ethical dimensions. Here, we present hand-crafted illustrations where we imagine such ideas into practical forms.
            </p>
            <p>
              Our aim is to visualize ideas and concepts to ease dialogues and strengthen cooperation by making the abstract world of data science more understandable. And maybe contributing a tiny bit of soul and identity to the field of sensitive data science on the way.
            </p>

            <div class="gallery-creator-box">
              <h3 class="gallery-intro-heading">About the creator</h3>
              <p>
                These illustrations are hand-crafted by <a href="/people/ingunn-ferstad">Ingunn B Ferstad</a> in collaboration with the HUNT Cloud team. We are truly appreciative that Ingunn entered the fascinating field of data sciences, and on her way established and evolved the exciting world that ends up in these illustrations.
              </p>
            </div>
          </div>

          <div class="gallery-license" style="max-width: 800px; margin: 0 0 40px;">
            <p>
              We have made the illustrations available under the <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0 license</a> from Creative Commons. This means that you are free to share, copy and reuse the artworks in any medium or format as long as you follow three simple terms: (1) <span class="small-caps">give appropriate credit to the creator</span>, (2) <span class="small-caps">do not use the artwork for commercial purposes</span>, and (3) <span class="small-caps">do not distribute modified versions of the artwork</span>.
            </p>
          </div>

          <GalleryGrid category="Illustrations" />
        </div>

        <!-- Detail view -->
        <div v-else>
          <div class="gallery-breadcrumb">
            <a href="/gallery/">Gallery</a>
            <span class="gallery-breadcrumb-sep">/</span>
            <a :href="'/gallery/illustrations/'">Illustrations</a>
            <span class="gallery-breadcrumb-sep">/</span>
            <span>{{ detailArtwork.title }}</span>
          </div>

          <GalleryArtworkDetail :artwork="detailArtwork" back-href="/gallery/illustrations/" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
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

/* Override .hc-block-gray's white text on light gray background */
:deep(.hc-subsection-title) {
  color: var(--vp-c-text-1) !important;
}

:deep(.hc-subsection-subtitle) {
  color: var(--vp-c-text-2) !important;
}

:deep(.hc-subsection-text) {
  color: var(--vp-c-text-2) !important;
}

.gallery-section-white {
  background: #ffffff;
  width: 100vw;
  max-width: 100%;
  min-height: 100px;
  line-height: 1.2;
}

.gallery-intro {
  margin: 0 0 40px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.gallery-intro p {
  margin-bottom: 1rem;
}

.gallery-quote {
  font-style: italic;
  font-size: 1.35rem;
  color: var(--vp-c-text-1);
  margin: 0 0 4px;
  padding: 0;
  border: none;
}

.gallery-quote-source {
  font-size: 0.95rem;
  color: var(--vp-c-text-3);
  margin-bottom: 24px;
}

.gallery-intro-heading {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin-top: 28px;
  margin-bottom: 12px;
}

.gallery-intro a {
  color: var(--ntnu-blue);
  text-decoration: none;
  font-weight: 500;
}

.gallery-intro a:hover {
  text-decoration: none;
}

.gallery-license a {
  color: var(--ntnu-blue);
  text-decoration: none;
}

.gallery-creator-box {
  background: #f1eef0ff;
  border-radius: 15px;
  padding: 16px 24px 6px;
  margin-top: 24px;
  margin-bottom: 0;
}

.gallery-creator-box .gallery-intro-heading {
  margin-top: 0;
}

.gallery-license {
  margin: 0 0 40px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
  font-size: 0.95rem;
}

.gallery-license ol {
  margin-top: 10px;
  padding-left: 20px;
}

.gallery-license li {
  margin-bottom: 6px;
}

.small-caps {
  font-variant: small-caps;
}
</style>

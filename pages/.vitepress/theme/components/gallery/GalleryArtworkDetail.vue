<script lang="ts">
import artworksData from "../../../../gallery/data/artworks.json"

interface Size {
  label: string
  url: string
}

interface Artwork {
  id: string
  artworkId: string
  title: string
  category: string
  subcategory: string
  description: string
  alt: string
  reflections: string
  stories: string[]
  funFacts?: string[]
  creator: string
  creatorLink: string
  license: string
  year: string
  version: string
  usage: string | string[]
  tags: string[]
  thumbnail: string
  sizes: {
    full: string
    medium: string
    small: string
    xsmall: string
  }
  related?: (string | { id: string; note?: string })[]
}

export default {
  props: {
    artwork: { type: Object as () => Artwork, required: true },
    backHref: { type: String, default: '/gallery/illustrations/' },
  },
  computed: {
    downloadSizes(): Size[] {
      const sizeOrder = ['full', 'medium', 'small', 'xsmall']
      const labels: Record<string, string> = {
        full: 'Full size',
        medium: 'Medium',
        small: 'Small',
        xsmall: 'Extra small',
      }
      return sizeOrder
        .filter((key) => this.artwork.sizes?.[key])
        .map((key) => ({ label: labels[key] || key, url: this.artwork.sizes[key] }))
    },
    hasMetadata(): boolean {
      return !!(this.artwork.creator || this.artwork.license || this.artwork.year || this.artwork.version)
    },
    hasStories(): boolean {
      return !!(this.artwork.stories && this.artwork.stories.length > 0)
    },
    hasReflections(): boolean {
      return !!(this.artwork.reflections && this.artwork.reflections.length > 0)
    },
    hasFunFacts(): boolean {
      return !!(this.artwork.funFacts && this.artwork.funFacts.length > 0)
    },
    hasUsage(): boolean {
      if (!this.artwork.usage) return false
      if (typeof this.artwork.usage === 'string') return this.artwork.usage.length > 0
      return this.artwork.usage.length > 0
    },
    relatedItems(): { artwork: Artwork; note?: string }[] {
      if (!this.artwork.related || this.artwork.related.length === 0) return []
      const items = this.artwork.related
        .map((item) => {
          const id = typeof item === 'string' ? item : item.id
          const note = typeof item === 'string' ? undefined : item.note
          const relatedArtwork = (artworksData.artworks as Artwork[]).find((a) => a.id === id)
          if (!relatedArtwork) return null
          return { artwork: relatedArtwork, note }
        })
        .filter((item): item is { artwork: Artwork; note?: string } => item !== null)
      return items
    },
  },
  methods: {
    openRelatedArtwork(id: string) {
      const currentUrl = new URL(window.location.href)
      currentUrl.searchParams.set('artwork', id)
      window.location.href = currentUrl.toString()
    },
    linkify(text: string): string {
      // Convert markdown links [text](url) to HTML anchor tags
      const mdLinkPattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g
      text = text.replace(mdLinkPattern, (_, linkText, url) => `<a href="${url}" target="_blank" rel="noopener noreferrer" class="artwork-fun-fact-link">${linkText}</a>`)
      // Also auto-link bare URLs
      const urlPattern = /https?:\/\/[^\s)]+/g
      return text.replace(urlPattern, (url) => `<a href="${url}" target="_blank" rel="noopener noreferrer" class="artwork-fun-fact-link">${url}</a>`)
    },
  },
}
</script>

<template>
  <div class="artwork-detail">
    <v-btn
      variant="text"
      prepend-icon="mdi-arrow-left"
      class="artwork-back-btn mb-4"
      @click="goBack"
    >
      Back
    </v-btn>

    <v-row>
      <v-col cols="12" lg="8" class="mx-auto">
        <div class="artwork-image-frame">
          <a
            :href="artwork.sizes.medium || artwork.sizes.full"
            target="_blank"
            class="artwork-image-link"
            :title="artwork.alt || artwork.title"
          >
            <v-img
              :src="artwork.sizes.medium || artwork.sizes.full"
              :alt="artwork.alt || artwork.title"
              class="artwork-image"
              contain
              aspect-ratio="1"
            >
              <template v-slot:placeholder>
                <div class="artwork-image-placeholder">
                  <v-icon icon="mdi-image" size="48" color="#00509e" opacity="0.4"></v-icon>
                </div>
              </template>
            </v-img>
          </a>
        </div>
      </v-col>
    </v-row>

    <div class="artwork-meta-header">
      <h1 class="artwork-detail-title">{{ artwork.title }}</h1>
      <p v-if="artwork.subcategory" class="artwork-detail-subcategory">{{ artwork.subcategory }}</p>
    </div>

    <div v-if="artwork.description" class="artwork-detail-section">
      <h2 class="artwork-section-title">About</h2>
      <p class="artwork-detail-description">{{ artwork.description }}</p>
    </div>

    <div v-if="hasReflections" class="artwork-detail-section">
      <h2 class="artwork-section-title">Reflections</h2>
      <p class="artwork-detail-description">{{ artwork.reflections }}</p>
    </div>

    <div v-if="hasStories" class="artwork-detail-section">
      <h2 class="artwork-section-title">Stories</h2>
      <div
        v-for="(story, index) in artwork.stories"
        :key="index"
        class="artwork-story"
      >
        <p>{{ story }}</p>
      </div>
    </div>

    <div v-if="hasMetadata" class="artwork-detail-section">
      <h2 class="artwork-section-title">Details</h2>
      <div class="artwork-meta-grid">
        <div v-if="artwork.creator" class="artwork-meta-item">
          <span class="artwork-meta-label">Creator</span>
          <a v-if="artwork.creatorLink" :href="artwork.creatorLink" class="artwork-meta-link">{{ artwork.creator }}</a>
          <span v-else class="artwork-meta-value">{{ artwork.creator }}</span>
        </div>
        <div v-if="artwork.year" class="artwork-meta-item">
          <span class="artwork-meta-label">Year</span>
          <span class="artwork-meta-value">{{ artwork.year }}</span>
        </div>
        <div v-if="artwork.version" class="artwork-meta-item">
          <span class="artwork-meta-label">Version</span>
          <span class="artwork-meta-value">{{ artwork.version }}</span>
        </div>
        <div v-if="artwork.license" class="artwork-meta-item">
          <span class="artwork-meta-label">License</span>
          <span class="artwork-meta-value">{{ artwork.license }}</span>
        </div>
        <div v-if="artwork.artworkId" class="artwork-meta-item">
          <span class="artwork-meta-label">ID</span>
          <span class="artwork-meta-value">{{ artwork.artworkId }}</span>
        </div>
      </div>
    </div>

    <div v-if="hasUsage" class="artwork-detail-section">
      <h2 class="artwork-section-title">Our usage</h2>
      <div v-if="Array.isArray(artwork.usage) && artwork.usage.length > 0">
        <p class="artwork-usage-intro">{{ artwork.usage[0] }}</p>
        <ul v-if="artwork.usage.length > 1" class="artwork-usage-list">
          <li v-for="(item, index) in artwork.usage.slice(1)" :key="index" class="artwork-usage-item">{{ item }}</li>
        </ul>
      </div>
      <p v-else class="artwork-detail-description">{{ artwork.usage }}</p>
    </div>

    <div v-if="downloadSizes.length > 0" class="artwork-detail-section">
      <h2 class="artwork-section-title">Download</h2>
      <div class="artwork-downloads">
        <a
          v-for="size in downloadSizes"
          :key="size.url"
          :href="size.url"
          target="_blank"
          class="artwork-download-btn"
        >
          <v-icon icon="mdi-download" size="16" class="mr-1"></v-icon>
          {{ size.label }}
        </a>
      </div>
    </div>

    <div v-if="artwork.tags && artwork.tags.length" class="artwork-detail-section artwork-tags-section">
      <div class="artwork-tags">
        <v-chip
          v-for="tag in artwork.tags"
          :key="tag"
          :href="'/gallery/illustrations/?tag=' + encodeURIComponent(tag)"
          size="small"
          variant="outlined"
          class="artwork-tag"
          link
        >
          {{ tag }}
        </v-chip>
      </div>
    </div>

    <div v-if="relatedItems.length > 0" class="artwork-detail-section">
      <h2 class="artwork-section-title">Related artwork</h2>
      <div class="artwork-related-grid">
        <div
          v-for="item in relatedItems"
          :key="item.artwork.id"
          class="artwork-related-card"
          @click="openRelatedArtwork(item.artwork.id)"
        >
          <div class="artwork-related-thumb">
            <v-img
              :src="item.artwork.thumbnail"
              :alt="item.artwork.title"
              contain
              aspect-ratio="0.75"
              class="artwork-related-vimg"
            >
              <template v-slot:placeholder>
                <div class="artwork-related-placeholder">
                  <v-icon icon="mdi-image" size="24" color="#00509e" opacity="0.4"></v-icon>
                </div>
              </template>
            </v-img>
          </div>
          <div class="artwork-related-info">
            <span class="artwork-related-title">{{ item.artwork.title }}</span>
            <p v-if="item.note" class="artwork-related-note">{{ item.note }}</p>
            <p v-else-if="item.artwork.subcategory" class="artwork-related-meta">{{ item.artwork.subcategory }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-if="hasFunFacts" class="artwork-detail-section">
      <h2 class="artwork-section-title">Fun facts</h2>
      <ul class="artwork-fun-facts-list">
        <li v-for="(fact, index) in artwork.funFacts" :key="index" class="artwork-fun-fact" v-html="linkify(fact)">
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.artwork-detail {
  max-width: 900px;
  margin: 0 auto;
}

.artwork-back-btn {
  color: var(--ntnu-blue);
  font-weight: 500;
  text-transform: none;
  letter-spacing: normal;
  padding-left: 0;
}

.artwork-image-frame {
  background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 32px;
  border: 1px solid var(--vp-c-divider);
}

.artwork-image-link {
  display: block;
  cursor: pointer;
}

.artwork-image {
  display: block;
}

.artwork-image-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
}

.artwork-meta-header {
  text-align: center;
  margin-bottom: 32px;
}

.artwork-detail-title {
  font-size: 2rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 8px;
  line-height: 1.2;
}

.artwork-detail-subcategory {
  font-size: 1rem;
  color: var(--vp-c-text-3);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.artwork-detail-section {
  margin-bottom: 16px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.artwork-detail-section:last-of-type {
  border-bottom: none;
}

.artwork-section-title {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin-top: 0;
  margin-bottom: 12px;
}

.artwork-detail-description {
  color: var(--vp-c-text-2);
  font-size: 1rem;
  line-height: 1.7;
  font-weight: 300;
}

.artwork-story {
  margin-bottom: 16px;
  padding: 16px 20px;
  background: var(--vp-c-bg);
  border-radius: 10px;
  border-left: 3px solid var(--ntnu-blue);
}

.artwork-story p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 0.95rem;
  line-height: 1.65;
  font-weight: 300;
}

.artwork-meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.artwork-meta-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.artwork-meta-label {
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 500;
}

.artwork-meta-value {
  font-size: 0.95rem;
  color: var(--vp-c-text-2);
  font-weight: 400;
}

.artwork-meta-link {
  font-size: 0.95rem;
  color: var(--ntnu-blue);
  font-weight: 500;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.artwork-meta-link:hover {
  opacity: 0.8;
  text-decoration: underline;
}

.artwork-downloads {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.artwork-download-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  border-radius: 8px;
  background: var(--ntnu-blue-soft);
  color: var(--ntnu-blue);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.artwork-download-btn:hover {
  background: rgba(0, 80, 158, 0.15);
  text-decoration: underline;
}

.artwork-usage-intro {
  color: var(--vp-c-text-2);
  font-size: 1rem;
  line-height: 1.6;
  font-weight: 400;
  margin: 0 0 8px;
}

.artwork-usage-list {
  list-style-type: disc;
  padding-left: 20px;
  margin: 0;
  color: var(--vp-c-text-2);
}

.artwork-usage-item {
  margin-bottom: 8px;
  line-height: 1.6;
}

.artwork-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.artwork-tag {
  font-size: 0.8rem;
  text-decoration: none;
}

@media (max-width: 719px) {
  .artwork-detail-title {
    font-size: 1.6rem;
  }

  .artwork-meta-grid {
    grid-template-columns: 1fr;
  }
}

/* Related artwork section */
.artwork-related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

.artwork-related-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.artwork-related-card:hover {
  border-color: var(--ntnu-blue-border);
  box-shadow: 0 4px 16px rgba(0, 80, 158, 0.08);
  transform: translateY(-1px);
}

.artwork-related-thumb {
  width: 68px;
  height: auto;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
}

.artwork-related-vimg {
  display: block;
}

.artwork-related-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
}

.artwork-related-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.artwork-related-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  line-height: 1.3;
}

.artwork-related-note {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  line-height: 1.4;
  margin: 0;
  font-weight: 300;
}

.artwork-related-meta {
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
  line-height: 1.3;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.artwork-fun-facts-list {
  list-style-type: disc;
  padding-left: 20px;
  margin: 0;
  color: var(--vp-c-text-2);
}

.artwork-fun-fact {
  margin-bottom: 8px;
  line-height: 1.6;
}

.artwork-fun-fact-link {
  color: var(--ntnu-blue);
  text-decoration: none;
}

.artwork-fun-fact-link:hover {
  text-decoration: underline;
}

@media (max-width: 719px) {
  .artwork-related-grid {
    grid-template-columns: 1fr;
  }
}
</style>

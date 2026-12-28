<script lang="ts">
export default {
  props: {
    artwork: {
      type: Object,
      required: true,
    },
  },
  computed: {
    truncatedDescription() {
      const text = 'artworks-about' in this.artwork
        ? this.artwork['artworks-about']
        : (this.artwork.description || '')
      if (!text) return ''
      if (text.length <= 140) return text
      return text.substring(0, 140) + '...'
    },
    isScenery() {
      return this.artwork.category === 'Illustrations' && this.artwork.tags && this.artwork.tags.includes('scenery')
    },
  },
  methods: {
    openDetail() {
      const currentUrl = new URL(window.location.href)
      currentUrl.searchParams.set('artwork', this.artwork.id)
      window.location.href = currentUrl.toString()
    },
  },
}
</script>

<template>
  <v-col cols="12" sm="6" md="4" lg="3" class="align-self-stretch">
    <v-hover>
      <template v-slot:default="{ isHovering, props }">
        <v-card
          v-bind="props"
          :class="['gallery-card', { 'gallery-card-portraits': artwork.category === 'Portraits' }]"
          variant="flat"
          @click="openDetail"
        >
          <div :class="['gallery-card-image-wrapper', {
            'gallery-card-image-wrapper-dark': artwork.category === 'Portraits' || isScenery,
            'gallery-card-image-wrapper-light': artwork.category === 'Illustrations' && !isScenery
          }]">
            <v-img
              :src="artwork.thumbnail"
              :alt="artwork.title"
              class="gallery-card-image"
              contain
              aspect-ratio="0.75"
              :class="{ 'gallery-card-image-hover': isHovering }"
            >
              <template v-slot:placeholder>
                <div class="gallery-card-placeholder">
                  <v-icon icon="mdi-image" size="40" color="#00509e" opacity="0.4"></v-icon>
                </div>
              </template>
            </v-img>
          </div>

          <v-card-text class="gallery-card-content">
            <h3 class="gallery-card-title">{{ artwork.title }}</h3>

            <p v-if="truncatedDescription" class="gallery-card-description">
              {{ truncatedDescription }}
            </p>

            <p v-if="artwork.creator" class="gallery-card-creator">
              {{ artwork.creator }}
            </p>

            <div v-if="artwork.subcategory" class="gallery-card-tags">
              <span class="gallery-card-tag gallery-card-tag-main">
                {{ artwork.subcategory }}
              </span>
            </div>
          </v-card-text>
        </v-card>
      </template>
    </v-hover>
  </v-col>
</template>

<style scoped>
.gallery-card {
  border-radius: 14px !important;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  overflow: hidden;
  transition:
    border-color 0.35s ease,
    box-shadow 0.35s ease,
    transform 0.35s ease;
  cursor: pointer;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.gallery-card:hover {
  border-color: var(--ntnu-blue-border);
  box-shadow: 0 8px 30px rgba(0, 80, 158, 0.08) !important;
  transform: translateY(-2px);
}

.gallery-card-image-wrapper {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
}

.gallery-card-image {
  transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.gallery-card-image-hover {
  transform: scale(1.04);
}

.gallery-card-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  background: #f5f7fa;
}

.gallery-card-image-wrapper-dark .gallery-card-placeholder {
  background: #111111;
}

.gallery-card-image-wrapper-dark .gallery-card-placeholder {
  background: #111111;
}

.gallery-card-content {
  padding: 16px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.gallery-card-title {
  color: var(--vp-c-text-1);
  font-size: 1.05rem;
  font-weight: 600;
  margin-bottom: 8px;
  line-height: 1.3;
  text-align: center;
}

.gallery-card-description {
  color: var(--vp-c-text-2);
  font-size: 0.95rem;
  line-height: 1.5;
  font-weight: 300;
  margin-bottom: 12px;
  text-align: center;
}

.gallery-card-creator {
  color: var(--vp-c-text-3);
  font-size: 0.78rem;
  line-height: 1.4;
  font-weight: 400;
  margin-bottom: 12px;
  text-align: center;
}

.gallery-card-creator-link {
  color: var(--ntnu-blue);
  text-decoration: none;
  font-weight: 500;
  transition: opacity 0.2s ease;
}

.gallery-card-creator-link:hover {
  opacity: 0.8;
  text-decoration: underline;
}

.gallery-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: center;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--vp-c-divider);
}

.gallery-card-tag {
  font-size: 0.7rem;
  color: var(--vp-c-text-3);
  background: rgba(120, 120, 128, 0.08);
  padding: 2px 8px;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.35px;
  font-weight: 500;
  white-space: nowrap;
}

.gallery-card-image-wrapper-dark {
  background: #111111 !important;
}

.gallery-card-image-wrapper-light {
  background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%) !important;
}

.gallery-card-portraits {
  background: #f5f5f5 !important;
  border-color: #e0e0e0 !important;
}

.gallery-card-portraits:hover {
  border-color: #cccccc !important;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06) !important;
}

@media (max-width: 719px) {
  .gallery-card:hover {
    transform: none;
  }
}
</style>

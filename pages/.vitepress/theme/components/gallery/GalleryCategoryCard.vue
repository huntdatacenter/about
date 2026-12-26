<script lang="ts">
export default {
  props: {
    title: { type: String, required: true },
    description: { type: String, required: true },
    href: { type: String, required: true },
    count: { type: Number, default: 0 },
    image: { type: String, default: "" },
    type: { type: String, default: "artwork" },
  },
}
</script>

<template>
  <v-col cols="12" sm="6" md="4" class="align-self-stretch">
    <v-hover>
      <template v-slot:default="{ isHovering, props }">
        <v-card
          v-bind="props"
          class="gallery-category-card h-100"
          variant="flat"
          :href="href"
        >
          <div v-if="image" class="gallery-category-image-wrapper">
            <img
              :src="image"
              :alt="title"
              :class="['gallery-category-image', { 'gallery-category-image-hover': isHovering }]"
            />
          </div>

          <v-card-text class="gallery-category-content">
            <div class="gallery-category-body">
              <h3 class="gallery-category-title">{{ title }}</h3>
              <p class="gallery-category-count">{{ count }} {{ type }}{{ count !== 1 ? 's' : '' }}</p>
              <div class="gallery-category-spacer"></div>
              <div class="gallery-category-text">{{ description }}</div>
            </div>
          </v-card-text>
        </v-card>
      </template>
    </v-hover>
  </v-col>
</template>

<style scoped>
.gallery-category-card {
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
  text-decoration: none;
  display: flex;
  flex-direction: column;
}

.gallery-category-card:hover {
  border-color: var(--ntnu-blue-border);
  box-shadow: 0 8px 30px rgba(0, 80, 158, 0.08) !important;
  transform: translateY(-2px);
}

.gallery-category-image-wrapper {
  position: relative;
  overflow: hidden;
  background: #111111;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  height: 280px;
  flex-shrink: 0;
}

.gallery-category-image {
  max-height: 240px;
  max-width: 100%;
  width: auto;
  object-fit: contain;
  transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.gallery-category-image-hover {
  transform: scale(1.04);
}

.gallery-category-content {
  padding: 16px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.gallery-category-title {
  color: var(--vp-c-text-1);
  font-size: 1.25rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 8px;
  transition: color 0.2s ease;
}

.gallery-category-card:hover .gallery-category-title {
  color: var(--ntnu-blue);
}

.gallery-category-count {
  color: var(--vp-c-text-3);
  font-size: 0.9rem;
  text-align: center;
  margin-bottom: 10px;
}

.gallery-category-text {
  color: var(--vp-c-text-2);
  line-height: 1.65;
  font-weight: 300;
  font-size: 0.95rem;
  text-align: center;
  margin-top: auto;
}

@media (max-width: 719px) {
  .gallery-category-image-wrapper {
    height: auto;
    min-height: unset;
    padding: 16px;
  }

  .gallery-category-image {
    max-height: 260px;
    width: 100%;
    height: auto;
  }

  .gallery-category-card:hover {
    transform: none;
  }
}
</style>

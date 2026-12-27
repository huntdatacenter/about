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

const subcategoryIngresses: Record<string, string> = {
  Characters:
    "People and personalities that bring data science to life. These illustrations capture the human elements of research: curiosity, guidance, emotion, and collaboration.",
  Objects:
    "Tools, artifacts, and symbols that represent concepts in data science. From keys and compasses to bottles and cakes, these images give abstract ideas a tangible form.",
  Scenery:
    "Landscapes and environments that set the stage for scientific exploration. Floating islands, portals, and mythical places where data science adventures unfold.",
}

export default {
  props: {
    category: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      activeFilter: "All" as string,
      activeTag: null as string | null,
      shuffled: false,
      shuffledList: [] as Artwork[],
    }
  },
  mounted() {
    const params = new URLSearchParams(window.location.search)
    const filter = params.get("filter")
    if (filter) {
      const match = this.subcategories.find(
        (c: string) => c.toLowerCase() === filter.toLowerCase()
      )
      if (match) this.activeFilter = match
    }
    const tag = params.get("tag")
    if (tag) this.activeTag = tag.toLowerCase()
    const list = (artworksData.artworks as Artwork[]).filter(
      (a) => a.category === this.category
    )
    // Fisher–Yates shuffle
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[list[i], list[j]] = [list[j], list[i]]
    }
    this.shuffledList = list
    this.shuffled = true
  },
  computed: {
    filteredArtworks(): Artwork[] {
      const source = this.shuffled ? this.shuffledList : (artworksData.artworks as Artwork[]).filter((a) => a.category === this.category)
      let list = source
      if (this.activeFilter !== "All") {
        list = list.filter((a) => a.subcategory === this.activeFilter)
      }
      if (this.activeTag) {
        list = list.filter(
          (a) => a.tags && a.tags.some((t) => t.toLowerCase() === this.activeTag)
        )
      }
      return list
    },
    subcategories(): string[] {
      const cats = new Set(
        (artworksData.artworks as Artwork[])
          .filter((a) => a.category === this.category)
          .map((a) => a.subcategory)
      )
      return ["All", ...Array.from(cats).sort()]
    },
    totalCount(): number {
      return (artworksData.artworks as Artwork[]).filter(
        (a) => a.category === this.category
      ).length
    },
    activeIngress(): string {
      // Subcategory ingresses disabled for now
      return ""
    },
  },
  methods: {
    setFilter(filter: string) {
      this.activeFilter = filter
      this.syncUrl()
    },
    setTag(tag: string | null) {
      this.activeTag = tag
      this.syncUrl()
    },
    clearAll() {
      this.activeFilter = "All"
      this.activeTag = null
      this.syncUrl()
    },
    syncUrl() {
      const params = new URLSearchParams(window.location.search)
      if (this.activeFilter !== "All") {
        params.set("filter", this.activeFilter)
      } else {
        params.delete("filter")
      }
      if (this.activeTag) {
        params.set("tag", this.activeTag)
      } else {
        params.delete("tag")
      }
      const qs = params.toString()
      window.history.replaceState(
        {},
        "",
        window.location.pathname + (qs ? `?${qs}` : "")
      )
    },
  },
}
</script>

<template>
  <div>
    <div class="gallery-filters">
      <v-chip
        v-for="cat in subcategories"
        :key="cat"
        :variant="activeFilter === cat ? 'flat' : 'outlined'"
        :color="activeFilter === cat ? '#00509e' : ''"
        size="small"
        class="gallery-filter-chip"
        @click="setFilter(cat)"
      >
        {{ cat }}
      </v-chip>
      <v-chip
        v-if="activeTag"
        size="small"
        variant="tonal"
        color="#00509e"
        closable
        class="gallery-filter-chip"
        @click:close="setTag(null)"
      >
        tag: {{ activeTag }}
      </v-chip>
      <span class="gallery-count">{{ filteredArtworks.length }} of {{ totalCount }}</span>
    </div>

    <div v-if="activeIngress" class="gallery-ingress">
      <p>{{ activeIngress }}</p>
    </div>

    <v-row>
      <GalleryCard
        v-for="artwork in filteredArtworks"
        :key="artwork.id"
        :artwork="artwork"
      />
    </v-row>

    <div v-if="filteredArtworks.length === 0" class="gallery-empty">
      <v-icon icon="mdi-image-off" size="64" color="#ccc" class="mb-4"></v-icon>
      <p>No artworks match the selected filter.</p>
      <v-btn variant="text" color="#00509e" @click="clearAll">Show all</v-btn>
    </div>
  </div>
</template>

<style scoped>
.gallery-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.gallery-filter-chip {
  cursor: pointer;
  font-size: 0.82rem;
  font-weight: 500;
}

.gallery-count {
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
  font-weight: 300;
  margin-left: auto;
}

.gallery-ingress {
  margin-bottom: 24px;
  padding: 16px 20px;
  background: var(--vp-c-bg);
  border-radius: 12px;
  border-left: 4px solid var(--ntnu-blue);
}

.gallery-ingress p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 0.95rem;
  line-height: 1.6;
}

.gallery-empty {
  text-align: center;
  padding: 80px 20px;
}

.gallery-empty p {
  color: var(--vp-c-text-3);
  font-size: 1.05rem;
  margin-bottom: 16px;
}
</style>

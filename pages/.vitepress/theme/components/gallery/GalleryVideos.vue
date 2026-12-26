<script lang="ts">
export default {
  data() {
    return {
      activeFilter: "All" as string,
      videos: [
        {
          id: "richard-bergstrom-bridging-private-public",
          title: "Richard Bergström - Bridging private and public sector in health",
          description: "This is a conversation with Richard Bergström on bridging private and public sector in health. Bergström is the Vice President of European Affairs at IQVIA. He has more than 30 years of experience working in and around the pharmaceutical industry, including as the Director General for both EFPIA and the Swedish Association of the Pharmaceutical Industry. Notably, he was EU's chief negotiator for vaccine contracts during COVID-19.\n\nThe Trondheim Seminar Series are triple helix gatherings that aim to increase understanding of topics across government, industry and academia. The 2025 seminar on the European Health Data Space (EHDS) was organised by Helseplattformen, IQVIA Nordics, and HUNT Cloud/NTNU.",
          guest: "Richard Bergström",
          guestRole: "VP European Affairs, IQVIA",
          interviewer: "Signe Åsberg",
          interviewerRole: "HUNT Cloud, NTNU",
          event: "The Trondheim Seminar on EHDS",
          recorded: "2025-03-11, Trondheim",
          license: "CC BY-NC-ND 4.0",
          year: "2025",
          published: "Apr 22, 2025",
          youtubeId: "rpHQlzJkROA",
          type: "interview",
          sources: [],
        },
        {
          id: "ulf-landegren-creative-freedom",
          title: "Ulf Landegren - Creative freedom and commercialization in science",
          description: "This is a conversation with Ulf Landegren on creative freedom and commercialization of scientific ideas. Ulf Landegren has played a pivotal role in advancing proteomics within biomedical research.\n\nThroughout his career, he has explored innovative tools and diagnostic methods. Ideas from his lab have contributed to many companies. Notably, Landegren co-founded Olink, which was acquired by Thermo Fisher for €2.85 billion in 2023.\n\nThe Nordic Conference on Future Health is a collaboration between the Nordic Society of Human Genetics and Precision Medicine (NSHG-PM) and the Nordic Biobank Network. The 2024 conference was organized by Biobank Norway.\n\nThis conference conversation series aims to present perspectives from our Nordic Future Health community. Our apologies for the noticeable background noise. The conversation was recorded on a busy conference floor.",
          guest: "Ulf Landegren",
          guestRole: "Uppsala University and SciLifeLab",
          interviewer: "Signe Åsberg",
          interviewerRole: "HUNT Cloud, NTNU",
          event: "Nordic Conference on Future Health 2024",
          recorded: "2024-09-09, Clarion Hotel, Trondheim",
          license: "CC BY-NC-ND 4.0",
          year: "2024",
          published: "",
          youtubeId: "eMbw9XUXxA0",
          type: "interview",
          sources: [],
        },
        {
          id: "linda-paavilainen-scientific-administration",
          title: "Linda Paavilainen - Scientific administration of biobanks",
          description: "This is a conversation with Linda Paavilainen where she shares her perspectives on training the next generation of scientists and the importance of researchers transitioning into scientific administration.\n\nLinda Paavilainen works with scientific administration at Uppsala Biobank and Biobank Sweden where she helps researchers get the most out of their data and projects.\n\nThe Nordic Conference on Future Health is a collaboration between the Nordic Society of Human Genetics and Precision Medicine (NSHG-PM) and the Nordic Biobank Network. The 2024 conference was organized by Biobank Norway.\n\nThis conference conversation series aims to present perspectives from our Nordic Future Health community. Our apologies for the noticeable background noise. The conversation was recorded on a busy conference floor.",
          guest: "Linda Paavilainen",
          guestRole: "Uppsala Biobank & Biobank Sweden",
          interviewer: "Signe Åsberg",
          interviewerRole: "HUNT Cloud, NTNU",
          event: "Nordic Conference on Future Health 2024",
          recorded: "2024-09-12, Clarion Hotel, Trondheim",
          license: "CC BY-NC-ND 4.0",
          year: "2024",
          published: "",
          youtubeId: "GLzEmaiv06E",
          type: "interview",
          sources: [],
        },
        {
          id: "eero-punkka-elevating-nordic-biobanks",
          title: "Eero Punkka - Elevating Nordic biobanks",
          description: "This is a conversation with Eero Punkka about Nordic biobanks and the significance of biobanking as a scientific resource.\n\nEero Punkka is the director of Helsinki Biobank. Helsinki Biobank holds an extensive collection of biological samples that it enriches with health information from biobank donors towards new discoveries. Eero Punkka shares his valuable perspectives on combining health data and biobanking to benefit both study participants and patients.\n\nThe Nordic Conference on Future Health is a collaboration between the Nordic Society of Human Genetics and Precision Medicine (NSHG-PM) and the Nordic Biobank Network. The 2024 conference was organized by Biobank Norway.\n\nThis conference conversation series aims to present perspectives from our Nordic Future Health community. Our apologies for the noticeable background noise. The conversation was recorded on a busy conference floor.",
          guest: "Eero Punkka",
          guestRole: "Helsinki Biobank",
          interviewer: "Signe åsberg",
          interviewerRole: "HUNT Cloud, NTNU",
          event: "Nordic Conference on Future Health 2024",
          recorded: "2024-09-12, Clarion Hotel, Trondheim",
          license: "CC BY-NC-ND 4.0",
          year: "2024",
          published: "",
          youtubeId: "Y8AoB4Bpj6U",
          type: "interview",
          sources: [],
        },
        {
          id: "marc-vaudel-digital-research-lab",
          title: "Marc Vaudel - Running a digital research lab with sensitive data",
          description: "This is a conversation with Marc Vaudel about running digital research environments for sensitive data.\n\nMarc Vaudel oversees digital labs from the University of Bergen and Norwegian Institute of Public Health that bring together scientists who use data from large cohorts and health registries in combination with large-scale biomedical data. Here he shares his perspectives on how building a culture that takes good care of the data from research participants is key to long-term scientific success.\n\nThe Nordic Conference on Future Health is a collaboration between the Nordic Society of Human Genetics and Precision Medicine (NSHG-PM) and the Nordic Biobank Network. The 2024 conference was organized by Biobank Norway.\n\nThis conference conversation series aims to present perspectives from our Nordic Future Health community. Our apologies for the noticeable background noise. The conversation was recorded on a busy conference floor.",
          guest: "Marc Vaudel",
          guestRole: "University of Bergen, Norwegian Institute of Public Health & Biobank Norway",
          interviewer: "Signe åsberg",
          interviewerRole: "HUNT Cloud, NTNU",
          event: "Nordic Conference on Future Health 2024",
          recorded: "2024-09-12, Clarion Hotel, Trondheim",
          license: "CC BY-NC-ND 4.0",
          year: "2024",
          published: "",
          youtubeId: "aPi4FYk_z2g",
          type: "interview",
          sources: [],
        },
        {
          id: "eivind-hovig-bioinformatics",
          title: "Eivind Hovig - Bioinformatics in the Nordic countries",
          description: "This is a conversation with Eivind Hovig on the fast moving field of bioinformatics in the Nordic countries.\n\nEivind Hovig has been a key figure in the establishment of bioinformatics in Norway. His long-running career with a main focus on cancer genomics includes handling and analysis of large amounts of sensitive data. Here, Eivind Hovig shares his valuable insights on both the historical context and future developments in the exciting field of bioinformatics.\n\nThe Nordic Conference on Future Health is a collaboration between the Nordic Society of Human Genetics and Precision Medicine (NSHG-PM) and the Nordic Biobank Network. The 2024 conference was organized by Biobank Norway.\n\nThis conference conversation series aims to present perspectives from our Nordic Future Health community. Our apologies for the noticeable background noise. The conversation was recorded on a busy conference floor.",
          guest: "Eivind Hovig",
          guestRole: "Oslo University Hospital & University of Oslo",
          interviewer: "Hakon Heimer",
          interviewerRole: "Copenhagen University Hospital, University of Oslo, NSHG-PM",
          event: "Nordic Conference on Future Health 2024",
          recorded: "2024-09-12, Clarion Hotel, Trondheim",
          license: "CC BY-NC-ND 4.0",
          year: "2024",
          published: "",
          youtubeId: "CK3LL4AIW50",
          type: "interview",
          sources: [],
        },
        {
          id: "patrick-sulem-genomics-scale",
          title: "Patrick Sulem - Genomics at scale",
          description: "This is a conversation with Patrick Sulem on doing genomics at scale.\n\nPatrick Sulem currently leads the clinical sequencing effort at deCODE genetics. Trained as a medical doctor specializing in epidemiology and public health, Patrick Sulem joined deCODE genetics in 2002. Since then, he has contributed key knowledge to our understanding of the genetic architecture of complex traits and associations between genetic variants and disease.\n\nThe Nordic Conference on Future Health is a collaboration between the Nordic Society of Human Genetics and Precision Medicine (NSHG-PM) and the Nordic Biobank Network. The 2024 conference was organized by Biobank Norway.\n\nThis conference conversation series aims to present perspectives from our Nordic Future Health community. Our apologies for the noticeable background noise. The conversation was recorded on a busy conference floor.",
          guest: "Patrick Sulem",
          guestRole: "deCODE genetics",
          interviewer: "Hakon Heimer",
          interviewerRole: "Copenhagen University Hospital, University of Oslo & NSHG-PM",
          event: "Nordic Conference on Future Health 2024",
          recorded: "2024-09-12, Clarion Hotel, Trondheim",
          license: "CC BY-NC-ND 4.0",
          year: "2024",
          published: "",
          youtubeId: "OU2gSjSoB-s",
          type: "interview",
          sources: [],
        },
        {
          id: "ulf-landegren-health-benefits",
          title: "Ulf Landegren: Health benefits from scientific inventions cross international borders",
          description: "Countries' motivation should be to help mankind and not their countrymen alone.\n\nThis is a snippet from a longer conversation with Ulf Landegren. It took place during the Nordic Conference on Future Health 2024 in Trondheim.",
          guest: "Ulf Landegren",
          guestRole: "Uppsala University and SciLifeLab",
          interviewer: "Signe åsberg",
          interviewerRole: "HUNT Cloud, NTNU",
          event: "Nordic Conference on Future Health 2024",
          recorded: "2024-09-09, Trondheim",
          license: "CC BY-NC-ND 4.0",
          year: "2024",
          published: "Mar 26, 2025",
          youtubeId: "9RpwL9DSD5w",
          type: "short",
          sources: [],
        },
      ],
    }
  },
  computed: {
    filteredVideos(): any[] {
      if (this.activeFilter === "All") return this.videos
      return this.videos.filter((v) => v.type === this.activeFilter.toLowerCase())
    },
    videoTypes(): string[] {
      const types = new Set(this.videos.map((v) => v.type))
      return ["All", ...Array.from(types).map((t) => t.charAt(0).toUpperCase() + t.slice(1))]
    },
    filteredCount(): number {
      return this.filteredVideos.length
    },
  },
  methods: {
    setFilter(filter: string) {
      this.activeFilter = filter
    },
  },
}
</script>

<template>
  <div class="hc-home-page">
    <div class="gallery-section-white">
      <div class="hc-block-container" style="max-width: 1400px;">
        <div class="gallery-breadcrumb">
          <a href="/gallery/">Gallery</a>
          <span class="gallery-breadcrumb-sep">/</span>
          <span>Videos</span>
        </div>

        <div class="hc-subsection-title">
          Videos
        </div>
        <div class="hc-subsection-subtitle">
          Exploring perspectives on data
        </div>
        <div class="hc-subsection-text" style="max-width: 800px;">
          There are so many great ideas out there. Here, we explore perspectives in the intersections of knowledge, collaboration and creativity - all to advance knowledge from sensitive data. We are proud to present such interesting guests.
        </div>

        <div class="gallery-creator-box" style="max-width: 800px; margin: 24px 0 32px;">
          <h3 class="gallery-intro-heading">About the creators</h3>
          <p>
            These videos are the result of a joint effort involving our full <a href="/en/about/about-us">HUNT Cloud team</a>.
          </p>
        </div>

        <!-- Filter chips -->
        <div class="video-filter-bar">
          <v-chip
            v-for="type in videoTypes"
            :key="type"
            :variant="activeFilter === type ? 'flat' : 'outlined'"
            :color="activeFilter === type ? '#00509e' : ''"
            size="small"
            class="video-filter-chip"
            @click="setFilter(type)"
          >
            {{ type }}
          </v-chip>
          <span class="video-filter-count">{{ filteredCount }} of {{ videos.length }}</span>
        </div>

        <!-- Interview videos -->
        <v-row>
          <v-col
            v-for="video in filteredVideos.filter((v) => v.type === 'interview')"
            :key="video.id"
            cols="12"
            md="10"
            lg="8"
            class="mx-auto"
          >
            <div :id="video.id" class="video-anchor" />
            <v-card class="video-card" variant="flat">
              <!-- YouTube embed -->
              <div v-if="video.youtubeId" class="video-player-wrapper">
                <iframe
                  :src="`https://www.youtube-nocookie.com/embed/${video.youtubeId}`"
                  :title="video.title"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen
                  class="video-player"
                ></iframe>
              </div>

              <!-- Local video fallback -->
              <div v-else class="video-player-wrapper">
                <video controls class="video-player">
                  <source
                    v-for="source in video.sources.filter((s) => s.format === 'webm')"
                    :key="source.url"
                    :src="source.url"
                    type="video/webm"
                  />
                  <source
                    v-for="source in video.sources.filter((s) => s.format === 'mp4')"
                    :key="source.url"
                    :src="source.url"
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>
              </div>

              <v-card-text class="video-card-content">
                <h3 class="video-card-title">
                  <a :href="`#${video.id}`" class="video-title-link">{{ video.title }}</a>
                </h3>
                <div
                  v-if="video.type"
                  :class="['video-type-tag', { 'video-type-tag-active': activeFilter.toLowerCase() === video.type }]"
                  @click="setFilter(video.type.charAt(0).toUpperCase() + video.type.slice(1))"
                >
                  {{ video.type }}
                </div>
                <div class="video-card-description">
                  <p v-for="(para, idx) in video.description.split('\n\n')" :key="idx">{{ para }}</p>
                </div>

                <!-- Interview metadata -->
                <div v-if="video.guest || video.interviewer" class="video-meta-box">
                  <div v-if="video.guest" class="video-meta-row">
                    <span class="video-meta-label">Guest</span>
                    <span class="video-meta-value">{{ video.guest }}<span v-if="video.guestRole" class="video-meta-role">, {{ video.guestRole }}</span></span>
                  </div>
                  <div v-if="video.interviewer" class="video-meta-row">
                    <span class="video-meta-label">Host</span>
                    <a v-if="video.interviewerLink" :href="video.interviewerLink" class="video-meta-link">{{ video.interviewer }}<span v-if="video.interviewerRole" class="video-meta-role">, {{ video.interviewerRole }}</span></a>
                    <span v-else class="video-meta-value">{{ video.interviewer }}<span v-if="video.interviewerRole" class="video-meta-role">, {{ video.interviewerRole }}</span></span>
                  </div>
                  <div v-if="video.event" class="video-meta-row">
                    <span class="video-meta-label">Event</span>
                    <span class="video-meta-value">{{ video.event }}</span>
                  </div>
                  <div v-if="video.recorded" class="video-meta-row">
                    <span class="video-meta-label">Recorded</span>
                    <span class="video-meta-value">{{ video.recorded }}</span>
                  </div>
                </div>

                <div class="video-card-footer">
                  <div class="video-footer-left">
                    <span v-if="video.license" class="video-footer-item">{{ video.license }}</span>
                    <span v-if="video.year" class="video-footer-item">{{ video.year }}</span>
                  </div>
                  <div v-if="video.published" class="video-footer-right">
                    <span class="video-footer-item">Published {{ video.published }}</span>
                  </div>
                </div>

                <div v-if="video.sources && video.sources.length" class="video-card-downloads">
                  <span class="video-card-download-label">Download</span>
                  <div class="video-card-download-links">
                    <a
                      v-for="source in video.sources"
                      :key="source.url"
                      :href="source.url"
                      target="_blank"
                      class="video-card-download-link"
                    >
                      {{ source.format.toUpperCase() }} ({{ source.size }})
                    </a>
                  </div>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- Short videos (2-column grid) -->
        <v-row v-if="filteredVideos.some((v) => v.type === 'short')">
          <v-col
            v-for="video in filteredVideos.filter((v) => v.type === 'short')"
            :key="video.id"
            cols="12"
            sm="6"
            md="5"
            lg="4"
            class="mx-auto"
          >
            <div :id="video.id" class="video-anchor" />
            <v-card class="video-card video-card-short" variant="flat">
              <!-- YouTube Short embed -->
              <div v-if="video.youtubeId" class="video-player-wrapper-short">
                <iframe
                  :src="`https://www.youtube-nocookie.com/embed/${video.youtubeId}`"
                  :title="video.title"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen
                  class="video-player"
                ></iframe>
              </div>

              <v-card-text class="video-card-content">
                <h3 class="video-card-title video-card-title-short">
                  <a :href="`#${video.id}`" class="video-title-link">{{ video.title }}</a>
                </h3>
                <div
                  v-if="video.type"
                  :class="['video-type-tag', { 'video-type-tag-active': activeFilter.toLowerCase() === video.type }]"
                  @click="setFilter(video.type.charAt(0).toUpperCase() + video.type.slice(1))"
                >
                  {{ video.type }}
                </div>
                <div class="video-card-description">
                  <p v-for="(para, idx) in video.description.split('\n\n')" :key="idx">{{ para }}</p>
                </div>

                <div v-if="video.guest || video.interviewer" class="video-meta-box">
                  <div v-if="video.guest" class="video-meta-row">
                    <span class="video-meta-label">Guest</span>
                    <span class="video-meta-value">{{ video.guest }}<span v-if="video.guestRole" class="video-meta-role">, {{ video.guestRole }}</span></span>
                  </div>
                  <div v-if="video.interviewer" class="video-meta-row">
                    <span class="video-meta-label">Host</span>
                    <span class="video-meta-value">{{ video.interviewer }}<span v-if="video.interviewerRole" class="video-meta-role">, {{ video.interviewerRole }}</span></span>
                  </div>
                </div>

                <div class="video-card-footer">
                  <div class="video-footer-left">
                    <span v-if="video.license" class="video-footer-item">{{ video.license }}</span>
                    <span v-if="video.year" class="video-footer-item">{{ video.year }}</span>
                  </div>
                  <div v-if="video.published" class="video-footer-right">
                    <span class="video-footer-item">Published {{ video.published }}</span>
                  </div>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </div>
    </div>
  </div>
</template>

<style scoped>
.video-card {
  border-radius: 14px !important;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  overflow: hidden;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.video-card:hover {
  border-color: var(--ntnu-blue-border);
  box-shadow: 0 8px 30px rgba(0, 80, 158, 0.08) !important;
}

.video-card-short {
  max-width: 400px;
  margin: 0 auto;
}

.video-player-wrapper {
  background: #111;
  position: relative;
  padding-top: 56.25%;
  overflow: hidden;
}

.video-player-wrapper-short {
  background: #111;
  position: relative;
  padding-top: 177.78%;
  overflow: hidden;
}

.video-player {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}

.video-card-content {
  padding: 32px;
}

.video-card-title {
  color: var(--vp-c-text-1);
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 8px;
  line-height: 1.3;
  text-align: left;
}

.video-card-title-short {
  font-size: 1.1rem;
}

.video-type-tag {
  display: inline-block;
  font-size: 0.7rem;
  color: var(--vp-c-text-3);
  background: rgba(120, 120, 128, 0.08);
  padding: 2px 8px;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.35px;
  font-weight: 500;
  margin-bottom: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.video-type-tag:hover {
  background: rgba(0, 80, 158, 0.1);
  color: var(--ntnu-blue);
}

.video-type-tag-active {
  background: var(--ntnu-blue) !important;
  color: #fff !important;
}

.video-card-description {
  color: var(--vp-c-text-2);
  font-size: 1rem;
  line-height: 1.65;
  font-weight: 300;
  margin-bottom: 16px;
  text-align: left;
}

.video-card-details {
  color: var(--vp-c-text-3);
  font-size: 0.9rem;
  line-height: 1.6;
  font-weight: 300;
  margin-bottom: 20px;
  padding: 16px 20px;
  background: #f9f9f9;
  border-radius: 8px;
  border-left: 3px solid #ddd;
}

.video-meta-box {
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 16px;
  margin-bottom: 16px;
}

.video-meta-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 8px;
}

.video-meta-label {
  font-size: 0.75rem;
  color: var(--vp-c-text-3);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 600;
  min-width: 80px;
  flex-shrink: 0;
}

.video-meta-value {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  font-weight: 400;
}

.video-meta-role {
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
}

.video-meta-link {
  font-size: 0.9rem;
  color: var(--ntnu-blue);
  font-weight: 500;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.video-meta-link:hover {
  opacity: 0.8;
  text-decoration: underline;
}

.video-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 12px;
  margin-bottom: 16px;
}

.video-footer-left,
.video-footer-right {
  display: flex;
  gap: 12px;
}

.video-footer-item {
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
  font-weight: 400;
}

.video-card-downloads {
  padding-top: 12px;
}

.video-card-download-label {
  font-size: 0.75rem;
  color: var(--vp-c-text-3);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 600;
  display: block;
  margin-bottom: 8px;
}

.video-card-download-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.video-card-download-link {
  font-size: 0.82rem;
  color: var(--ntnu-blue);
  text-decoration: none;
  padding: 4px 10px;
  border-radius: 5px;
  background: var(--ntnu-blue-soft);
  font-weight: 500;
  transition: all 0.2s ease;
}

.video-card-download-link:hover {
  background: rgba(0, 80, 158, 0.15);
  text-decoration: underline;
}

/* Filter chips */
.video-filter-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  flex-wrap: wrap;
}

.video-filter-chip {
  font-size: 0.82rem;
  font-weight: 500;
}

.video-filter-count {
  margin-left: auto;
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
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

.video-anchor {
  display: block;
  position: relative;
  top: -80px;
  visibility: hidden;
}

.video-title-link {
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}

.video-title-link:hover {
  color: var(--ntnu-blue);
}

/* Creator box styles (same as illustrations) */
.gallery-creator-box {
  background: #f1eef0ff;
  border-radius: 15px;
  padding: 16px 24px 6px;
  margin-top: 24px;
  margin-bottom: 0;
}

.gallery-intro-heading {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin-top: 0;
  margin-bottom: 12px;
}

.gallery-creator-box p {
  color: var(--vp-c-text-2);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.gallery-creator-box a {
  color: var(--ntnu-blue);
  text-decoration: none;
  font-weight: 500;
}
</style>

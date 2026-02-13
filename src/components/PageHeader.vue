<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  }
})
</script>

<template>
  <div class="page-header">
    <h1>{{ props.title }}</h1>
    <p v-if="props.subtitle" class="subtitle">{{ props.subtitle }}</p>
  </div>
</template>

<style lang="scss" scoped>
.page-header {
  text-align: center;
  margin-bottom: $spacing-lg;

  h1 {
    font-size: $font-size-xxl;
    color: $text-primary;
    margin-bottom: $spacing-xs;
  }

  .subtitle {
    font-size: $font-size-base;
    color: $text-muted;
    margin: 0;
  }
}

@media (max-width: $breakpoint-md) {
  .page-header {
    margin-bottom: $spacing-md;

    h1 {
      font-size: $font-size-xl;
    }

    .subtitle {
      font-size: $font-size-sm;
    }
  }
}
</style>

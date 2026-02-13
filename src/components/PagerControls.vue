<script setup>
const props = defineProps({
  page: {
    type: Number,
    required: true
  },
  pageCount: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['prev', 'next'])
</script>

<template>
  <div class="pager">
    <button type="button" @click="emit('prev')" :disabled="props.page === 1">←</button>
    <span>{{ props.page }} / {{ props.pageCount }}</span>
    <button type="button" @click="emit('next')" :disabled="props.page === props.pageCount">
      →
    </button>
  </div>
</template>

<style lang="scss" scoped>
.pager {
  margin-top: $spacing-md;
  display: flex;
  gap: $spacing-sm;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;

  span {
    color: $text-secondary;
    font-size: $font-size-sm;
  }

  button {
    padding: $spacing-sm $spacing-md;
  }
}

@media (max-width: $breakpoint-sm) {
  .pager {
    gap: $spacing-xs;

    span {
      width: 100%;
    }

    button {
      padding: $spacing-xs $spacing-sm;
      font-size: $font-size-sm;
    }
  }
}
</style>

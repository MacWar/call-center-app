<script setup>
import { mdiChevronLeft, mdiChevronRight } from '@mdi/js'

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
    <button type="button" @click="emit('prev')" :disabled="props.page === 1" title="Previous page">
      <svg width="20" height="20" viewBox="0 0 24 24">
        <path :d="mdiChevronLeft" fill="currentColor" />
      </svg>
    </button>
    <span>{{ props.page }} / {{ props.pageCount }}</span>
    <button
      type="button"
      @click="emit('next')"
      :disabled="props.page === props.pageCount"
      title="Next page"
    >
      <svg width="20" height="20" viewBox="0 0 24 24">
        <path :d="mdiChevronRight" fill="currentColor" />
      </svg>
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
    min-width: 80px;
    text-align: center;
  }

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    background-color: $bg-secondary;
    border: 2px solid $border-light;
    border-radius: $radius-sm;
    color: $text-primary;
    cursor: pointer;
    transition: all 0.2s ease;

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &:hover:not(:disabled) {
      border-color: $color-khaki;
      color: $color-khaki;
      background-color: $bg-primary;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .pager {
    gap: $spacing-xs;

    span {
      width: 100%;
    }

    button {
      width: 36px;
      height: 36px;
    }
  }
}
</style>

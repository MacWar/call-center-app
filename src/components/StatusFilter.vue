<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: 'all'
  }
})

const emit = defineEmits(['update:modelValue'])

const statuses = [
  { value: 'all', label: 'All Statuses' },
  { value: 'new', label: 'New' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'closed', label: 'Closed' }
]

const handleChange = e => {
  emit('update:modelValue', e.target.value)
}
</script>

<template>
  <div class="status-filter">
    <label for="status">Filter by status:</label>
    <select id="status" :value="props.modelValue" @change="handleChange">
      <option v-for="status in statuses" :key="status.value" :value="status.value">
        {{ status.label }}
      </option>
    </select>
  </div>
</template>

<style lang="scss" scoped>
.status-filter {
  display: flex;
  align-items: center;
  gap: $spacing-sm;

  label {
    color: $text-secondary;
    font-size: $font-size-sm;
  }

  select {
    padding: $spacing-xs $spacing-sm;
    border: 1px solid $border-light;
    border-radius: $radius-sm;
    background-color: $bg-secondary;
    color: $text-primary;
    font-size: $font-size-sm;
    cursor: pointer;

    &:hover {
      border-color: $accent-color;
    }

    &:focus {
      outline: none;
      border-color: $accent-color;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .status-filter {
    flex-direction: column;
    align-items: flex-start;
    gap: $spacing-xs;
  }
}
</style>

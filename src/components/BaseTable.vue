<script setup>
import { computed } from 'vue'

const props = defineProps({
  columns: {
    type: Array,
    required: true
  },
  rows: {
    type: Array,
    required: true
  }
})

const normalizedColumns = computed(() =>
  props.columns.map(col => {
    if (typeof col === 'string') {
      return { key: col, label: col }
    }
    return { key: col.key, label: col.label ?? col.key }
  })
)
</script>

<template>
  <table class="basic-table">
    <thead>
      <tr>
        <th v-for="col in normalizedColumns" :key="col.key">{{ col.label }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, idx) in props.rows" :key="idx">
        <td v-for="col in normalizedColumns" :key="col.key">
          {{ row[col.key] }}
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style lang="scss" scoped>
.basic-table {
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  background-color: $bg-primary;
  color: $text-primary;

  th,
  td {
    border: 1px solid $border-light;
    padding: $spacing-sm $spacing-md;
  }

  th {
    background: $bg-secondary;
    color: $text-secondary;
    text-align: left;
    font-weight: 600;
  }

  tbody tr:nth-child(even) {
    background-color: $bg-secondary;
  }
}

@media (max-width: $breakpoint-md) {
  .basic-table {
    min-width: 560px;

    th,
    td {
      padding: $spacing-xs $spacing-sm;
      font-size: $font-size-sm;
    }
  }
}
</style>

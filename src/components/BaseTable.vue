<script setup>
import { computed } from 'vue'
import { mdiAlert, mdiClockOutline, mdiCheckCircleOutline } from '@mdi/js'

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

const emit = defineEmits(['row-click'])

const normalizedColumns = computed(() =>
  props.columns.map(col => {
    if (typeof col === 'string') {
      return { key: col, label: col }
    }
    return { key: col.key, label: col.label ?? col.key }
  })
)

const handleRowClick = row => {
  emit('row-click', row)
}

const getStatusColor = status => {
  const colors = {
    new: 'var(--color-status-new)',
    in_progress: 'var(--color-status-in-progress)',
    closed: 'var(--color-status-closed)'
  }
  return colors[status] || '#666'
}

const getStatusIcon = status => {
  const icons = {
    new: mdiAlert,
    in_progress: mdiClockOutline,
    closed: mdiCheckCircleOutline
  }
  return icons[status] || mdiAlert
}

const renderCell = (row, col) => {
  if (col.key === 'status') {
    return {
      text: row[col.key].replace('_', ' '),
      color: getStatusColor(row[col.key]),
      icon: getStatusIcon(row[col.key])
    }
  }
  return { text: row[col.key], color: null, icon: null }
}
</script>

<template>
  <div class="table-wrapper">
    <!-- Desktop Table View -->
    <table class="basic-table desktop-view">
      <thead>
        <tr>
          <th v-for="col in normalizedColumns" :key="col.key">{{ col.label }}</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, idx) in props.rows"
          :key="idx"
          class="clickable-row"
          @click="handleRowClick(row)"
        >
          <td v-for="col in normalizedColumns" :key="col.key">
            <template v-if="col.key === 'status'">
              <div class="status-cell">
                <svg
                  class="status-icon"
                  :style="{ color: renderCell(row, col).color }"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                >
                  <path :d="renderCell(row, col).icon" fill="currentColor" />
                </svg>
                <span class="status-text" :style="{ color: renderCell(row, col).color }">
                  {{ renderCell(row, col).text }}
                </span>
              </div>
            </template>
            <template v-else>
              {{ row[col.key] }}
            </template>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Mobile Card View -->
    <div class="cards-view mobile-view">
      <div v-for="(row, idx) in props.rows" :key="idx" class="card" @click="handleRowClick(row)">
        <div v-for="col in normalizedColumns" :key="col.key" class="card-field">
          <span class="card-label">{{ col.label }}:</span>
          <template v-if="col.key === 'status'">
            <div class="status-cell">
              <svg
                class="status-icon"
                :style="{ color: renderCell(row, col).color }"
                width="18"
                height="18"
                viewBox="0 0 24 24"
              >
                <path :d="renderCell(row, col).icon" fill="currentColor" />
              </svg>
              <span class="status-text" :style="{ color: renderCell(row, col).color }">
                {{ renderCell(row, col).text }}
              </span>
            </div>
          </template>
          <span v-else class="card-value">{{ row[col.key] }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../assets/styles/variables.scss' as *;

.table-wrapper {
  width: 100%;
}

.desktop-view {
  display: table;
  width: 100%;
}

.mobile-view {
  display: none;
}

.basic-table {
  width: 100%;
  border-collapse: collapse;
  background-color: $bg-primary;
  color: $text-primary;

  th,
  td {
    border: 1px solid $border-light;
    padding: $spacing-sm $spacing-md;
    font-size: $font-size-sm;
    width: 20%;
    box-sizing: border-box;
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

  tbody tr.clickable-row {
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover {
      background-color: $color-khaki;
      opacity: 0.8;
    }
  }
}

.status-cell {
  display: flex;
  align-items: center;
  gap: $spacing-xs;
  font-weight: 600;
  text-transform: capitalize;
}

.status-icon {
  flex-shrink: 0;
}

.status-text {
  flex: 1;
}

.cards-view {
  display: none;
}

.card {
  background-color: $bg-secondary;
  border: 1px solid $border-light;
  border-radius: $radius-md;
  padding: $spacing-md;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: $color-khaki;
    opacity: 0.9;
    transform: translateY(-2px);
    box-shadow: $shadow-md;
  }
}

.card-field {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-xs 0;
  gap: $spacing-sm;

  &:not(:last-child) {
    border-bottom: 1px solid $border-light;
    padding-bottom: $spacing-xs;
  }
}

.card-label {
  font-weight: 600;
  color: $text-secondary;
  font-size: $font-size-sm;
  flex-shrink: 0;
}

.card-value {
  color: $text-primary;
  font-size: $font-size-sm;
  text-align: right;
}

@media (max-width: $breakpoint-md) {
  .desktop-view {
    display: none;
  }

  .mobile-view {
    display: flex;
    flex-direction: column;
    gap: $spacing-md;
  }
}
</style>

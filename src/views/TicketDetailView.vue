<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '../components/PageHeader.vue'
import { useTicketsStore } from '../stores/tickets'
import {
  mdiArrowLeft,
  mdiAlertCircleOutline,
  mdiClockOutline,
  mdiCheckCircleOutline,
  mdiPencilOutline,
  mdiCheck,
  mdiClose,
  mdiTicketOutline,
  mdiAccountCircleOutline,
  mdiClockTimeTwoOutline,
  mdiFlag
} from '@mdi/js'

const route = useRoute()
const router = useRouter()
const ticketsStore = useTicketsStore()

const ticket = ref(null)
const loading = ref(false)
const isEditingStatus = ref(false)
const tempStatus = ref(null)
const savingStatus = ref(false)

onMounted(async () => {
  loading.value = true
  const ticketId = parseInt(route.params.id, 10)
  ticket.value = await ticketsStore.getTicketById(ticketId)
  loading.value = false
})

const goBack = () => {
  router.push({ name: 'home' })
}

const getPriorityColor = priority => {
  const colors = {
    low: 'var(--color-priority-low)',
    medium: 'var(--color-priority-medium)',
    high: 'var(--color-priority-high)'
  }
  return colors[priority] || '#666'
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
    new: mdiAlertCircleOutline,
    in_progress: mdiClockOutline,
    closed: mdiCheckCircleOutline
  }
  return icons[status] || mdiAlertCircleOutline
}

const statuses = ['new', 'in_progress', 'closed']

const startEditingStatus = () => {
  tempStatus.value = ticket.value.status
  isEditingStatus.value = true
}

const cancelEditingStatus = () => {
  isEditingStatus.value = false
  tempStatus.value = null
}

const saveStatusChange = () => {
  // here should be an API call to update the ticket status, but since we are using mock data in the store,
  // this change will not persist as we are directly modifying the local state.
  // In a real app, you would call an API endpoint here and then refresh the ticket data.
  savingStatus.value = true
  setTimeout(() => {
    ticketsStore.updateTicket(ticket.value.id, { status: tempStatus.value })
    ticket.value.status = tempStatus.value
    isEditingStatus.value = false
    tempStatus.value = null
    savingStatus.value = false
  }, 500)
}
</script>

<template>
  <div class="ticket-detail">
    <button class="back-btn" @click="goBack">
      <svg class="icon" width="20" height="20" viewBox="0 0 24 24">
        <path :d="mdiArrowLeft" fill="currentColor" />
      </svg>
      Back to tickets
    </button>

    <div v-if="loading" class="loading">Loading ticket details...</div>

    <div v-else-if="ticket" class="detail-content">
      <PageHeader :title="`Ticket #${ticket.id}`" :subtitle="ticket.subject" />

      <div class="detail-card">
        <div class="detail-section">
          <div class="section-header">
            <svg class="section-icon" width="24" height="24" viewBox="0 0 24 24">
              <path :d="mdiAccountCircleOutline" fill="currentColor" />
            </svg>
            <h3>Customer Information</h3>
          </div>
          <div class="detail-row">
            <span class="label">Name:</span>
            <span class="value">{{ ticket.customerName }}</span>
          </div>
        </div>

        <div class="detail-section">
          <div class="section-header">
            <svg class="section-icon" width="24" height="24" viewBox="0 0 24 24">
              <path :d="mdiTicketOutline" fill="currentColor" />
            </svg>
            <h3>Ticket Details</h3>
          </div>
          <div class="detail-row">
            <span class="label">Subject:</span>
            <span class="value">{{ ticket.subject }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Description:</span>
            <span class="value description">{{ ticket.description }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Created:</span>
            <div class="value">
              <svg class="inline-icon" width="18" height="18" viewBox="0 0 24 24">
                <path :d="mdiClockTimeTwoOutline" fill="currentColor" />
              </svg>
              {{ new Date(ticket.createdAt).toLocaleString() }}
            </div>
          </div>
        </div>

        <div class="detail-section">
          <div class="section-header">
            <svg class="section-icon" width="24" height="24" viewBox="0 0 24 24">
              <path :d="mdiFlag" fill="currentColor" />
            </svg>
            <h3>Status Information</h3>
          </div>
          <div class="detail-row">
            <span class="label">Status:</span>
            <div v-if="!isEditingStatus" class="status-display">
              <div class="status-badge" :style="{ backgroundColor: getStatusColor(ticket.status) }">
                <svg class="mini-icon" width="18" height="18" viewBox="0 0 24 24">
                  <path :d="getStatusIcon(ticket.status)" fill="currentColor" />
                </svg>
                {{ ticket.status.replace('_', ' ') }}
              </div>
              <button class="edit-btn" @click="startEditingStatus" title="Edit status">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path :d="mdiPencilOutline" fill="currentColor" />
                </svg>
              </button>
            </div>
            <div v-else class="status-edit">
              <select v-model="tempStatus" class="status-select">
                <option v-for="status in statuses" :key="status" :value="status">
                  {{ status.replace('_', ' ') }}
                </option>
              </select>
              <button :disabled="savingStatus" class="save-btn" @click="saveStatusChange">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path :d="mdiCheck" fill="currentColor" />
                </svg>
                {{ savingStatus ? 'Saving...' : 'Save' }}
              </button>
              <button :disabled="savingStatus" class="cancel-btn" @click="cancelEditingStatus">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path :d="mdiClose" fill="currentColor" />
                </svg>
                Cancel
              </button>
            </div>
          </div>
          <div class="detail-row">
            <span class="label">Priority:</span>
            <span
              class="priority-badge"
              :style="{ backgroundColor: getPriorityColor(ticket.priority) }"
            >
              {{ ticket.priority }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="not-found">Ticket not found</div>
  </div>
</template>

<style lang="scss" scoped>
.ticket-detail {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: $spacing-md;
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.back-btn {
  align-self: flex-start;
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-xs $spacing-md;
  background-color: transparent;
  border: 2px solid $color-khaki;
  color: $color-khaki;
  border-radius: $radius-sm;
  cursor: pointer;
  font-size: $font-size-base;
  transition: all 0.2s ease;
  font-weight: 600;

  &:hover {
    background-color: $color-khaki;
    color: $bg-primary;
  }
}

.icon {
  flex-shrink: 0;
}

.loading {
  text-align: center;
  padding: $spacing-xl;
  color: $text-secondary;
  font-size: $font-size-lg;
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.detail-card {
  background-color: $bg-secondary;
  border: 1px solid $border-light;
  border-radius: $radius-md;
  padding: $spacing-lg;
  box-shadow: $shadow-sm;
}

.detail-section {
  margin-bottom: $spacing-lg;

  &:last-child {
    margin-bottom: 0;
  }

  .section-header {
    display: flex;
    align-items: center;
    gap: $spacing-md;
    margin-bottom: $spacing-md;

    h3 {
      color: $color-khaki;
      font-size: $font-size-lg;
      border-bottom: 2px solid $border-light;
      padding-bottom: $spacing-sm;
      margin: 0;
      flex: 1;
    }
  }

  .section-icon {
    color: $color-khaki;
    flex-shrink: 0;
  }
}

.inline-icon {
  display: inline;
  margin-right: $spacing-xs;
  vertical-align: middle;
}

.status-display {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-xs $spacing-md;
  border-radius: $radius-sm;
  color: white;
  font-weight: 600;
  text-transform: capitalize;
  font-size: $font-size-base;
}

.mini-icon {
  flex-shrink: 0;
}

.priority-badge {
  display: inline-block;
  padding: $spacing-xs $spacing-md;
  border-radius: $radius-sm;
  color: white;
  font-weight: 600;
  text-transform: capitalize;
  font-size: $font-size-base;
}

.detail-row {
  display: flex;
  gap: $spacing-md;
  margin-bottom: $spacing-md;
  align-items: flex-start;

  .label {
    font-weight: 600;
    color: $text-secondary;
    min-width: 120px;
  }

  .value {
    color: $text-primary;
    flex: 1;

    &.description {
      white-space: pre-wrap;
      overflow-wrap: break-word;
    }
  }
}

.badge {
  display: inline-block;
  padding: $spacing-xs $spacing-md;
  border-radius: $radius-sm;
  color: white;
  font-weight: 600;
  text-transform: capitalize;
  font-size: $font-size-sm;
}

.status-select {
  padding: $spacing-xs $spacing-md;
  border: 1px solid $border-light;
  border-radius: $radius-sm;
  background-color: $bg-primary;
  color: $text-primary;
  font-size: $font-size-base;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: $color-khaki;
  }

  &:focus {
    outline: none;
    border-color: $color-khaki;
    box-shadow: 0 0 0 2px rgba($color-khaki, 0.2);
  }
}

.edit-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  opacity: 0.6;
  transition: opacity 0.2s ease;
  color: $text-secondary;

  &:hover {
    opacity: 1;
  }
}

.status-edit {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.save-btn {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-xs $spacing-md;
  background-color: #388e3c;
  color: white;
  border: none;
  border-radius: $radius-sm;
  cursor: pointer;
  font-size: $font-size-base;
  font-weight: 600;
  transition: all 0.2s ease;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    background-color: #2e7d32;
  }
}

.cancel-btn {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-xs $spacing-md;
  background-color: transparent;
  color: $text-secondary;
  border: 1px solid $border-light;
  border-radius: $radius-sm;
  cursor: pointer;
  font-size: $font-size-base;
  transition: all 0.2s ease;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    border-color: $text-secondary;
    color: white;
  }
}

.not-found {
  text-align: center;
  padding: $spacing-xl;
  color: $text-secondary;
  font-size: $font-size-lg;
}

@media (max-width: $breakpoint-md) {
  .ticket-detail {
    padding: $spacing-sm;
    gap: $spacing-sm;
  }

  .detail-card {
    padding: $spacing-md;
  }

  .detail-row {
    flex-direction: column;
    gap: $spacing-sm;

    .label {
      min-width: auto;
    }
  }

  .status-edit {
    flex-wrap: wrap;
  }
}
</style>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import PagerControls from '../components/PagerControls.vue'
import SimpleTable from '../components/BaseTable.vue'
import PageHeader from '../components/PageHeader.vue'
import StatusFilter from '../components/StatusFilter.vue'
import { useTicketsStore } from '../stores/tickets'

const ticketsStore = useTicketsStore()
const router = useRouter()
const loading = ref(false)

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'customerName', label: 'Customer Name' },
  { key: 'subject', label: 'Subject' },
  { key: 'status', label: 'Status' },
  { key: 'priority', label: 'Priority' }
]

onMounted(async () => {
  loading.value = true
  await ticketsStore.getTicketsList()
  loading.value = false
})

const handleRowClick = row => {
  router.push({ name: 'ticketDetail', params: { id: row.id } })
}
</script>

<template>
  <div class="home">
    <PageHeader title="Call Center Dashboard" subtitle="Manage customer inquiries" />
    <StatusFilter
      v-model="ticketsStore.statusFilter"
      @update:modelValue="ticketsStore.setStatusFilter"
    />

    <div v-if="loading" class="loading">Loading tickets...</div>

    <div v-else class="table-wrap">
      <SimpleTable
        :columns="columns"
        :rows="ticketsStore.pagedTickets"
        @row-click="handleRowClick"
      />
    </div>

    <PagerControls
      v-if="!loading"
      :page="ticketsStore.page"
      :page-count="ticketsStore.pageCount"
      @prev="ticketsStore.prevPage"
      @next="ticketsStore.nextPage"
    />
  </div>
</template>

<style lang="scss" scoped>
.home {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: $spacing-md;
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
  align-items: center;
}

.table-wrap {
  width: 100%;
  overflow-x: auto;
  border-radius: $radius-md;
  box-shadow: $shadow-sm;
}

.loading {
  text-align: center;
  padding: $spacing-xl;
  color: $text-secondary;
  font-size: $font-size-lg;
}

@media (max-width: $breakpoint-md) {
  .home {
    padding: $spacing-sm;
    gap: $spacing-sm;
  }
}
</style>

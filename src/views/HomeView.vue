<script setup>
import PagerControls from '../components/PagerControls.vue'
import SimpleTable from '../components/BaseTable.vue'
import PageHeader from '../components/PageHeader.vue'
import { useTicketsStore } from '../stores/tickets'

const ticketsStore = useTicketsStore()

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'customerName', label: 'Customer Name' },
  { key: 'subject', label: 'Subject' },
  { key: 'status', label: 'Status' },
  { key: 'priority', label: 'Priority' }
]
</script>

<template>
  <div class="home">
    <PageHeader title="Call Center Dashboard" subtitle="Manage customer inquiries" />
    <div class="table-wrap">
      <SimpleTable :columns="columns" :rows="ticketsStore.pagedTickets" />
    </div>
    <PagerControls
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

@media (max-width: $breakpoint-md) {
  .home {
    padding: $spacing-sm;
    gap: $spacing-sm;
  }
}
</style>

<script setup>
import { computed, ref } from 'vue'
import PagerControls from '../components/PagerControls.vue'
import SimpleTable from '../components/BaseTable.vue'
import PageHeader from '../components/PageHeader.vue'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'customerName', label: 'Customer Name' },
  { key: 'subject', label: 'Subject' },
  { key: 'status', label: 'Status' },
  { key: 'priority', label: 'Priority' }
]

// TODO: move to store
const rows = [
  { id: 1, customerName: 'Jan Kowalski', subject: 'Login issue', status: 'new', priority: 'high' },
  {
    id: 2,
    customerName: 'Halina Kowalczyk',
    subject: 'Lost password',
    status: 'in_progress',
    priority: 'medium'
  },
  {
    id: 3,
    customerName: 'Janusz Walczuk',
    subject: 'Admin rights request',
    status: 'closed',
    priority: 'low'
  },
  {
    id: 4,
    customerName: 'Katarzyna Opałka',
    subject: 'Laptop overheating',
    status: 'new',
    priority: 'low'
  },
  {
    id: 5,
    customerName: 'Robert Lewandowski',
    subject: 'Vulnerabilities in software',
    status: 'in_progress',
    priority: 'high'
  },
  {
    id: 6,
    customerName: 'Agnieszka Stanek',
    subject: 'Phone amortization',
    status: 'closed',
    priority: 'medium'
  },
  {
    id: 7,
    customerName: 'Patryk Kaczmarczyk',
    subject: 'Technical problem with software',
    status: 'new',
    priority: 'medium'
  },
  {
    id: 8,
    customerName: 'Ewelina Czyżewska',
    subject: 'Holiday request',
    status: 'in_progress',
    priority: 'high'
  },
  {
    id: 9,
    customerName: 'Marcin Karmański',
    subject: 'Vat invoice request',
    status: 'closed',
    priority: 'low'
  },
  {
    id: 10,
    customerName: 'Jurek Twardowski',
    subject: 'Reassignment to another team',
    status: 'new',
    priority: 'medium'
  }
]

const page = ref(1)
const pageSize = 10
const pageCount = computed(() => Math.ceil(rows.length / pageSize))
const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize
  return rows.slice(start, start + pageSize)
})

const prevPage = () => {
  if (page.value > 1) page.value -= 1
}
const nextPage = () => {
  if (page.value < pageCount.value) page.value += 1
}
</script>

<template>
  <div class="home">
    <PageHeader title="Call Center Dashboard" subtitle="Manage customer inquiries" />
    <div class="table-wrap">
      <SimpleTable :columns="columns" :rows="pagedRows" />
    </div>
    <PagerControls :page="page" :page-count="pageCount" @prev="prevPage" @next="nextPage" />
  </div>
</template>

<style lang="scss" scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
  padding: $spacing-md;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-md;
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

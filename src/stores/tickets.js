import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useTicketsStore = defineStore('tickets', () => {
  const tickets = ref([])

  const page = ref(1)
  const pageSize = ref(8)
  const statusFilter = ref('all')

  const filteredTickets = computed(() => {
    if (statusFilter.value === 'all') {
      return tickets.value
    }
    return getTicketsByStatus(statusFilter.value)
  })

  const pageCount = computed(() => {
    return Math.ceil(filteredTickets.value.length / pageSize.value)
  })

  const pagedTickets = computed(() => {
    const start = (page.value - 1) * pageSize.value
    const end = start + pageSize.value
    return filteredTickets.value.slice(start, end)
  })

  function nextPage() {
    if (page.value < pageCount.value) {
      page.value++
    }
  }

  function prevPage() {
    if (page.value > 1) {
      page.value--
    }
  }

  const setStatusFilter = status => {
    statusFilter.value = status
    page.value = 1
  }

  const updateTicket = (id, updates) => {
    const idx = tickets.value.findIndex(t => t.id === id)
    if (idx !== -1) {
      tickets.value[idx] = { ...tickets.value[idx], ...updates }
    }
  }

  const getTicketsList = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        const mockData = [
          {
            id: 1,
            customerName: 'Jan Kowalski',
            subject: 'Login issue',
            description: 'I cannot log in to my account since yesterday.',
            status: 'new',
            priority: 'high',
            createdAt: '2026-06-01T10:00:00Z'
          },
          {
            id: 2,
            customerName: 'Halina Kowalczyk',
            subject: 'Lost password',
            description: 'I forgot my password and cannot access my account.',
            status: 'in_progress',
            priority: 'medium',
            createdAt: '2026-06-02T14:30:00Z'
          },
          {
            id: 3,
            customerName: 'Janusz Walczuk',
            subject: 'Admin rights request',
            description: 'I need admin rights to perform certain tasks.',
            status: 'closed',
            priority: 'low',
            createdAt: '2026-06-03T09:15:00Z'
          },
          {
            id: 4,
            customerName: 'Katarzyna Opałka',
            subject: 'Laptop overheating',
            description: 'My laptop gets very hot after a few hours of use.',
            status: 'new',
            priority: 'low',
            createdAt: '2026-06-04T11:00:00Z'
          },
          {
            id: 5,
            customerName: 'Robert Lewandowski',
            subject: 'Vulnerabilities in software',
            description:
              'There are several vulnerabilities in the software that need to be addressed.',
            status: 'in_progress',
            priority: 'high',
            createdAt: '2026-06-05T12:00:00Z'
          },
          {
            id: 6,
            customerName: 'Agnieszka Stanek',
            subject: 'Phone amortization',
            description: 'The phone amortization process is not working correctly.',
            status: 'closed',
            priority: 'medium',
            createdAt: '2026-06-06T13:00:00Z'
          },
          {
            id: 7,
            customerName: 'Patryk Kaczmarczyk',
            subject: 'Technical problem with software',
            description:
              'There is a technical problem with the software that needs to be resolved.',
            status: 'new',
            priority: 'medium',
            createdAt: '2026-06-07T14:00:00Z'
          },
          {
            id: 8,
            customerName: 'Ewelina Czyżewska',
            subject: 'Holiday request',
            description: 'I would like to request holiday leave for next month.',
            status: 'in_progress',
            priority: 'high',
            createdAt: '2026-06-08T10:00:00Z'
          },
          {
            id: 9,
            customerName: 'Marcin Karmański',
            subject: 'Vat invoice request',
            description: 'I need a VAT invoice for my recent purchase.',
            status: 'closed',
            priority: 'low',
            createdAt: '2026-06-09T10:00:00Z'
          },
          {
            id: 10,
            customerName: 'Jurek Twardowski',
            subject: 'Reassignment to another team',
            description: 'I need to be reassigned to another team due to project requirements.',
            status: 'new',
            priority: 'medium',
            createdAt: '2026-06-10T10:00:00Z'
          }
        ]

        tickets.value = mockData
        resolve(mockData)
      }, 1000)
    })
  }

  const getTicketById = id => {
    return new Promise(resolve => {
      setTimeout(() => {
        const ticket = tickets.value.find(t => t.id === id)
        resolve(ticket)
      }, 1000)
    })
  }

  const getTicketsByStatus = status => {
    return tickets.value.filter(t => t.status === status)
  }

  return {
    tickets,
    page,
    pageSize,
    statusFilter,
    pageCount,
    pagedTickets,
    nextPage,
    prevPage,
    setStatusFilter,
    updateTicket,
    getTicketsList,
    getTicketById,
    getTicketsByStatus
  }
})

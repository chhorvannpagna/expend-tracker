<script setup>
import { computed, ref } from 'vue'
import { Plus, Search, Trash2, ArrowDownLeft, ArrowUpRight } from 'lucide-vue-next'
import { state, addTransaction, deleteTransaction, money } from '../store'

const search = ref('')
const filter = ref('all')
const showForm = ref(false)
const form = ref({ title: '', category: 'Food', date: new Date().toISOString().slice(0,10), amount: '', type: 'expense', note: '' })
const filtered = computed(() => state.transactions.filter(t => (filter.value === 'all' || t.type === filter.value) && (t.title + t.category).toLowerCase().includes(search.value.toLowerCase())))
function submit() {
  if (!form.value.title.trim() || !form.value.amount || Number(form.value.amount) <= 0) return
  addTransaction(form.value)
  form.value = { title: '', category: 'Food', date: new Date().toISOString().slice(0,10), amount: '', type: 'expense', note: '' }
  showForm.value = false
}
</script>

<template>
  <section class="page-intro"><div><h2>All your money activity</h2><p>Add, search, and manage your income and expenses.</p></div><button class="add-button" @click="showForm = !showForm"><Plus :size="17"/> New transaction</button></section>
  <section v-if="showForm" class="panel form-panel"><div class="panel-heading"><div><h3>Add a transaction</h3><p>Fill in the details below</p></div><button class="close-button" @click="showForm = false">✕</button></div>
    <form class="transaction-form" @submit.prevent="submit">
      <label class="full-field">Description<input v-model="form.title" required placeholder="e.g. Lunch with friends"/></label>
      <label>Amount (USD)<input v-model="form.amount" type="number" min="0.01" step="0.01" required placeholder="0.00"/></label>
      <label>Category<select v-model="form.category"><option>Food</option><option>Transport</option><option>Bills</option><option>Shopping</option><option>Salary</option><option>Other</option></select></label>
      <label>Date<input v-model="form.date" type="date" required/></label>
      <label>Type<select v-model="form.type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <label class="full-field">Note (optional)<input v-model="form.note" placeholder="Add a short note"/></label>
      <div class="full-field form-actions"><button class="add-button" type="submit">Save transaction</button></div>
    </form>
  </section>
  <section class="panel transactions-panel"><div class="toolbar"><div class="search-box"><Search :size="17"/><input v-model="search" placeholder="Search transactions..."/></div><div class="filter-tabs"><button v-for="f in ['all','expense','income']" :key="f" :class="{active: filter === f}" @click="filter = f">{{ f === 'all' ? 'All' : f === 'expense' ? 'Expenses' : 'Income' }}</button></div></div>
    <div class="table-wrap"><table><thead><tr><th>DESCRIPTION</th><th>CATEGORY</th><th>DATE</th><th>TYPE</th><th>AMOUNT</th><th></th></tr></thead><tbody><tr v-for="t in filtered" :key="t.id"><td><div class="transaction-name"><span class="transaction-icon" :class="t.type"><component :is="t.type === 'income' ? ArrowDownLeft : ArrowUpRight" :size="16"/></span><div><strong>{{ t.title }}</strong><small v-if="t.note">{{ t.note }}</small></div></div></td><td><span class="category-chip">{{ t.category }}</span></td><td class="date-cell">{{ t.date }}</td><td><span class="type-label" :class="t.type">{{ t.type }}</span></td><td :class="t.type === 'income' ? 'income-text' : 'expense-text'">{{ t.type === 'income' ? '+' : '−' }}{{ money(t.amount) }}</td><td><button class="icon-button" title="Delete transaction" @click="deleteTransaction(t.id)"><Trash2 :size="16"/></button></td></tr><tr v-if="!filtered.length"><td colspan="6" class="empty-state">No matching transactions found.</td></tr></tbody></table></div>
  </section>
  <p class="helper-note">Your transactions are saved in this browser using local storage.</p>
</template>
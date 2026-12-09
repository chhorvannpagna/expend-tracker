import { reactive, computed } from 'vue'

const seed = [
  { id: 1, title: 'Grocery shopping', category: 'Food', date: '2026-12-08', amount: 32.50, type: 'expense', note: 'Weekly groceries' },
  { id: 2, title: 'Monthly salary', category: 'Salary', date: '2026-12-07', amount: 850, type: 'income', note: 'December salary' },
  { id: 3, title: 'Taxi ride', category: 'Transport', date: '2026-12-06', amount: 8, type: 'expense', note: '' },
  { id: 4, title: 'Coffee', category: 'Food', date: '2026-12-05', amount: 4.5, type: 'expense', note: '' },
  { id: 5, title: 'Internet bill', category: 'Bills', date: '2026-12-04', amount: 15, type: 'expense', note: 'Home internet' },
  { id: 6, title: 'Freelance design', category: 'Other', date: '2026-12-03', amount: 120, type: 'income', note: '' }
]

function load() {
  try { return JSON.parse(localStorage.getItem('pennywise-transactions')) || seed }
  catch { return seed }
}

export const state = reactive({ transactions: load() })
export const totals = computed(() => {
  const income = state.transactions.filter(t => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0)
  const expenses = state.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
  return { income, expenses, balance: income - expenses }
})
export function save() {
  localStorage.setItem('pennywise-transactions', JSON.stringify(state.transactions))
}
export function addTransaction(transaction) {
  state.transactions.unshift({ ...transaction, id: Date.now(), amount: Number(transaction.amount) })
  save()
}
export function deleteTransaction(id) {
  state.transactions = state.transactions.filter(t => t.id !== id)
  save()
}
export const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

<script setup>
import { computed } from 'vue'
import { state, totals, money } from '../store'
const expenses = computed(() => state.transactions.filter(t => t.type === 'expense'))
const grouped = computed(() => {
  const map = {}
  expenses.value.forEach(t => map[t.category] = (map[t.category] || 0) + Number(t.amount))
  return Object.entries(map).sort((a,b) => b[1]-a[1])
})
const max = computed(() => Math.max(...grouped.value.map(x => x[1]), 1))
const share = amount => totals.value.expenses ? Math.round(amount / totals.value.expenses * 100) : 0
</script>

<template>
  <section class="page-intro"><div><h2>Your financial snapshot</h2><p>See how your income and spending compare.</p></div><span class="subtle-tag">All transactions</span></section>
  <section class="stats-grid report-stats"><article class="stat-card"><div class="stat-top"><span>Income</span><span class="stat-icon green">↙</span></div><div class="stat-value">{{ money(totals.income) }}</div><div class="stat-foot muted">Total money received</div></article><article class="stat-card"><div class="stat-top"><span>Expenses</span><span class="stat-icon coral">↗</span></div><div class="stat-value">{{ money(totals.expenses) }}</div><div class="stat-foot muted">Total money spent</div></article><article class="stat-card"><div class="stat-top"><span>Net savings</span><span class="stat-icon"><span>✦</span></span></div><div class="stat-value" :class="totals.balance >= 0 ? 'income-text' : 'expense-text'">{{ money(totals.balance) }}</div><div class="stat-foot muted">Income minus expenses</div></article></section>
  <section class="content-grid report-grid"><article class="panel"><div class="panel-heading"><div><h3>Expenses by category</h3><p>Where your money is going</p></div></div><div v-if="grouped.length" class="report-bars"><div v-for="[name, amount] in grouped" :key="name" class="report-bar-row"><div class="report-bar-label"><strong>{{ name }}</strong><span>{{ money(amount) }} · {{ share(amount) }}%</span></div><div class="report-track"><div :style="{width: amount / max * 100 + '%'}"></div></div></div></div><div v-else class="empty-state">Add expenses to generate your report.</div></article>
    <article class="panel summary-panel"><div class="panel-heading"><div><h3>Money summary</h3><p>Your overall totals</p></div></div><div class="summary-line"><span>Total income</span><strong class="income-text">{{ money(totals.income) }}</strong></div><div class="summary-line"><span>Total expenses</span><strong class="expense-text">{{ money(totals.expenses) }}</strong></div><div class="summary-line total-line"><span>Remaining balance</span><strong>{{ money(totals.balance) }}</strong></div><div class="summary-message">💡 <span>{{ totals.balance >= 0 ? 'Nice work! Your income is higher than your expenses.' : 'Your expenses are higher than your income. Review your spending categories.' }}</span></div></article>
  </section>
</template>
<script setup>
import { computed } from 'vue'
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, ShoppingBag, Car, House, Coffee, MoreHorizontal } from 'lucide-vue-next'
import { state, totals, money } from '../store'

const recent = computed(() => state.transactions.slice(0, 5))
const expenses = computed(() => state.transactions.filter(t => t.type === 'expense'))
const categories = computed(() => {
  const sums = {}
  expenses.value.forEach(t => sums[t.category] = (sums[t.category] || 0) + Number(t.amount))
  return Object.entries(sums).sort((a,b) => b[1]-a[1]).slice(0,4)
})
const maxCategory = computed(() => Math.max(...categories.value.map(x => x[1]), 1))
const icons = { Food: ShoppingBag, Transport: Car, Bills: House, Other: MoreHorizontal }
const percent = computed(() => totals.value.income ? Math.min(100, totals.value.expenses / totals.value.income * 100) : 0)
</script>

<template>
  <section class="welcome-row"><div><h2>Good morning, Rachana <span>✦</span></h2><p>Here's what's happening with your money.</p></div><div class="month-select">◷ &nbsp; This month⌄</div></section>
  <section class="stats-grid">
    <article class="stat-card balance-card"><div class="stat-top"><span>Total balance</span><span class="stat-icon"><Wallet :size="18"/></span></div><div class="stat-value">{{ money(totals.balance) }}</div><div class="stat-foot"><span class="positive"><TrendingUp :size="14"/> Your current balance</span></div><div class="balance-decoration"></div></article>
    <article class="stat-card"><div class="stat-top"><span>Total income</span><span class="stat-icon green"><ArrowDownRight :size="19"/></span></div><div class="stat-value">{{ money(totals.income) }}</div><div class="stat-foot muted">Money coming in</div></article>
    <article class="stat-card"><div class="stat-top"><span>Total expenses</span><span class="stat-icon coral"><ArrowUpRight :size="19"/></span></div><div class="stat-value">{{ money(totals.expenses) }}</div><div class="stat-foot muted">Money going out</div></article>
  </section>
  <section class="content-grid">
    <article class="panel spending-panel">
      <div class="panel-heading"><div><h3>Spending overview</h3><p>Your expense breakdown by category</p></div><span class="subtle-tag">This month</span></div>
      <div class="spend-total">{{ money(totals.expenses) }} <small>total spent</small></div>
      <div class="progress-track"><div class="progress-fill" :style="{width: percent + '%'}"></div></div>
      <div class="progress-caption"><span>{{ Math.round(percent) }}% of income spent</span><span>{{ money(Math.max(0, totals.income - totals.expenses)) }} left</span></div>
      <div class="category-list">
        <div v-for="[name, amount] in categories" :key="name" class="category-row"><span class="category-dot" :class="name.toLowerCase()"></span><span class="category-name">{{ name }}</span><div class="mini-track"><div :style="{width: amount / maxCategory * 100 + '%'}"></div></div><strong>{{ money(amount) }}</strong></div>
        <p v-if="!categories.length" class="empty-state">No expenses yet. Add a transaction to see your spending.</p>
      </div>
    </article>
    <article class="panel insight-panel"><div class="panel-heading"><div><h3>Smart insight</h3><p>A little reminder for you</p></div><span class="sparkle">✦</span></div><div class="insight-illustration">↗</div><h2>You're building good habits!</h2><p>Keep tracking your expenses regularly. Understanding where your money goes is the first step to reaching your savings goals.</p><RouterLink to="/reports" class="text-link">View your reports <span>→</span></RouterLink></article>
  </section>
  <section class="panel recent-panel"><div class="panel-heading"><div><h3>Recent transactions</h3><p>Your latest money activity</p></div><RouterLink to="/transactions" class="text-link">View all <span>→</span></RouterLink></div>
    <div class="table-wrap"><table><thead><tr><th>NAME</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th></tr></thead><tbody><tr v-for="t in recent" :key="t.id"><td><div class="transaction-name"><span class="transaction-icon">{{ t.type === 'income' ? '↙' : '↗' }}</span><strong>{{ t.title }}</strong></div></td><td><span class="category-chip">{{ t.category }}</span></td><td class="date-cell">{{ t.date }}</td><td :class="t.type === 'income' ? 'income-text' : 'expense-text'">{{ t.type === 'income' ? '+' : '−' }}{{ money(t.amount) }}</td></tr><tr v-if="!recent.length"><td colspan="4" class="empty-state">No transactions yet.</td></tr></tbody></table></div>
  </section>
</template>
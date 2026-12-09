<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { LayoutDashboard, ArrowLeftRight, ChartNoAxesCombined, Wallet, Plus } from 'lucide-vue-next'

const route = useRoute()
const pageTitle = computed(() => ({
  '/': 'Overview',
  '/transactions': 'Transactions',
  '/reports': 'Reports & insights'
}[route.path] || 'Expense Tracker'))
</script>
<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand"><span class="brand-mark"><Wallet :size="21" /></span><span>Pennywise</span></div>
      <p class="nav-label">MENU</p>
      <nav>
        <RouterLink to="/" class="nav-link"><LayoutDashboard :size="18" /> Dashboard</RouterLink>
        <RouterLink to="/transactions" class="nav-link"><ArrowLeftRight :size="18" /> Transactions</RouterLink>
        <RouterLink to="/reports" class="nav-link"><ChartNoAxesCombined :size="18" /> Reports</RouterLink>
      </nav>
      <div class="sidebar-tip">
        <div class="tip-icon">✦</div>
        <strong>Small steps add up.</strong>
        <p>Track your spending today and build better habits tomorrow.</p>
      </div>
      <div class="profile"><div class="avatar">K</div><div><strong>Keo Rachana</strong><small>Personal account</small></div><span class="dots">•••</span></div>
    </aside>
    <main class="main-area">
      <header class="topbar">
        <div><div class="eyebrow">PERSONAL FINANCE</div><h1>{{ pageTitle }}</h1></div>
        <div class="top-actions"><span class="date-pill">{{ new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) }}</span><RouterLink to="/transactions" class="add-button"><Plus :size="17" /> Add transaction</RouterLink></div>
      </header>
      <RouterView />
      <footer>© 2026 Pennywise <span>Made for smarter money habits</span></footer>
    </main>
  </div>
</template>
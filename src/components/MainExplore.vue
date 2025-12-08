<template>
  <div class="main-explore">
    <div class="main-explore__title">
      Explore
    </div>
    <site-navigation />
  </div>
</template>
<script setup>
import SiteNavigation from '@/components/SiteNavigation.vue'
</script>
<style scoped lang="scss">
.main-explore {
  color: var(--color-text-secondary);

  &__title {
    font-size: 16px;
    line-height: 25.2px;
    margin-bottom: var(--layout-3);
    padding-bottom: var(--layout-3);
    position: relative;
    text-transform: uppercase;

    &::after {
      content: '';
      display: block;
      position: absolute;
      bottom: 0;
      left: 0;
      width: 45px;
      height: 1px;
      background-color: var(--color-text-secondary);
      margin-top: var(--layout-2);
    }
  }

  &:deep(.site-navigation__list) {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    row-gap: var(--layout-4);
  }

  &:deep(.site-navigation__icon) {
    color: #000;
  }
}
</style>

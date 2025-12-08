<template>
  <div class="main-footer">
    <div class="main-footer__wrapper">
      <div class="main-footer__copyright">
        <main-copyright />
      </div>
      <div class="main-footer__explore">
        <main-explore />
      </div>
      <div class="main-footer__help">
        <main-help />
      </div>
      <div class="main-footer__social">
        <main-social />
      </div>
    </div>
  </div>
</template>
<script setup>
import MainCopyright from '@/components/MainCopyright.vue';
import MainExplore from '@/components/MainExplore.vue';
import MainHelp from '@/components/MainHelp.vue';
import MainSocial from '@/components/MainSocial.vue';
</script>
<style scoped lang="scss">
.main-footer {
  background-color: var(--color-bg-footer);
  margin-top: var(--layout-13);
  padding: var(--layout-13) var(--layout-8);
  max-width: 1424px;
  box-sizing: border-box;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;

  &__wrapper {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;

    @media (max-width: 1024px) {

      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: var(--layout-6);
      grid-template-areas:
        'copyright social'
        'help explore';
    }
  }

  &:deep(.site-navigation__link) {
    color: var(--color-text-secondary);
  }

  &__copyright {
    grid-area: copyright;
  }

  &__social {
    grid-area: social;
  }

  &__help {
    grid-area: help;
  }

  &__explore {
    grid-area: explore;
  }
}
</style>

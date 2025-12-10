<template>
  <div class="main-help">
    <div class="main-help__title">
      Help
    </div>
    <ul class="main-help__list">
      <li class="main-help__item" v-for="item in help" :key="item.name">
        <a class="main-help__link" :href="item.href">
          <span>
            {{ item.name}}
          </span>
        </a>
      </li>
    </ul>
  </div>
</template>
<script setup>
const help = [
  {
    name: 'FAQs + Shipping',
    href: '#',
  },
  {
    name: 'Contact',
    href: '#',
  },
  {
    name: 'Terms',
    href: '#',
  },
  {
    name: 'Trade',
    href: '#',
  },
];
</script>
<style scoped lang="scss">
.main-help {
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

  &__list {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    row-gap: var(--layout-4);
  }

  &__link {
    color: inherit;
    text-transform: uppercase;
    display: inline-flex;
    align-items: flex-start;
    gap: var(--layout-1);
    letter-spacing: 1.58px;
    transition: transform ease 0.3s;
    transform-origin: left center;

    &:hover {
      will-change: transform;
      transform: scale(1.05);
    }

    span {
      white-space: nowrap;
    }
}
}
</style>

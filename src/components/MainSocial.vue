<template>
  <div class="main-social">
    <ul class="main-social__list">
      <li class="main-social__item" v-for="item in social" :key="item.name">
        <a class="main-social__link" :href="item.href">
          <component :is="item.icon" />
        </a>
      </li>
    </ul>
  </div>
</template>
<script setup>
import FbIcon from '@/components/icons/FbIcon.vue';
import InstaIcon from '@/components/icons/InstaIcon.vue';
import PintIcon from '@/components/icons/PintIcon.vue';

const social = [
  {
    name: 'Facebook',
    href: '#',
    icon: FbIcon,
  },
  {
    name: 'Instagram',
    href: '#',
    icon: InstaIcon,
  },
  {
    name: 'Pinterest',
    href: '#',
    icon: PintIcon,
  },
]
</script>
<style scoped lang="scss">
.main-social {
  color: #000;

  &__list {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: var(--layout-4);
  }

  &__link {
    color: inherit;
    transition: transform ease 0.3s;

    &:hover {

      & svg {
        will-change: transform;
        transform: scale(1.1);
      }
    }

    & svg {
      width: 23px;
      height: 23px;
      transition: transform ease 0.3s;
    }
  }
}
</style>

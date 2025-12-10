<template>
  <div class="main-copyright">
    <div class="main-copyright__title">
      &copy; 2021 Kinn Home.
    </div>
    <p class="main-copyright__text">
      Need to get in touch? Just email us at
      <a class="main-copyright__link" href="mailto:hello@kinnhome.co">hello@kinnhome.co</a>
    </p>
  </div>
</template>
<script setup></script>
<style scoped lang="scss">
.main-copyright {
  font-size: 16px;
  line-height: 25.2px;
  color: var(--color-text-secondary);

  &__title {
    margin-bottom: var(--layout-3);
    padding-bottom: var(--layout-3);
    position: relative;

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

  &__text {
    box-sizing: border-box;
    max-width: 307px;
    padding-right: var(--layout-12);
  }

  &__link {
    color: var(--color-text-secondary);
    text-decoration: none;
    display: inline-block;
    transition: transform ease 0.3s;
    transform-origin: center center;

    &:hover {
      will-change: transform;
      transform: scale(1.05);
    }
  }
}
</style>

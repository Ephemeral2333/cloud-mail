<template>
  <el-scrollbar class="scroll">
    <div>
      <div class="title">
        <img class="logo" :src="logoUrl" alt="" />
        <div>{{settingStore.settings.title}}</div>
      </div>
      <LiquidGlass v-if="hasPerm('email:send')" as="button" type="button" class="compose-bar"
                   preset="tinted" :options="composeGlass" @click="openCompose">
        <Icon icon="hugeicons:quill-write-01" width="22" height="22" />
        <span>{{ $t('compose') }}</span>
      </LiquidGlass>
      <el-menu :collapse="false" text-color="var(--aside-text)" active-text-color="var(--aside-text)" style="margin-top: 6px">
        <el-menu-item @click="router.push({name: 'email'})" index="email"
                      :class="route.meta.name === 'email' ? 'choose-item' : ''">
          <Icon icon="hugeicons:mailbox-01" width="20" height="20" />
          <span class="menu-name" style="margin-left: 16px">{{$t('inbox')}}</span>
        </el-menu-item>
        <el-menu-item @click="router.push({name: 'send'})" index="send" v-perm="'email:send'"
                      :class="route.meta.name === 'send' ? 'choose-item' : ''">
          <Icon icon="cil:send" width="20" height="20" />
          <span class="menu-name" style="margin-left: 16px">{{$t('sent')}}</span>
        </el-menu-item>
        <el-menu-item @click="router.push({name: 'draft'})" index="draft" v-perm="'email:send'"
                      :class="route.meta.name === 'draft' ? 'choose-item' : ''">
          <Icon icon="ep:document" width="19" height="19" />
          <span class="menu-name" style="margin-left: 17px">{{$t('drafts')}}</span>
        </el-menu-item>
        <el-menu-item @click="router.push({name: 'star'})" index="star"
                      :class="route.meta.name === 'star' ? 'choose-item' : ''">
          <Icon icon="solar:star-line-duotone" width="20" height="20" />
          <span class="menu-name" style="margin-left: 16px">{{$t('starred')}}</span>
        </el-menu-item>
        <el-menu-item @click="router.push({name: 'setting'})" index="setting"
                      :class="route.meta.name === 'setting' ? 'choose-item' : ''">
          <Icon icon="fluent:settings-48-regular" width="20" height="20" />
          <span class="menu-name" style="margin-left: 16px">{{$t('settings')}}</span>
        </el-menu-item>
        <div class="manage-title" v-perm="['all-email:query','user:query','role:query','setting:query','analysis:query','reg-key:query']">
          <div>{{$t('manage')}}</div>
        </div>
        <el-menu-item @click="router.push({name: 'analysis'})" index="analysis" v-perm="'analysis:query'"
                      :class="route.meta.name === 'analysis' ? 'choose-item' : ''">
          <Icon icon="fluent:data-pie-20-regular" width="24" height="24" />
          <span class="menu-name" style="margin-left: 13px">{{$t('analytics')}}</span>
        </el-menu-item>
        <el-menu-item @click="router.push({name: 'user'})" index="setting" v-perm="'user:query'"
                      :class="route.meta.name === 'user' ? 'choose-item' : ''">
          <Icon icon="si:user-alt-2-line" width="20" height="20" />
          <span class="menu-name" style="margin-left: 16px">{{$t('allUsers')}}</span>
        </el-menu-item>
        <el-menu-item @click="router.push({name: 'all-email'})" index="all-email" v-perm="'all-email:query'"
                      :class="route.meta.name === 'all-email' ? 'choose-item' : ''">
          <Icon icon="fluent:mail-list-28-regular" width="22" height="22" />
          <span class="menu-name" style="margin-left: 15px">{{$t('allMail')}}</span>
        </el-menu-item>
        <el-menu-item @click="router.push({name: 'role'})" index="setting" v-perm="'role:query'"
                      :class="route.meta.name === 'role' ? 'choose-item' : ''">
          <Icon icon="fluent:lock-closed-16-regular" width="22" height="22" />
          <span class="menu-name" style="margin-left: 15px">{{$t('permissions')}}</span>
        </el-menu-item>
        <el-menu-item @click="router.push({name: 'reg-key'})" index="reg-key" v-perm="'reg-key:query'"
                      :class="route.meta.name === 'reg-key' ? 'choose-item' : ''">
          <Icon icon="fluent:fingerprint-20-filled" width="22" height="22" />
          <span class="menu-name" style="margin-left: 15px">{{$t('inviteCode')}}</span>
        </el-menu-item>
        <el-menu-item @click="router.push({name: 'sys-setting'})" index="sys-setting" v-perm="'setting:query'"
                      :class="route.meta.name === 'sys-setting' ? 'choose-item' : ''">
          <Icon icon="eos-icons:system-ok-outlined" width="18" height="18" style="margin-left: 2px" />
          <span class="menu-name" style="margin-left: 17px">{{$t('SystemSettings')}}</span>
        </el-menu-item>
      </el-menu>
    </div>
  </el-scrollbar>
</template>

<script setup>
import {hasPerm} from "@/perm/perm.js"
import router from "@/router/index.js";
import { glassBackend } from "@/utils/glass.js"
import logoUrl from "@/mail-mark.svg"
import { LiquidGlass } from "@surdeddd/liquidglass/vue"
import { useRoute } from "vue-router";
import {Icon} from "@iconify/vue";
import {useSettingStore} from "@/store/setting.js";
import {useUiStore} from "@/store/ui.js";

const settingStore = useSettingStore();
const uiStore = useUiStore();
const route = useRoute();
const composeGlass = {
  backend: glassBackend, tint: '#0765ed', tintOpacity: 0.94, radius: 24,
  saturation: 1.2, specular: 0.52, shadow: 0.15, physics: { press: true, hover: false }
}

function openCompose() {
  uiStore.writerRef.open()
}

</script>

<style scoped>
.title {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 44px;
  margin: 16px 20px 20px;
  color: var(--el-text-color-primary);
  font: 700 21px/1.2 var(--display-font);
  letter-spacing: -.04em;
}
.title > div {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.logo {
  width: 38px;
  filter: drop-shadow(0 3px 5px #055db72b);
}
.compose-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: calc(100% - 32px);
  height: 48px;
  margin: 0 16px 22px;
  border: 1px solid #ffffff73;
  border-radius: 24px;
  background: #0765ed;
  color: white;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
}
.compose-bar:hover { filter: brightness(1.07); }
.manage-title {
  margin: 22px 22px 8px;
  color: var(--aside-text);
  font-size: 12px;
}
.el-menu {
  border: none;
  background: transparent;
}
.el-menu .el-menu-item {
  margin: 4px 12px;
  height: 44px;
  border-radius: 15px;
  font-size: 15px;
  padding: 0 16px !important;
}
.el-menu .el-menu-item:hover { background: var(--aside-hover); }
.el-menu .choose-item {
  color: var(--nav-active);
  font-weight: 600;
  background: var(--aside-menu-active-background);
  box-shadow: var(--glass-edge), 0 3px 12px #124a8810;
}
.menu-name { user-select: none; }
</style>

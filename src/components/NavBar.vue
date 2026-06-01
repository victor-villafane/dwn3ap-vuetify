<script setup>
import { RouterLink } from 'vue-router'
import { shallowRef } from 'vue'

const mostrar = shallowRef(true)
</script>
<template>
  <nav>
    <ul>
      <li><RouterLink to="/">Home</RouterLink></li>
      <li><RouterLink to="/contact">Contacto</RouterLink></li>
    </ul>
  </nav>
  <v-app>
    <v-app-bar>
      <template v-slot:prepend>
        <v-app-bar-nav-icon @click.stop="mostrar != mostrar"></v-app-bar-nav-icon>
      </template>
      <v-app-bar-title>Api</v-app-bar-title>
      <template class="d-sm-none d-md-flex">
        <v-btn to="/">Home</v-btn>
        <v-btn to="contact">Contacto</v-btn>
      </template>
    </v-app-bar>
    <v-navigation-drawer v-model="mostrar">
      <v-list-item to="/" link title="home"></v-list-item>
      <v-list-item to="/contact" link title="Contacto"></v-list-item>
    </v-navigation-drawer>
  </v-app>
</template>

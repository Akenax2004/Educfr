<template>
<div class="min-h-screen flex text-black">
    <Sidebar />
    <div class="bg-gray-50 flex-1 flex flex-col">
        <Navbar />
        <div class="p-6">
            <h1>Page Profil</h1>
            <h3>Gérez votre profil</h3>

        </div>
    </div>
</div>
</template>

<script setup>
import Navbar from '@/components/admin/Navbar.vue';
import Sidebar from '@/components/admin/Sidebar.vue';


</script>
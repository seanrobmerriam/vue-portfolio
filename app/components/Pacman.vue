<script>

</script>

<template>

<div class="pacman-container">
  <div class="pacman">
  </div>
</div>

</template>


<style>

.pacman {
     width: 0px;
     height: 0px;
     border-right: 60px solid transparent;
     border-top: 60px solid yellow;
     border-left: 60px solid yellow;
     border-bottom: 60px solid yellow;
     border-top-left-radius: 60px;
     border-top-right-radius: 60px;
     border-bottom-left-radius: 60px;
     border-bottom-right-radius: 60px;
   }

   .pacman-container {
     display: flex;
     flex-direction: row;
     justify-content: center;
     align-items: center;
     position: relative;
     width: 100%;
     height: 100%;
   }

   </style>

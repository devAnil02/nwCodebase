<!-- Spinner.svelte -->
<script>
    export let size = 50; // default size in pixels
    export let color = "#0864e4"; // default blue-500 color
    export let speed = 1; // animation speed multiplier
  </script>
  
  <div class="spinner-container">
    <svg
      class="spinner"
      width={size}
      height={size}
      viewBox="0 0 50 50"
      style="--speed: {speed}"
    >
      <circle
        class="path"
        cx="25"
        cy="25"
        r="20"
        fill="none"
        stroke={color}
        stroke-width="5"
      ></circle>
    </svg>
  </div>
  
  <style>
    .spinner-container {
      display: inline-block;
    }
  
    .spinner {
      animation: rotate calc(2s / var(--speed, 1)) linear infinite;
    }
  
    .path {
      stroke-linecap: round;
      animation: dash calc(1.5s / var(--speed, 1)) ease-in-out infinite;
    }
  
    @keyframes rotate {
      100% {
        transform: rotate(360deg);
      }
    }
  
    @keyframes dash {
      0% {
        stroke-dasharray: 1, 150;
        stroke-dashoffset: 0;
      }
      50% {
        stroke-dasharray: 90, 150;
        stroke-dashoffset: -35;
      }
      100% {
        stroke-dasharray: 90, 150;
        stroke-dashoffset: -124;
      }
    }
  </style>
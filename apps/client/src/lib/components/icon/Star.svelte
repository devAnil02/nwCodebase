<script>
    export let fill = 0; // Must be a number (0.6, not "0.6")
    export let size = "1.2em";
    export let filledColor = "#00b67a";
    export let emptyColor = "#ddd";
  </script>
  
  <svg width={size} height={size} viewBox="0 0 24 24">
    <!-- Empty star -->
    <path
      d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
      fill={emptyColor}
    />
    <!-- Filled part (dynamic clip) -->
    <path
      d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
      fill={filledColor}
      style={`clip-path: inset(0 ${100 - (fill * 100)}% 0 0);`}
    />
  </svg>
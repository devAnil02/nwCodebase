<script>
    export let size = 24; // Default size
    export let fill = "#929292"; // Default fill color
    export let className = ""; // Additional classes (renamed from 'class')
    export let onClick; 
  </script>
  
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    role="button"
    xmlns="http://www.w3.org/2000/svg"
    class={className}
    onclick={onClick}
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M19.5694 8.51192C19.839 8.82641 19.8026 9.29989 19.4881 9.56946L12.4881 15.5695C12.2072 15.8102 11.7928 15.8102 11.5119 15.5695L4.51189 9.56946C4.1974 9.29989 4.16098 8.82641 4.43054 8.51192C4.70011 8.19743 5.17359 8.161 5.48808 8.43057L12 14.0122L18.5119 8.43057C18.8264 8.161 19.2999 8.19743 19.5694 8.51192Z"
      {fill}
    />
  </svg>
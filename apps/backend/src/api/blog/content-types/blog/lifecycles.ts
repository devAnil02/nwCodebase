export default {
  beforeCreate(event: any) {
    console.log("\n Running beforeCreate hook!");
    // Your logic here
    const { params } = event;
    // Modify params if needed
  }
}

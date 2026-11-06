// Every responsive photo is imported with the same widths.
declare module "*?enhanced&w=2000;1200;800;400" {
  import type { Picture } from "vite-imagetools";
  const picture: Picture;
  export default picture;
}

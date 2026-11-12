// Every responsive photo is imported with the same widths.
declare module "*?enhanced&w=2000;1600;1200;900;600;400" {
  import type { Picture } from "vite-imagetools";
  const picture: Picture;
  export default picture;
}

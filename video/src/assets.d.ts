// Audio files imported from src/ are bundled by Remotion and resolve to a URL.
declare module "*.wav" {
  const src: string;
  export default src;
}

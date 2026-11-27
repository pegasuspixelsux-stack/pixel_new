// Remotion CLI config (studio + render). https://www.remotion.dev/docs/config
import { Config } from "@remotion/cli/config";

// Reuse the Unsplash product photos already used by the website mockups instead of copying them.
// They are referenced with staticFile("bife.webp") etc. Credits: scripts/mockups/merkado-b2b/photos/CREDITS.md
Config.setPublicDir("../scripts/mockups/merkado-b2b/photos");
Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
// Standard limited-range 4:2:0 so iPhone and Android players show correct colors (JPEG frames default to yuvj420p).
Config.setPixelFormat("yuv420p");
Config.setOverwriteOutput(true);

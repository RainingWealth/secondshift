import {Config} from '@remotion/cli/config';
import {existsSync} from 'node:fs';

const configured = process.env.REMOTION_BROWSER;
const cloudHeadless = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const browser = configured && existsSync(configured) ? configured : existsSync(cloudHeadless) ? cloudHeadless : undefined;
if (browser) {
  Config.setBrowserExecutable(browser);
  if (browser.includes('chrome-headless-shell')) Config.setChromeMode('headless-shell');
}
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setConcurrency(4);
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
// Delivery spec (npm run render:draft overrides --crf).
Config.setCrf(20);
Config.setX264Preset('slow');
Config.setColorSpace('bt709');
Config.setAudioBitrate('320k');
Config.setOverwriteOutput(true);

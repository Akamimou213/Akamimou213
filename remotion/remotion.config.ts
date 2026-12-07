import { Config } from '@remotion/cli/config';

Config.setBrowserExecutable('/opt/pw-browsers/chromium');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setChromiumOpenGlRenderer('angle');

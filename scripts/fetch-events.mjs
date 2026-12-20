#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://lincoln.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/lincoln-events/archive/events-archive.json',
});

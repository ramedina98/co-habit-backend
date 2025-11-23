import Backend from './Backend.js';
import EnvConfiguration from './EnvConfiguration.js';
import MemoryDatabase from './database/memory/MemoryDatabase.js';
import SwaggerDocumentation from './SwaggerDocumentation.js';
import { ConsoleReporter } from './lib/errorReporter/index.js';

const config = new EnvConfiguration('development');
const database = new MemoryDatabase();
const documentation = new SwaggerDocumentation();
const errorReporter = new ConsoleReporter();

/* eslint-disable no-console */
config.load()
  .then(() => {
    const app = new Backend(config, database, errorReporter, documentation);

    return app.start();
  })
  .then(() => {
    console.log(`\nServer is running in ${config.getHost()}:${config.getPort()}...`);
  });

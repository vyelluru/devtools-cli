'use strict';

const { Command } = require('commander');
const chalk = require('chalk');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const env = new Command('env');
env.description('Manage and validate project environment variables');

env
  .command('validate')
  .description('Validate .env file against declared schema')
  .action(() => {
    const envFilePath = path.join(process.cwd(), '.env');
    if (!fs.existsSync(envFilePath)) {
      console.log(chalk.red('No .env file found.'));
      process.exit(1);
    }

    const parsed = dotenv.parse(fs.readFileSync(envFilePath));
    const cfg = loadProjectConfig();

    if (!cfg?.env?.schema) {
      console.log(chalk.yellow('No env.schema in devtools.config.json — nothing to validate against.'));
      return;
    }

    // TODO: run ajv validation against cfg.env.schema
    // TODO: output formatting
    // TODO: --strict flag
    // NOTE: all .env values come in as strings — need explicit coercion before
    // validating against integer/boolean schema fields. e.g. '3000' fails integer check.
    console.log(chalk.dim(`Schema loaded. Validation coming soon. (${Object.keys(parsed).length} vars found)`));
  });

function loadProjectConfig() {
  let dir = process.cwd();
  while (dir !== path.parse(dir).root) {
    const candidate = path.join(dir, 'devtools.config.json');
    if (fs.existsSync(candidate)) return JSON.parse(fs.readFileSync(candidate, 'utf8'));
    dir = path.dirname(dir);
  }
  return null;
}

module.exports = env;

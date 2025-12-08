'use strict';

const { Command } = require('commander');
const { validateConfig } = require('@company/devtools-core');
const chalk = require('chalk');
const fs = require('fs');
const path = require('path');

const config = new Command('config');
config.description('Inspect and validate project devtools config');

config
  .command('show')
  .description('Print the resolved devtools config for this project')
  .option('--json', 'Output as raw JSON')
  .action((options) => {
    const cfg = loadProjectConfig();
    if (!cfg) {
      console.log(chalk.red('No devtools.config.json found in this directory or any parent.'));
      process.exit(1);
    }
    if (options.json) {
      console.log(JSON.stringify(cfg, null, 2));
    } else {
      console.log(chalk.bold('devtools config:'));
      console.log(chalk.dim('  project.name:  ') + cfg.project?.name);
      console.log(chalk.dim('  project.team:  ') + cfg.project?.team);
      console.log(chalk.dim('  schemaVersion: ') + cfg.schemaVersion);
      console.log(chalk.dim('  auth.provider: ') + cfg.auth?.provider);
    }
  });

config
  .command('validate')
  .description('Validate devtools.config.json against the current schema')
  .action(() => {
    const cfg = loadProjectConfig();
    if (!cfg) {
      console.log(chalk.red('No devtools.config.json found.'));
      process.exit(1);
    }
    const { valid, errors } = validateConfig(cfg);
    if (valid) {
      console.log(chalk.green('✓ Config is valid'));
    } else {
      console.log(chalk.red('✗ Config validation failed:'));
      errors.forEach((e) => console.log(chalk.red(`  - ${e}`)));
      process.exit(1);
    }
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

module.exports = config;

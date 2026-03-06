'use strict';

const { Command } = require('commander');
const chalk = require('chalk');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const env = new Command('env');
env.description('Manage and validate project environment variables');

// TODO: hook up devtools-core schema loading
// TODO: validation logic
// TODO: output formatting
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
    console.log(chalk.dim(`Found ${Object.keys(parsed).length} variables. Validation not yet implemented.`));
  });

module.exports = env;

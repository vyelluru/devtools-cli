#!/usr/bin/env node
'use strict';

const { Command } = require('commander');
const pkg = require('../package.json');

const program = new Command();
program
  .name('devtools')
  .description('Internal developer tooling CLI')
  .version(pkg.version);

program.addCommand(require('./commands/auth'));
program.addCommand(require('./commands/config'));
program.addCommand(require('./commands/env'));

program.parse(process.argv);

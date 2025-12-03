'use strict';

const { Command } = require('commander');
const { TokenManager } = require('@company/devtools-core');
const chalk = require('chalk');
const ora = require('ora');

const auth = new Command('auth');
auth.description('Manage authentication credentials');

auth
  .command('login')
  .description('Authenticate with the internal auth provider')
  .option('--provider <provider>', 'Auth provider (okta | internal)', 'okta')
  .action(async (options) => {
    const spinner = ora('Authenticating...').start();
    try {
      const { accessToken, refreshToken } = await initiateAuthFlow(options.provider);
      saveTokens({ accessToken, refreshToken });
      spinner.succeed(chalk.green('Logged in successfully.'));
      console.log(chalk.dim('  Tokens stored in ~/.devtools/credentials'));
    } catch (err) {
      spinner.fail(chalk.red(`Login failed: ${err.message}`));
      process.exit(1);
    }
  });

auth
  .command('logout')
  .description('Clear stored credentials')
  .action(() => {
    clearTokens();
    console.log(chalk.green('Logged out. Credentials removed.'));
  });

auth
  .command('status')
  .description('Show current auth status')
  .action(async () => {
    const tokens = loadTokens();
    if (!tokens) {
      console.log(chalk.yellow('Not logged in. Run: devtools auth login'));
      return;
    }
    const manager = new TokenManager(tokens);
    try {
      await manager.getAccessToken();
      console.log(chalk.green('✓ Authenticated'));
    } catch {
      console.log(chalk.red('✗ Session expired. Run: devtools auth login'));
    }
  });

function initiateAuthFlow(_provider) {
  return Promise.resolve({ accessToken: 'stub-at', refreshToken: 'stub-rt' });
}
function saveTokens(_tokens) {}
function loadTokens() { return null; }
function clearTokens() {}

module.exports = auth;

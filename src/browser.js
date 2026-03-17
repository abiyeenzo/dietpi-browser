#!/usr/bin/env node

import { chromium } from 'playwright';
import chalk from 'chalk';
import { Command } from 'commander';
import readline from 'readline';
import TurndownService from 'turndown';

const program = new Command();

program
  .name('dietpi-browser')
  .description('CLI browser for DietPi with JavaScript support')
  .version('1.0.0')
  .argument('[url]', 'URL to visit', 'https://www.google.com')
  .option('-j, --javascript', 'Enable JavaScript (default: true)', true)
  .option('-b, --block-images', 'Block images', false)
  .option('-w, --width <number>', 'Viewport width', '1280')
  .option('-h, --height <number>', 'Viewport height', '720')
  .option('-a, --user-agent <agent>', 'Custom user agent', 'DietPiBrowser/1.0')
  .option('-t, --timeout <ms>', 'Navigation timeout', '30000')
  .option('--headless', 'Run in headless mode', true)
  .option('--debug', 'Show debug info', false)
  .action(async (url, options) => {
    await runBrowser(url, options);
  });

program.parse();

async function runBrowser(url, options) {
  console.log(chalk.cyan('\n🌐 DietPi Browser - CLI Web Navigator'));
  console.log(chalk.gray('─'.repeat(50)));

  const browser = await chromium.launch({
    headless: options.headless === true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const context = await browser.newContext({
    viewport: {
      width: parseInt(options.width),
      height: parseInt(options.height)
    },
    userAgent: options.userAgent,
    javaScriptEnabled: options.javascript !== false,
    blockImages: options.blockImages === true,
    bypassCSP: true
  });

  const page = await context.newPage();

  // Navigation handler
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log(chalk.blue(`\nLoading: ${url}`));

  try {
    await page.goto(url, {
      waitUntil: 'networkidle',
      timeout: parseInt(options.timeout)
    });
  } catch (error) {
    console.log(chalk.yellow(`⚠ Navigation timeout, continuing with partial content`));
  }

  await displayPage(page, rl, browser);
}

async function displayPage(page, rl, browser) {
  const turndownService = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced'
  });

  let currentUrl = page.url();
  let title = await page.title();

  console.log(chalk.green('\n' + '═'.repeat(60)));
  console.log(chalk.bold.white(title));
  console.log(chalk.gray(currentUrl));
  console.log(chalk.green('═'.repeat(60)));

  // Extract main content
  const content = await page.evaluate(() => {
    // Remove scripts, styles, and hidden elements
    document.querySelectorAll('script, style, noscript, iframe, .hidden, [hidden]').forEach(el => el.remove());

    // Get visible text content
    const main = document.querySelector('main') || document.querySelector('article') || document.body;

    return {
      html: main.innerHTML,
      text: main.innerText
    };
  });

  // Convert HTML to Markdown for better CLI display
  const markdown = turndownService.turndown(content.html);

  // Display content with pagination
  const lines = markdown.split('\n');
  const pageSize = 25;
  let currentPage = 0;
  const totalPages = Math.ceil(lines.length / pageSize);

  function showPage(pageNum) {
    const start = pageNum * pageSize;
    const end = Math.min(start + pageSize, lines.length);
    const pageLines = lines.slice(start, end);

    console.log(chalk.blue(`\n[Page ${pageNum + 1}/${totalPages}]`));
    console.log('─'.repeat(60));

    pageLines.forEach((line, i) => {
      // Syntax highlighting for different elements
      if (line.startsWith('#')) {
        console.log(chalk.bold.cyan(line));
      } else if (line.startsWith('##')) {
        console.log(chalk.bold.yellow(line));
      } else if (line.startsWith('###')) {
        console.log(chalk.bold.green(line));
      } else if (line.startsWith('>')) {
        console.log(chalk.gray(line));
      } else if (line.startsWith('```')) {
        console.log(chalk.magenta(line));
      } else if (line.match(/^\d+\. /) || line.match(/^- /)) {
        console.log(chalk.yellow(line));
      } else if (line.match(/\[.*\]\(.*\)/)) {
        console.log(chalk.blue(line));
      } else {
        console.log(chalk.white(line));
      }
    });
    console.log('─'.repeat(60));
  }

  showPage(0);

  // Interactive navigation
  const commands = {
    'n': 'Next page',
    'p': 'Previous page',
    'g': 'Go to URL',
    'r': 'Refresh',
    'l': 'Show links',
    'i': 'Show images info',
    's': 'Screenshot',
    'h': 'Help',
    'q': 'Quit'
  };

  console.log(chalk.cyan('\nCommands:'));
  Object.entries(commands).forEach(([key, desc]) => {
    console.log(`  ${chalk.yellow(key)}: ${desc}`);
  });

  // Interactive loop
  const interactiveMode = async () => {
    return new Promise((resolve) => {
      rl.question(chalk.cyan('\nCommand? '), async (answer) => {
        const cmd = answer.toLowerCase().trim();

        switch (cmd) {
          case 'n':
            if (currentPage < totalPages - 1) {
              currentPage++;
              showPage(currentPage);
            } else {
              console.log(chalk.yellow('Already at last page'));
            }
            break;
          case 'p':
            if (currentPage > 0) {
              currentPage--;
              showPage(currentPage);
            } else {
              console.log(chalk.yellow('Already at first page'));
            }
            break;
          case 'g':
            rl.question(chalk.cyan('Enter URL: '), async (newUrl) => {
              try {
                await page.goto(newUrl, { waitUntil: 'networkidle', timeout: 30000 });
                currentUrl = page.url();
                title = await page.title();
                await displayPage(page, rl, browser);
                resolve();
                return;
              } catch (e) {
                console.log(chalk.red(`Error loading: ${e.message}`));
              }
            });
            break;
          case 'r':
            await page.reload({ waitUntil: 'networkidle' });
            title = await page.title();
            await displayPage(page, rl, browser);
            resolve();
            return;
          case 'l':
            const links = await page.evaluate(() => {
              return Array.from(document.querySelectorAll('a[href]')).map(a => ({
                text: a.innerText.trim() || a.textContent.trim(),
                href: a.href
              })).filter(l => l.text && l.href);
            });
            console.log(chalk.cyan('\nLinks found:'));
            links.forEach((link, i) => {
              console.log(`  ${i + 1}. ${chalk.blue(link.text)} → ${chalk.gray(link.href)}`);
            });
            break;
          case 's':
            const screenshot = await page.screenshot({ type: 'png', fullPage: true });
            const filename = `screenshot_${Date.now()}.png`;
            await screenshot.toFile(filename);
            console.log(chalk.green(`\nScreenshot saved: ${filename}`));
            break;
          case 'h':
            console.log(chalk.cyan('\nHelp:'));
            console.log('  Navigate: n (next), p (previous)');
            console.log('  Load URL: g (go to)');
            console.log('  Refresh: r');
            console.log('  Links: l');
            console.log('  Screenshot: s');
            console.log('  Quit: q');
            break;
          case 'q':
          case 'quit':
          case 'exit':
            await browser.close();
            rl.close();
            console.log(chalk.cyan('\nGoodbye! 👋\n'));
            resolve();
            return;
          default:
            if (cmd.match(/^\d+$/)) {
              const pageNum = parseInt(cmd) - 1;
              if (pageNum >= 0 && pageNum < totalPages) {
                currentPage = pageNum;
                showPage(currentPage);
              }
            }
        }

        interactiveMode();
      });
    });
  };

  await interactiveMode();
}

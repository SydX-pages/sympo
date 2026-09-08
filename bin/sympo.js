#!/usr/bin/env node

import fs from "node:fs";
import { execSync } from "node:child_process";
import YAML from "yaml";
import { fileURLToPath } from "node:url";
import path from "node:path";

const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case "init": {
    const filename = fileURLToPath(import.meta.url);
    const pkgDir = path.dirname(path.dirname(filename));

    //待完成

    execSync("npm install", { stdio: "inherit" });

    console.log("Initializing completed");
    break;
  }
  case "new": {
    const title = args[1];
    const filename = `./_posts/${title}.md`;
    const dateNow = new Date().toISOString();
    const frontmatter = `---\ntitle: ${title}\ntags: ['unknown']\ndate: ${dateNow}\ndescription: 文章概述\ncategory: 未分类\n---`;

    const configText = fs.readFileSync("./_config.yaml", "utf8");
    const config = YAML.parse(configText);

    try {
      fs.writeFileSync(filename, frontmatter, { flag: "wx" });

      if (args.includes("--assets")) {
        fs.mkdirSync(`./_posts/${title}`, { recursive: true });
      }
      console.log(`Created: ${filename}`);
    } catch (err) {
      console.log(`File already exists: ${filename}`);
    }
    break;
  }

  case "build": {
    try {
      execSync("npm run build", { stdio: "inherit" });
      console.log("Build completed.");
    } catch (err) {
      console.log("Build failed");
    }
    break;
  }

  case "server":
    execSync("npm run dev", { stdio: "inherit" });
    break;

  case "deploy": {
    const server = config.server;
    const username = config.username;
    const remote = config.remote;

    try {
      execSync(`scp -r ./dist ${username}@${server}:${remote}`, {
        stdio: "inherit",
      });
      console.log(
        `Deploy ./dist to ${username}@${server}:${remote} completed.`,
      );
    } catch (err) {
      console.log("Deploy failed");
    }
    break;
  }
  default:
    const help = ` Sympo - A simple static blog tool\n\nUsage:\n\tsympo <command>\n\nCommands:\n\tnew <title>\tCreate a new post\n\tbuild\tBuild the blog\n\tserver\tStart the development server\n\tdeploy\tDeploy the blog to the server\n\nOptions:\n\t-h, --help\tShow this help message `;
    console.log(help);
    break;
}

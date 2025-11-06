const fs = require("fs");
const { Command } = require("commander");
const program = new Command();

program
  .name("counter")
  .description("CLI to some JavaScript string utilities")
  .version("0.8.0");

program
  .command("count")
  .description("count words in txt file")
  .argument("<file>", "file to count words")
  .action((file) => {
    fs.readFile(file, "utf-8", (err, data) => {
      if (err) {
        console.error("file not found");
        return;
      }
      const words = data.trim() === "" ? 0 : data.trim().split(/\s+/).length;
      console.log(`Found ${words} words in "${file}"`);
    });
  });

program.parse(process.argv);

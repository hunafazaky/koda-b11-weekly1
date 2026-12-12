const  displayHeader  = function(title, len) {
    // Header
    console.log();
    console.log(`┌─${"".padEnd(len, "─")}─┐`);
    console.log(`│ ${title.padEnd(len, " ")} │`);
    console.log(`└─${"".padEnd(len, "─")}─┘`);
  }

export { displayHeader }
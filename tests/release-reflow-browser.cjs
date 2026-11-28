"use strict";
const assert = require("node:assert/strict");
const {join} = require("node:path");
const {pathToFileURL} = require("node:url");
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || "playwright");

(async () => {
  const browser = await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE});
  try {
    for (const width of [320,360,390,768,1280]) {
      const mobile = width < 400;
      const page = await browser.newPage({viewport:{width,height:820},isMobile:mobile,hasTouch:mobile,reducedMotion:"reduce"});
      const errors = [];
      page.on("pageerror",error=>errors.push(error.message));
      try {
        await page.goto(pathToFileURL(join(__dirname,"../index.html")).href);
        if (width<=900) await page.locator("#menuToggle").click();
        await page.locator("#sidebar .brand").click();
        await page.locator("#view-home").waitFor();
        const layout = await page.evaluate(() => ({
          screenWidth:document.documentElement.clientWidth,
          pageWidth:document.documentElement.scrollWidth,
          zoomedLayout:innerWidth,
          cardWidths:[...document.querySelectorAll("#view-home .lower-grid article")].map(card=>card.getBoundingClientRect().width),
          available:document.querySelector("#view-home .lower-grid").getBoundingClientRect().width,
          previewTiles:document.querySelectorAll("#view-home .periodic-preview b").length
        }));
        assert.equal(layout.screenWidth,width);
        assert.ok(layout.pageWidth<=width+1&&layout.zoomedLayout<=width+1,
          "page grew beyond "+width+" CSS pixels: "+JSON.stringify(layout));
        assert.ok(layout.cardWidths.every(card=>card<=layout.available+1),"home cards must fit");
        assert.equal(layout.previewTiles,12);
        await page.locator('#view-home .light-button[data-view-target="lab"]').click();
        await page.locator("#view-lab").waitFor();
        assert.deepEqual(errors,[]);
        console.log(width+" CSS px: home fits, all preview tiles retained, lab reachable");
      } finally { await page.close(); }
    }
    console.log("Chromium "+browser.version());
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});

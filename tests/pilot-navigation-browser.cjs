"use strict";
const assert = require("node:assert/strict");
const {join} = require("node:path");
const {pathToFileURL} = require("node:url");
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || "playwright");

(async () => {
  const browser = await chromium.launch({headless:true, executablePath:process.env.CHROMIUM_EXECUTABLE});
  try {
    const page = await browser.newPage({viewport:{width:360,height:800}, reducedMotion:"reduce"});
    const errors = [];
    page.on("pageerror",error=>errors.push(error.message));
    await page.goto(pathToFileURL(join(__dirname,"../index.html")).href);
    const toggle = page.locator("#menuToggle");
    const drawer = page.locator("#sidebar");
    const active = selector => page.locator(selector).evaluate(node=>node===document.activeElement);
    const expanded = () => toggle.getAttribute("aria-expanded");
    const inert = () => drawer.evaluate(node=>node.inert);
    assert.equal(await expanded(),"false");
    assert.equal(await inert(),true);
    assert.equal(await drawer.isHidden(),true);
    for(let i=0;i<5;i++){
      await page.keyboard.press("Tab");
      if(i===0)assert.equal(await active("#menuToggle"),true,"first mobile Tab is visible");
      assert.equal(await drawer.evaluate(node=>node.contains(document.activeElement)),false);
    }
    await toggle.press("Enter");
    assert.equal(await expanded(),"true");
    assert.equal(await inert(),false);
    await page.waitForFunction(()=>document.activeElement.matches('.nav-link[data-view-target="lab"]'));
    await page.keyboard.press("Escape");
    assert.equal(await expanded(),"false");
    assert.equal(await drawer.isHidden(),true);
    assert.equal(await active("#menuToggle"),true,"Escape returns focus to the toggle");
    await toggle.press("Enter");
    await drawer.locator(".brand").press("Enter");
    assert.equal(await expanded(),"false");
    assert.equal(await active("#pageTitle"),true,"navigation moves focus to visible title");
    assert.equal(await page.locator("#view-home").isVisible(),true);
    const options = await page.locator("#labExperiment option").count();
    assert.equal(options,13);
    assert.equal(await page.locator("#labExperimentCount").innerText(),Number(options).toLocaleString("ar-IQ",{numberingSystem:"arab"}));
    await page.locator('#view-home .light-button[data-view-target="lab"]').press("Enter");
    assert.equal(await active("#pageTitle"),true,"focus moves from the old view to the new title");
    assert.equal(await page.locator(".pilot-local-note").isVisible(),true);
    await page.locator(".pilot-start summary").press("Enter");
    assert.equal(await page.locator(".pilot-start li").count(),3);
    assert.equal(await page.locator(".pilot-start ol").isVisible(),true);
    await toggle.press("Enter");
    await page.locator("#themeToggle").focus();
    assert.equal(await expanded(),"false","drawer closes when focus leaves for the page");
    await toggle.press("Enter");
    await page.setViewportSize({width:1280,height:900});
    await page.waitForFunction(()=>!document.querySelector("#sidebar").inert&&!document.querySelector("#sidebar").classList.contains("open"));
    assert.equal(await drawer.isVisible(),true);
    assert.equal(await toggle.isHidden(),true);
    await drawer.locator('.nav-link[data-view-target="courses"]').press("Enter");
    assert.equal(await page.locator("#view-courses").isVisible(),true);
    await page.setViewportSize({width:360,height:800});
    await page.waitForFunction(()=>document.querySelector("#sidebar").inert);
    assert.equal(await expanded(),"false");
    assert.equal(await drawer.isHidden(),true);
    assert.deepEqual(errors,[]);
    console.log("PASS: keyboard drawer, Escape, focus, resize, home count and local notebook guide");
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});

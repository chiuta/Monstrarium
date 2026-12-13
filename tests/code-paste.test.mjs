// MONSTRARIUM — codul de monstru partajabil: se acceptă ghilimele/spații/punct la capete, Enter încarcă, coduri invalide sunt respinse.
// Rulare: PW_ROOT=<dir cu playwright> node tests/code-paste.test.mjs
import {launch, INDEX, check, summary} from "./_lib.mjs";
const {browser, page, st} = await launch();
await page.goto("file://" + INDEX + "?lang=en");
await page.waitForSelector("#tabs button");
await page.click('#tabs button[data-v="mon"]');
await page.waitForSelector("#edCode");
const base = await page.inputValue("#edCode");
check("există un cod de pornire cu '~'", /^\d+(\.\d+){12}~.+/.test(base), base);
const withName = n => base.replace(/~.*$/, "~" + encodeURIComponent(n));
await page.fill("#edCode", ' "' + withName("Zorba") + '". ');
await page.press("#edCode", "Enter");
await page.waitForTimeout(300);
check("Enter + ghilimele/spații/punct: monstrul „Zorba” e încărcat", /Zorba/.test(await page.innerText("#oneMon")), await page.innerText("#oneMon"));
check("câmpul de cod este renormalizat", (await page.inputValue("#edCode")).endsWith("~Zorba"), await page.inputValue("#edCode"));
await page.fill("#edCode", "nu-este-un-cod");
await page.press("#edCode", "Enter");
await page.waitForTimeout(300);
check("cod invalid: mesaj de eroare, monstrul rămâne", (await page.innerText("#edMsg")).length > 3 && /Zorba/.test(await page.innerText("#oneMon")), await page.innerText("#edMsg"));
check("fără erori JS", st.errs.length === 0, st.errs);
await browser.close(); summary();

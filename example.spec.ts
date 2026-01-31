import { test, expect } from '@playwright/test';

/**
 * Helper function:
 * Enters text and returns full page text after conversion
 */
async function convert(page: any, input: string) {
  const textarea = page.locator('textarea');
  await textarea.fill('');
  await textarea.fill(input);
  await page.waitForTimeout(5000);
  return await page.textContent('body');
}

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
});

// All test scenarios
const testScenarios = [
    // --- POSITIVE FUNCTIONAL SCENARIOS (24) ---
    { id: 'Pos_Fun_01', input: 'karunaakaralaa oyaata Heta class ekata enna puluvandha?', expected: 'කරුනාකරලා ඔයාට හෙට class එකට එන්න පුලුවන්ද?' },
    { id: 'Pos_Fun_02', input: 'mama havasata gedhara yanavaa.', expected: 'මම හවසට ගෙදර යනවා.' },
    { id: 'Pos_Fun_03', input: 'api kaeema kanna yanavaa saha passe kathaa karamu, mama oyaata message ekak dhaannam.', expected: 'අපි කෑම කන්න යනවා සහ පස්සෙ කතා කරමු, මම ඔයාට message එකක් දාන්නම්.' },
    { id: 'Pos_Fun_04', input: 'oya enakan mama balan innavaa adha enavaa needha, mata call ekak ganna free unaama.', expected: 'ඔය එනකන් මම බලන් ඉන්නවා අද එනවා නේද, මට call එකක් ගන්න free උනාම.' },
    { id: 'Pos_Fun_05', input: 'oyata kohomadha hodhin innavadha?', expected: 'ඔයට කොහොමද හොදින් ඉන්නවද?' },
    { id: 'Pos_Fun_06', input: 'Oyata vahama enna venava adha  3.30ta Y junction ekata.', expected: 'ඔයට වහම එන්න වෙනව අද  3.30ට Y junction එකට.' },
    { id: 'Pos_Fun_07', input: 'api heta film eka balanna yannaee , oyaala yanavanam anith aya ekka yanna.', expected: 'අපි හෙට film එක බලන්න යන්නෑ , ඔයාල යනවනම් අනිත් අය එක්ක යන්න.' },
    { id: 'Pos_Fun_08', input: 'Mata heta lecture ekata enna vennaee , note eka ganna puluvandha miss?', expected: 'මට හෙට lecture එකට එන්න වෙන්නෑ , note එක ගන්න පුලුවන්ද miss?' },
    { id: 'Pos_Fun_09', input: 'Group meeting ekata kalin components tika bedhaa gamu, projector setup eka check karanna puluvandha?', expected: 'Group meeting එකට කලින් components ටික බෙදා ගමු, projector setup එක check කරන්න පුලුවන්ද?' },
    { id: 'Pos_Fun_10', input: 'Anee ee vaeda tika karala dhaapan ikmanata.', expected: 'අනේ ඒ වැඩ ටික කරල දාපන් ඉක්මනට.' },
    { id: 'Pos_Fun_11', input: 'hari hari mama yanavaa.', expected: 'හරි හරි මම යනවා.' },
    { id: 'Pos_Fun_12', input: 'heta api katharagama yanavaa.', expected: 'හෙට අපි කතරගම යනවා.' },
    { id: 'Pos_Fun_13', input: 'Mama music event ekata songs list eka hadhanavaa, oyaalatath support ekak dhenna puluvandha?', expected: 'මම music event එකට songs list එක හදනවා, ඔයාලටත් support එකක් දෙන්න පුලුවන්ද?' },
    { id: 'Pos_Fun_14', input: 'mata heta dhavalta cleanup ekakata appointment ekak dhaaganna oonii.', expected: 'මට හෙට දවල්ට cleanup එකකට appointment එකක් දාගන්න ඕනී.' },
    { id: 'Pos_Fun_15', input: 'Api heta gedhara yamu.', expected: 'අපි හෙට ගෙදර යමු.' },
    { id: 'Pos_Fun_16', input: 'api mee paara trip eka kandy valata yamu.', expected: 'අපි මේ පාර trip එක kandy වලට යමු.' },
    { id: 'Pos_Fun_17', input: 'Table reservation ekak dhaaganna ooni? 1.30 pm lunch ekata.', expected: 'Table reservation එකක් දාගන්න ඕනි? 1.30 pm lunch එකට.' },
    { id: 'Pos_Fun_18', input: 'Hari machan ela!', expected: 'හරි මචන් එල!' },
    { id: 'Pos_Fun_19', input: 'Rs.1500 adha raee 7.00 PM venakota gevala thiyanna naeththam poliyak aya karanna venavaa.', expected: 'Rs.1500 අද රෑ 7.00 PM වෙනකොට ගෙවල තියන්න නැත්තම් පොලියක් අය කරන්න වෙනවා.' },
    { id: 'Pos_Fun_20', input: 'password change karanna ooni.', expected: 'password change කරන්න ඕනි.' },
    { id: 'Pos_Fun_21', input: 'Mama gedhara yanavaa. oyaa enavadha?', expected: 'මම ගෙදර යනවා. ඔයා එනවද?' },
    { id: 'Pos_Fun_22', input: 'Lamayi school yanavaa.', expected: 'ළමයි school යනවා.' },
    { id: 'Pos_Fun_23', input: 'mama gedhara yanavaa oyaala ehenam ivara velaa gedhara yanna.', expected: 'මම ගෙදර යනවා ඔයාල එහෙනම් ඉවර වෙලා ගෙදර යන්න.' },
    { id: 'Pos_Fun_24', input: 'Zoom meeting eka thiyennee heta havasa.', expected: 'Zoom meeting එක තියෙන්නේ හෙට හවස.' },

    // --- NEGATIVE FUNCTIONAL SCENARIOS (10) ---
    { id: 'Neg_Fun_01', input: 'mama x123 yanavaa.', expected: 'මම ගෙදර යනවා.' },
    { id: 'Neg_Fun_02', input: 'mm gme ynv rata.', expected: 'මම ගමේ යනවා රැට.' },
    { id: 'Neg_Fun_03', input: 'MaMa KaDe YaNaVaA.', expected: 'මම කඩේ යනවා.' },
    { id: 'Neg_Fun_04', input: 'Mta ~!@ kiyana.', expected: 'මට  ~!@  කියන්න' },
    { id: 'Neg_Fun_05', input: 'Mamagedharayanavaaapahuenneaanidhdhaaudhenma.', expected: 'මම ගෙදර යනවා අපහු එන්නේ අනිද්දා උදෙන්ම.' },
    { id: 'Neg_Fun_06', input: 'mata JS file eka denna.', expected: 'මට JS file එක දෙන්න.' },
    { id: 'Neg_Fun_07', input: '08t Dec 2026 ynna.', expected: '08t Dec 2026 යන්න.' },
    { id: 'Neg_Fun_08', input: 'Mama yanavaa het. oyaa en oonee?', expected: 'මම යනවා හෙට. ඔයා එන්න ඕනේ?' },
    { id: 'Neg_Fun_09', input: 'abcdefgh', expected: 'abcdefgh' },
    { id: 'Neg_Fun_10', input: '8+*=() kiyla liyanna.', expected: '8+*=() කියලා ලියන්න.' },

    // --- UI RESPONSIVENESS TEST (1) ---
    { id: 'Pos_Fun_25', input: 'mama gamanak yanavaa.', expected: 'මම ගමනක් යනවා.' }
];

// Dynamically create tests
testScenarios.forEach(({ id, input, expected }) => {
  test(`${id} - input: "${input}"`, async ({ page }) => {
    const output = await convert(page, input);
    expect(output).toContain(expected);
  });
});
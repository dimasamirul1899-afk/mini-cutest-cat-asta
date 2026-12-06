import { mkdtempSync, writeFileSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

// Original vector portrait of Asta. All artwork is generated here, without assets.
const art = `<defs>
  <radialGradient id="room" cx="32%" cy="22%" r="95%"><stop stop-color="#fffaeb"/><stop offset="1" stop-color="#ead8c2"/></radialGradient>
  <linearGradient id="fur" x2=".6" y2="1"><stop stop-color="#fff2d7"/><stop offset=".58" stop-color="#f5d3a1"/><stop offset="1" stop-color="#dba471"/></linearGradient>
  <radialGradient id="face"><stop stop-color="#fff9e9"/><stop offset="1" stop-color="#f9e6c6"/></radialGradient>
  <linearGradient id="cup" x2=".8" y2="1"><stop stop-color="#b6cec0"/><stop offset=".5" stop-color="#85afa2"/><stop offset="1" stop-color="#5a8f84"/></linearGradient>
  <linearGradient id="eye" x2="0" y2="1"><stop stop-color="#272c29"/><stop offset=".6" stop-color="#424c3b"/><stop offset="1" stop-color="#a8ac70"/></linearGradient>
  <filter id="blur"><feGaussianBlur stdDeviation="16"/></filter>
  <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="14" stdDeviation="15" flood-color="#80634c" flood-opacity=".16"/></filter>
</defs>
<rect width="1024" height="1024" fill="url(#room)"/>
<!-- A quiet window, soft light, and a linen-covered table. -->
<g opacity=".55"><rect x="59" y="55" width="344" height="512" rx="155" fill="#fffdf2"/><path d="M220 65V564M69 298H393" stroke="#e7d5b9" stroke-width="15"/></g>
<path d="M109 308L398 301 934 890 439 919Z" fill="#fff9df" opacity=".3"/>
<rect y="821" width="1024" height="203" fill="#dbc5ab"/>
<path d="M0 840Q270 805 480 849T1024 835V1024H0Z" fill="#efe1ca"/>
<path d="M0 929Q250 909 510 942T1024 922M113 836L83 1024M891 839L922 1024" stroke="#d7c3a7" stroke-width="3" opacity=".45" fill="none"/>
<ellipse cx="524" cy="878" rx="332" ry="43" fill="#a28770" opacity=".22" filter="url(#blur)"/>
<ellipse cx="514" cy="862" rx="316" ry="48" fill="#e7eadb" stroke="#779b8b" stroke-width="5"/>
<ellipse cx="511" cy="854" rx="253" ry="28" fill="none" stroke="#bacbb7" stroke-width="4"/>
<!-- A curled tail and the small round body disappear inside the cup. -->
<path d="M686 680C851 620 853 470 788 489C745 502 795 565 706 581" fill="none" stroke="#ce925b" stroke-width="69" stroke-linecap="round"/>
<path d="M794 510Q805 544 780 570" fill="none" stroke="#f5ce96" stroke-width="24" stroke-linecap="round"/>
<ellipse cx="503" cy="648" rx="191" ry="159" fill="url(#fur)"/>
<!-- Rounded triangular ears and a slightly tilted, fluffy baby face. -->
<g transform="rotate(-5 510 453)" filter="url(#shadow)">
<path d="M286 410Q259 313 279 217Q287 190 311 206L427 293M591 283L709 198Q734 182 741 215Q765 319 731 411" fill="url(#fur)" stroke="#b78254" stroke-width="5" stroke-linejoin="round"/>
<path d="M302 244Q291 302 315 359L384 302Z" fill="#e7ada0"/>
<path d="M700 237L638 299 713 356Q730 283 716 235Z" fill="#e7ada0"/>
<path d="M306 351Q369 282 478 284L496 267 511 286 539 270 553 289Q659 284 720 359L748 397 736 409 758 436 744 444Q773 550 699 608L708 624 672 630Q604 682 509 678Q404 677 343 632L315 631 322 611Q252 559 275 461L257 450 278 426 266 417Z" fill="url(#fur)" stroke="#bb8c60" stroke-width="4" stroke-linejoin="round"/>
<path d="M472 290Q471 335 495 356Q507 325 503 288M523 289Q517 329 538 348Q556 317 554 291" fill="#ce925b"/>
<path d="M293 391Q329 390 350 414M282 435Q316 433 333 450M720 388Q685 390 670 410M737 432Q706 431 689 449" stroke="#cc945f" stroke-width="17" stroke-linecap="round"/>
<path d="M506 401Q482 440 470 496Q425 498 408 548Q393 610 507 641Q620 619 617 558Q608 502 552 497Q539 436 520 401Z" fill="url(#face)"/>
<ellipse cx="393" cy="493" rx="66" ry="77" fill="#b9895f" opacity=".3"/>
<ellipse cx="627" cy="493" rx="66" ry="77" fill="#b9895f" opacity=".3"/>
<ellipse cx="392" cy="486" rx="59" ry="69" fill="url(#eye)" stroke="#523c2d" stroke-width="5"/>
<ellipse cx="626" cy="486" rx="59" ry="69" fill="url(#eye)" stroke="#523c2d" stroke-width="5"/>
<ellipse cx="395" cy="480" rx="37" ry="52" fill="#242926"/>
<ellipse cx="623" cy="480" rx="37" ry="52" fill="#242926"/>
<ellipse cx="374" cy="458" rx="19" ry="23" fill="#fffdf3"/>
<ellipse cx="606" cy="458" rx="19" ry="23" fill="#fffdf3"/>
<circle cx="412" cy="512" r="8" fill="#fff7d9"/><circle cx="647" cy="512" r="8" fill="#fff7d9"/>
<path d="M347 401Q371 385 398 395M608 395Q639 385 663 399" fill="none" stroke="#ad7d50" stroke-width="7" stroke-linecap="round"/>
<ellipse cx="352" cy="555" rx="40" ry="22" fill="#eaa69c" opacity=".45"/><ellipse cx="665" cy="555" rx="40" ry="22" fill="#eaa69c" opacity=".45"/>
<ellipse cx="478" cy="567" rx="43" ry="31" fill="#fff4df"/><ellipse cx="540" cy="567" rx="43" ry="31" fill="#fff4df"/>
<path d="M493 541Q510 533 527 541Q532 547 511 560Q490 549 493 541Z" fill="#c57f7a"/>
<path d="M511 558V568Q494 590 478 575M511 568Q528 590 545 575" fill="none" stroke="#79564b" stroke-width="4" stroke-linecap="round"/>
<g fill="#bda28a"><circle cx="462" cy="558" r="2.5"/><circle cx="454" cy="570" r="2"/><circle cx="552" cy="558" r="2.5"/><circle cx="563" cy="570" r="2"/></g>
<g fill="none" stroke="#97765d" stroke-width="3" stroke-linecap="round" opacity=".65"><path d="M432 560L306 538M430 575L292 575M581 559L708 536M582 575L721 574"/></g>
<path d="M330 351L349 327M340 360L361 341M680 340L695 361" stroke="#fff2d6" stroke-width="5" stroke-linecap="round"/>
</g>
<!-- Thick ceramic rim, with both tiny paws resting over it. -->
<path d="M735 666C903 607 917 816 750 805" fill="none" stroke="#56877b" stroke-width="43"/>
<path d="M752 674C870 644 880 785 755 784" fill="none" stroke="#c3d8c5" stroke-width="17"/>
<path d="M266 659Q269 797 351 842Q493 895 657 846Q746 812 754 660Z" fill="url(#cup)" stroke="#608f81" stroke-width="5"/>
<ellipse cx="510" cy="659" rx="246" ry="37" fill="#d4dfc9" stroke="#618e7c" stroke-width="5"/>
<ellipse cx="510" cy="656" rx="221" ry="23" fill="#698a74"/>
<path d="M285 686Q306 778 352 809" fill="none" stroke="#d1e1cd" stroke-width="13" stroke-linecap="round" opacity=".6"/>
<path d="M355 619Q345 585 377 582Q413 574 427 614L436 658Q433 695 394 697Q352 694 352 662Z" fill="url(#fur)" stroke="#bf956b" stroke-width="3"/>
<path d="M586 621Q582 586 614 583Q653 580 664 616L670 656Q670 691 631 694Q593 695 587 666Z" fill="url(#fur)" stroke="#bf956b" stroke-width="3"/>
<path d="M374 666L375 682M395 669L397 687M610 666L612 682M632 667L634 682" stroke="#c49a74" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(512 771)"><path d="M0 15C-52-12-21-42 0-21C22-43 52-12 0 15" fill="#f6e8c9" opacity=".9"/></g>
<path d="M418 849Q519 866 609 850" stroke="#d1e0ca" stroke-width="4" fill="none" opacity=".5"/>
<!-- A single fallen blossom keeps the scene quiet. -->
<g transform="translate(805 899) rotate(17)"><g fill="#efd1c2"><ellipse cy="-12" rx="10" ry="16"/><ellipse cy="-12" rx="10" ry="16" transform="rotate(72)"/><ellipse cy="-12" rx="10" ry="16" transform="rotate(144)"/><ellipse cy="-12" rx="10" ry="16" transform="rotate(216)"/><ellipse cy="-12" rx="10" ry="16" transform="rotate(288)"/></g><circle r="7" fill="#d4af65"/></g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">${art}</svg>`;
const out = resolve(process.env.OUTPUT_DIR || '/output');
mkdirSync(out, { recursive: true });
const temp = mkdtempSync(join(tmpdir(), 'asta-cat-'));
try {
  const page = join(temp, 'portrait.html');
  writeFileSync(page, `<!doctype html><html><head><meta charset="utf-8"><style>*{box-sizing:border-box}html,body{margin:0;width:1024px;height:1024px;overflow:hidden}svg{display:block}</style></head><body>${svg}</body></html>`);
  const chrome = process.env.CHROMIUM_PATH || '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
  const shot = spawnSync(chrome, ['--headless', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--no-pdf-header-footer', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1024,1024', '--run-all-compositor-stages-before-draw', '--disable-background-networking', '--no-first-run', `--user-data-dir=${join(temp, 'profile')}`, `--screenshot=${join(out, 'entry.png')}`, `file://${page}`], { timeout: 45000, encoding: 'utf8' });
  if (shot.status !== 0) throw new Error(`Chromium failed: ${shot.stderr}`);
  const png = readFileSync(join(out, 'entry.png'));
  if (png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' || png.readUInt32BE(16) !== 1024 || png.readUInt32BE(20) !== 1024 || png.length > 1048576) throw new Error('Invalid PNG dimensions or size');
  console.log(`entry.png: 1024x1024, ${png.length} bytes`);
} finally {
  rmSync(temp, { recursive: true, force: true });
}

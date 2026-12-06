/* Tiankong XVideos Local-First Test 0.2.0-test.1 (Build 10202) — 100% local, zero GitHub runtime dependency. */

(function(){

var __XV_ICONS={"account.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M48%2022a14%2014%200%201%200%200%2028%2014%2014%200%201%200%200-28M20%2074c7-15%2017-22%2028-22s21%207%2028%2022%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3EME%3C%2Ftext%3E%3C%2Fsvg%3E","banner.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22440%22%20viewBox%3D%220%200%201200%20440%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%230d0d0f%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23242429%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22440%22%20rx%3D%2234%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221040%22%20cy%3D%2284%22%20r%3D%22180%22%20fill%3D%22%23e31b23%22%20opacity%3D%22.16%22%2F%3E%3Ccircle%20cx%3D%221120%22%20cy%3D%22360%22%20r%3D%22260%22%20fill%3D%22%23e31b23%22%20opacity%3D%22.10%22%2F%3E%3Cpath%20d%3D%22M86%20124h112l74%2092%2074-92h112L332%20234l126%20104H346l-74-88-74%2088H86l126-104z%22%20fill%3D%22%23e31b23%22%2F%3E%3Ctext%20x%3D%22510%22%20y%3D%22218%22%20fill%3D%22%23fff%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2286%22%20font-weight%3D%22800%22%3EXVIDEOS%3C%2Ftext%3E%3Ctext%20x%3D%22516%22%20y%3D%22278%22%20fill%3D%22%23b9b9c2%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2230%22%3ENative%20Hiker%20Client%20%C2%B7%20Test%200.1%3C%2Ftext%3E%3C%2Fsvg%3E","best.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M48%2018l9%2018%2020%203-14%2014%203%2020-18-9-18%209%203-20-14-14%2020-3z%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3EBEST%3C%2Ftext%3E%3C%2Fsvg%3E","brand.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20128%20128%22%3E%3Crect%20width%3D%22128%22%20height%3D%22128%22%20rx%3D%2228%22%20fill%3D%22%23151515%22%2F%3E%3Cpath%20d%3D%22M20%2034h24l20%2025%2020-25h24L76%2064l32%2030H84L64%2069%2044%2094H20l32-30z%22%20fill%3D%22%23e31b23%22%2F%3E%3Ccircle%20cx%3D%22102%22%20cy%3D%2226%22%20r%3D%227%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E","categories.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M22%2024h20v20H22zM54%2024h20v20H54zM22%2052h20v20H22zM54%2052h20v20H54z%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ETAGS%3C%2Ftext%3E%3C%2Fsvg%3E","channels.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M20%2030h56v38H20zM34%2022l14%208%2014-8%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ECHANNEL%3C%2Ftext%3E%3C%2Fsvg%3E","comments.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M20%2024h56v40H45L31%2076V64H20z%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ECOMMENTS%3C%2Ftext%3E%3C%2Fsvg%3E","creators.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M48%2022a14%2014%200%201%200%200%2028%2014%2014%200%201%200%200-28M22%2072c5-15%2016-22%2026-22s21%207%2026%2022%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ESTAR%3C%2Ftext%3E%3C%2Fsvg%3E","favorite.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M48%2072S22%2057%2022%2038c0-18%2024-20%2026-4%202-16%2026-14%2026%204%200%2019-26%2034-26%2034%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ELIKE%3C%2Ftext%3E%3C%2Fsvg%3E","globe.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2248%22%20r%3D%2228%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%2F%3E%3Cpath%20d%3D%22M20%2048h56M48%2020c10%2010%2015%2019%2015%2028s-5%2018-15%2028M48%2020c-10%2010-15%2019-15%2028s5%2018%2015%2028%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3EWEB%3C%2Ftext%3E%3C%2Fsvg%3E","history.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M27%2031h-10v-10M18%2031a32%2032%200%201%201-1%2029M48%2031v18l14%208%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3EHISTORY%3C%2Ftext%3E%3C%2Fsvg%3E","localfav.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M24%2020h48v56L48%2061%2024%2076z%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ELOCAL%3C%2Ftext%3E%3C%2Fsvg%3E","localhistory.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M22%2030h12M28%2024v12M48%2022a28%2028%200%201%201-20%2048M48%2034v16l12%207%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ETRAIL%3C%2Ftext%3E%3C%2Fsvg%3E","new.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M48%2020v28l18%2010M48%2016a32%2032%200%201%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ENEW%3C%2Ftext%3E%3C%2Fsvg%3E","play.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M34%2024l38%2024-38%2024z%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3EPLAY%3C%2Ftext%3E%3C%2Fsvg%3E","playlist.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M22%2028h38M22%2043h38M22%2058h26M66%2050v22M66%2050l13%207-13%207%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ELIST%3C%2Ftext%3E%3C%2Fsvg%3E","profiles.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M34%2028a11%2011%200%201%200%200%2022%2011%2011%200%201%200%200-22M62%2032a9%209%200%201%200%200%2018%209%209%200%201%200%200-18M18%2071c4-12%2010-18%2016-18s12%206%2016%2018M50%2069c3-9%207-14%2012-14s9%205%2013%2014%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3EUSERS%3C%2Ftext%3E%3C%2Fsvg%3E","rating.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M22%2066l14-20%2012%2010%2018-28M66%2028h12v12%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ERATING%3C%2Ftext%3E%3C%2Fsvg%3E","refresh.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M70%2039A24%2024%200%201%200%2072%2055%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M68%2023v18H50%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ESYNC%3C%2Ftext%3E%3C%2Fsvg%3E","search.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M20%2042a22%2022%200%201%200%2044%200%2022%2022%200%201%200-44%200M58%2058l18%2018%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ESEARCH%3C%2Ftext%3E%3C%2Fsvg%3E","settings.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M48%2030a18%2018%200%201%200%200%2036%2018%2018%200%201%200%200-36M48%2018v8M48%2070v8M18%2048h8M70%2048h8M27%2027l6%206M63%2063l6%206M69%2027l-6%206M33%2063l-6%206%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ESET%3C%2Ftext%3E%3C%2Fsvg%3E","videos.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Crect%20x%3D%2218%22%20y%3D%2224%22%20width%3D%2260%22%20height%3D%2244%22%20rx%3D%228%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%2F%3E%3Cpath%20d%3D%22M42%2036l18%2010-18%2010z%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3EVIDEOS%3C%2Ftext%3E%3C%2Fsvg%3E","views.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M14%2048s12-20%2034-20%2034%2020%2034%2020-12%2020-34%2020S14%2048%2014%2048z%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2248%22%20r%3D%229%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3EVIEWS%3C%2Ftext%3E%3C%2Fsvg%3E","watchlater.svg":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2290%22%20height%3D%2290%22%20rx%3D%2224%22%20fill%3D%22%2318181c%22%2F%3E%3Cpath%20d%3D%22M48%2018a30%2030%200%201%200%2030%2030A30%2030%200%200%200%2048%2018M48%2031v19l14%209%22%20fill%3D%22none%22%20stroke%3D%22%23e31b23%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2284%22%20text-anchor%3D%22middle%22%20fill%3D%22%23d9d9df%22%20font-family%3D%22Arial%22%20font-size%3D%2210%22%3ELATER%3C%2Ftext%3E%3C%2Fsvg%3E"};

function __xvIcon(n){return __XV_ICONS[String(n||"")]||"";}

/* module: apps/video/xvideos/releases/0.1.0-test.1/core.js */
/* XVideos Remote Core 0.1.0-test.1 - clean architecture */
var XVideosCore=(function(){
  var C={};
  C.version='0.1.0-test.1';
  C.build=10101;
  C.defaultBase='https://www.xvideos.com';
  C.bootstrap='';
  C.ua='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36';
  C.cachePrefix='xv_v1_';
  C.baseKey='xv_base_v1';
  C.authCookieKey='xv_auth_cookie_v1';
  C.authEnabledKey='xv_auth_enabled_v1';
  C.accountNameKey='xv_account_name_v1';
  C.favoriteKey='xv_local_favorites_v1';
  C.historyKey='xv_local_history_v1';
  C.maxLocalItems=100;
  C.brand='#e31b23';

  C.s=function(v){return v===undefined||v===null?'':String(v);};
  C.trim=function(v){return C.s(v).replace(/^\s+|\s+$/g,'');};
  C.clean=function(v){var s=C.s(v);if(s==='null'||s==='undefined')return'';return C.trim(s);};
  C.decode=function(v){return C.s(v).replace(/&amp;/ig,'&').replace(/&#38;/ig,'&').replace(/&quot;/ig,'"').replace(/&#39;|&#039;|&apos;/ig,"'").replace(/&#x27;/ig,"'").replace(/&nbsp;/ig,' ').replace(/&lt;/ig,'<').replace(/&gt;/ig,'>').replace(/&#(\d+);/g,function(_,n){var x=parseInt(n,10);return x?String.fromCharCode(x):_;});};
  C.strip=function(v){return C.trim(C.decode(C.s(v).replace(/<br\s*\/?\s*>/ig,'\n').replace(/<script\b[\s\S]*?<\/script>/ig,' ').replace(/<style\b[\s\S]*?<\/style>/ig,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' '));};
  C.base=function(){var b=C.trim(getItem(C.baseKey,C.defaultBase));if(!/^https?:\/\//i.test(b))b=C.defaultBase;return b.replace(/\/+$/,'');};
  C.origin=function(u){var m=C.s(u).match(/^(https?:\/\/[^\/]+)/i);return m?m[1]:C.base();};
  C.abs=function(u,base){u=C.decode(C.trim(u));base=base||C.base();if(!u)return'';u=u.replace(/\\\//g,'/');if(/^https?:\/\//i.test(u))return u;if(/^\/\//.test(u))return'https:'+u;if(/^data:/i.test(u)||/^javascript:/i.test(u)||u.charAt(0)==='#')return'';var o=C.origin(base);if(u.charAt(0)==='/')return o+u;if(u.charAt(0)==='?')return C.s(base).replace(/[?#].*$/,'')+u;return C.s(base).replace(/[?#].*$/,'').replace(/[^\/]*$/,'')+u;};
  C.q=function(v){return encodeURIComponent(C.s(v));};
  C.hash=function(s){s=C.s(s);var h=0,i;for(i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))|0;return Math.abs(h);};
  C.cacheKey=function(s){return C.cachePrefix+C.hash(s);};
  C.ruleTitle=function(){try{return MY_RULE&&MY_RULE.title?MY_RULE.title:'XVideos';}catch(e){return'XVideos';}};
  C.param=function(name,def){var u='';try{u=C.s(MY_URL);}catch(e){}var m=u.match(new RegExp('[?&]'+name+'=([^&#]*)'));if(!m)return def===undefined?'':def;try{return decodeURIComponent(m[1]);}catch(e2){return m[1];}};
  C.page=function(path,params){var a=['rule='+encodeURIComponent(C.ruleTitle()),'simple=true'];params=params||{};for(var k in params)if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&C.s(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(params[k])));return'hiker://page/'+path+'?'+a.join('&');};
  C.pageNo=function(){var p=1;try{p=parseInt(MY_PAGE||1,10)||1;}catch(e){p=parseInt(C.param('page','1'),10)||1;}return p;};
  C.queryPage=function(url,page){page=parseInt(page,10)||1;var n=Math.max(0,page-1);if(n<=0)return url;if(/[?&]p=\d+/i.test(url))return url.replace(/([?&]p=)\d+/i,'$1'+n);return url+(url.indexOf('?')>=0?'&':'?')+'p='+n;};
  C.form=function(o){var a=[];for(var k in o)if(o.hasOwnProperty(k)&&o[k]!==undefined&&o[k]!==null)a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(o[k])));return a.join('&');};

  C.authEnabled=function(){return getItem(C.authEnabledKey,'0')==='1';};
  C.savedCookie=function(){return C.authEnabled()?C.clean(getItem(C.authCookieKey,'')):'';};
  C.headers=function(ref,auth,accept){var h={'User-Agent':C.ua,'Referer':ref||C.base()+'/','Accept':accept||'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8','Accept-Language':'en-US,en;q=0.9'};var cookie=auth?C.savedCookie():'';if(cookie)h.Cookie=cookie;return h;};
  C.image=function(u,ref){u=C.abs(u,ref||C.base());if(!u)return'';return u+'@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':ref||C.base()+'/'});};
  C.videoUrl=function(u,ref){u=C.clean(u);if(!u)return'';return u+';{Referer@'+(ref||C.base()+'/')+'&&User-Agent@Mozilla/5.0}#isVideo=true#';};
  C.isBad=function(body){var s=C.s(body),l=s.toLowerCase();return s.length<120||l.indexOf('just a moment')>=0||l.indexOf('cf-chl-')>=0||l.indexOf('attention required')>=0||(l.indexOf('captcha')>=0&&s.length<8000);};
  C.fetchText=function(url,opt){opt=opt||{};var key=C.cacheKey((opt.auth?'auth:':'anon:')+url),tsKey=key+'_ts',now=new Date().getTime(),ttl=opt.ttl===undefined?3*60*1000:opt.ttl,old=getItem(key,''),ts=parseInt(getItem(tsKey,'0'),10)||0;if(!opt.force&&old&&now-ts<ttl)return old;var body='';try{body=C.s(fetch(url,{timeout:opt.timeout||12000,headers:C.headers(opt.ref||url,!!opt.auth,opt.accept)}));}catch(e){body='';}if(!C.isBad(body)){if(body.length<240000){try{setItem(key,body);setItem(tsKey,String(now));}catch(e2){}}return body;}return old||body;};
  C.fetchJson=function(url,opt){var s=C.fetchText(url,opt||{});try{return JSON.parse(s);}catch(e){return null;}};
  C.clearCache=function(){try{deleteCache();}catch(e){}return true;};

  C.attr=function(tag,name){var m=C.s(tag).match(new RegExp('(?:^|\\s)'+name+'\\s*=\\s*["\\\']([^"\\\']*)["\\\']','i'));return m?C.decode(m[1]):'';};
  C.meta=function(html,key){var s=C.s(html),k=key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),re=new RegExp('<meta[^>]+(?:property|name)=["\\\']'+k+'["\\\'][^>]+content=["\\\']([^"\\\']+)["\\\']','i'),m=s.match(re);if(!m){re=new RegExp('<meta[^>]+content=["\\\']([^"\\\']+)["\\\'][^>]+(?:property|name)=["\\\']'+k+'["\\\']','i');m=s.match(re);}return m?C.decode(m[1]):'';};
  C.imgFrom=function(raw,base){var m=C.s(raw).match(/<img\b[^>]*(?:data-src|data-original|data-lazy-src|data-thumb|data-poster|src)\s*=\s*["']([^"']+)["'][^>]*>/i);return m?C.abs(m[1],base):'';};
  C.context=function(html,index,before,after){html=C.s(html);return html.substring(Math.max(0,index-(before||500)),Math.min(html.length,index+(after||1200)));};
  C.unique=function(items,key){var out=[],seen={},i,k;for(i=0;i<items.length;i++){k=key?key(items[i]):C.s(items[i]);if(!k||seen[k])continue;seen[k]=1;out.push(items[i]);}return out;};
  C.allAnchors=function(html,base){var s=C.s(html),out=[],re=/<a\b([^>]*)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m;while((m=re.exec(s))){var href=C.abs(m[2],base||C.base());if(!href)continue;out.push({href:href,raw:m[0],text:C.strip(m[4]),title:C.attr(m[1]+' '+m[3],'title'),index:m.index});}return out;};
  C.isVideoLink=function(u){u=C.s(u);return /\/video(?:\.|-)?\d+[\/_-]/i.test(u)||/\/video\d+\//i.test(u);};
  C.videoId=function(u){var m=C.s(u).match(/\/video(?:\.|-)?(\d+)/i);return m?m[1]:'';};

  C.parseVideoCards=function(html,base){var s=C.s(html),a=C.allAnchors(s,base||C.base()),out=[],seen={},i,it,ctx,title,img,dur,views,u,id,pv;for(i=0;i<a.length;i++){it=a[i];u=it.href;if(!C.isVideoLink(u)||seen[u])continue;ctx=C.context(s,it.index,900,2200);title=C.clean(it.title||it.text);if(!title||title.length<2||title.length>220){var tm=ctx.match(/<div[^>]+class=["'][^"']*thumb-under[^"']*["'][\s\S]{0,900}?<a[^>]*>([\s\S]*?)<\/a>/i)||ctx.match(/(?:title|alt)\s*=\s*["']([^"']{2,220})["']/i);if(tm)title=C.strip(tm[1]);}
    img=C.imgFrom(ctx,u);if(!img){var im=ctx.match(/(?:data-src|data-original|src)=["']([^"']+)["']/i);if(im)img=C.abs(im[1],u);}dur='';var dm=ctx.match(/<span[^>]+class=["'][^"']*duration[^"']*["'][^>]*>([^<]+)<\/span>/i)||ctx.match(/\b(\d{1,2}:\d{2}(?::\d{2})?)\b/);if(dm)dur=C.strip(dm[1]||dm[0]);views='';var vm=ctx.match(/class=["'][^"']*metadata[^"']*["'][\s\S]{0,700}?([\d,.]+\s*[KMB]?)\s*(?:views?|vues|vistas)?/i);if(vm)views=C.strip(vm[1]);id=C.videoId(u);pv='';var pvm=ctx.match(/data-pvv=["']([^"']+)["']/i);if(pvm)pv=C.abs(pvm[1],u);if(!title)title=id?'Video #'+id:'Video';seen[u]=1;out.push({url:u,title:title,img:C.image(img,u),rawImg:img,duration:dur,views:views,preview:pv,desc:[dur,views?views+' views':''].filter(function(x){return!!x;}).join(' · ')});}return out;};

  C.searchUrl=function(q,page,opt){opt=opt||{};var u=C.base()+'/?k='+C.q(q||'');if(opt.sort)u+='&sort='+C.q(opt.sort);if(opt.datef)u+='&datef='+C.q(opt.datef);if(opt.durf)u+='&durf='+C.q(opt.durf);if(opt.quality)u+='&quality='+C.q(opt.quality);return C.queryPage(u,page||1);};
  C.searchVideos=function(q,page,opt){var u=C.searchUrl(q,page,opt),h=C.fetchText(u,{ttl:2*60*1000,auth:C.authEnabled()}),cards=C.parseVideoCards(h,u);return{url:u,cards:cards,html:h};};
  C.homeVideos=function(mode,page){var b=C.base(),u=b+'/';if(mode==='best')u=b+'/best';else if(mode==='new')u=b+'/new';else if(mode==='rated')u=b+'/?sort=rating';else if(mode==='views')u=b+'/?sort=views';u=C.queryPage(u,page||1);var h=C.fetchText(u,{ttl:3*60*1000,auth:C.authEnabled()}),cards=C.parseVideoCards(h,u);if(!cards.length&&mode!=='home'){u=C.searchUrl('',page||1,{sort:mode==='new'?'uploaddate':mode==='rated'?'rating':mode==='views'?'views':'relevance'});h=C.fetchText(u,{ttl:3*60*1000,auth:C.authEnabled()});cards=C.parseVideoCards(h,u);}return{url:u,cards:cards,html:h};};

  C.tagList=function(force){var b=C.base(),u=b+'/tags',h=C.fetchText(u,{force:!!force,ttl:60*60*1000}),a=C.allAnchors(h,u),out=[],seen={},i,it,n;for(i=0;i<a.length;i++){it=a[i];if(C.isVideoLink(it.href)||/\/(?:profiles|channels|pornstars)\//i.test(it.href))continue;if(!(/\/tags?\//i.test(it.href)||/\/c\//i.test(it.href)||/[?&]k=/.test(it.href)))continue;n=C.clean(it.text||it.title);if(!n||n.length<2||n.length>55||seen[n.toLowerCase()])continue;seen[n.toLowerCase()]=1;out.push({name:n,url:it.href});}return out.slice(0,350);};
  C.tagVideos=function(url,page){url=C.queryPage(url,page||1);var h=C.fetchText(url,{ttl:4*60*1000}),cards=C.parseVideoCards(h,url);return{url:url,cards:cards};};

  C.profileType=function(u){u=C.s(u);if(/\/pornstars\//i.test(u))return'pornstar';if(/\/channels\//i.test(u))return'channel';if(/\/profiles\//i.test(u))return'profile';return'';};
  C.parseProfiles=function(html,base,onlyType){var s=C.s(html),a=C.allAnchors(s,base||C.base()),out=[],seen={},i,it,typ,ctx,name,img,desc;for(i=0;i<a.length;i++){it=a[i];typ=C.profileType(it.href);if(!typ||(onlyType&&typ!==onlyType)||seen[it.href])continue;ctx=C.context(s,it.index,800,1600);name=C.clean(it.title||it.text);if(!name||name.length<2||name.length>90){var nm=ctx.match(/(?:title|alt)\s*=\s*["']([^"']{2,90})["']/i);name=nm?C.clean(C.decode(nm[1])):'';}img=C.imgFrom(ctx,it.href);if(!name||!img)continue;desc=typ==='pornstar'?'演员':typ==='channel'?'频道':'用户';var sm=ctx.match(/([\d,.]+\s*(?:subscribers?|videos?|views?))/i);if(sm)desc+=' · '+C.strip(sm[1]);seen[it.href]=1;out.push({url:it.href,title:name,img:C.image(img,it.href),rawImg:img,type:typ,desc:desc});}return out;};
  C.creatorList=function(kind,page,q){var b=C.base(),path=kind==='channels'?'channels':kind==='profiles'?'profiles':'pornstars',u=b+'/'+path;if(q)u+='?k='+C.q(q);u=C.queryPage(u,page||1);var h=C.fetchText(u,{ttl:5*60*1000,auth:C.authEnabled()}),type=kind==='channels'?'channel':kind==='profiles'?'profile':'pornstar',profiles=C.parseProfiles(h,u,q?'':type);return{url:u,profiles:profiles,html:h};};

  C.jsonLd=function(html){var out={},re=/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/ig,m,j;while((m=re.exec(C.s(html)))){try{j=JSON.parse(C.trim(m[1]));if(j&&typeof j==='object'){if(Object.prototype.toString.call(j)==='[object Array]'){for(var i=0;i<j.length;i++)if(j[i]&&typeof j[i]==='object')for(var k in j[i])if(j[i].hasOwnProperty(k))out[k]=j[i][k];}else for(var k2 in j)if(j.hasOwnProperty(k2))out[k2]=j[k2];}}catch(e){}}return out;};
  C.jsArg=function(html,name){var re=new RegExp('html5player\\.'+name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\(["\\\']([^"\\\']+)["\\\']\\)','i'),m=C.s(html).match(re);return m?C.decode(m[1]):'';};
  C.playSources=function(html,url){var out=[],seen={},push=function(name,u){u=C.clean(C.decode(u));if(!u||seen[u])return;seen[u]=1;out.push({name:name,url:C.abs(u,url)});};var hls=C.jsArg(html,'setVideoHLS');if(hls)push('HLS 自动',hls);var p1080=C.jsArg(html,'setVideoUrl1080p');if(p1080)push('1080P',p1080);var high=C.jsArg(html,'setVideoUrlHigh');if(high)push('高清 MP4',high);var low=C.jsArg(html,'setVideoUrlLow');if(low)push('流畅 MP4',low);var data=C.jsonLd(html),cu=data.contentUrl||data.contentURL||'';if(cu)push('原始视频',cu);return out;};
  C.expandHls=function(src,ref){if(!src||!/\.m3u8(?:$|\?)/i.test(src))return[];var h=C.fetchText(src,{force:true,ttl:0,timeout:10000,ref:ref,accept:'application/vnd.apple.mpegurl,application/x-mpegURL,*/*'});if(h.indexOf('#EXT-X-STREAM-INF')<0)return[];var lines=h.replace(/\r/g,'').split('\n'),out=[],i,info,m,name,u;for(i=0;i<lines.length;i++){if(lines[i].indexOf('#EXT-X-STREAM-INF:')!==0)continue;info=lines[i];m=info.match(/RESOLUTION=\d+x(\d+)/i);name=m?m[1]+'P':'HLS';u='';for(var j=i+1;j<lines.length;j++){if(lines[j]&&lines[j].charAt(0)!=='#'){u=C.abs(lines[j],src);break;}}if(u)out.push({name:name,url:u});}return C.unique(out,function(v){return v.url;});};
  C.authorFrom=function(html,url){var s=C.s(html),m=s.match(/<li[^>]+class=["'][^"']*main-uploader[^"']*["'][\s\S]{0,1200}?<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);if(!m)return null;var u=C.abs(m[1],url),name=C.strip(m[2]),ctx=C.context(s,m.index,400,1400),img=C.imgFrom(ctx,u);return{url:u,name:name||'上传者',img:C.image(img,u),type:C.profileType(u)||'channel'};};
  C.modelLinks=function(html,url){var a=C.allAnchors(html,url),out=[],i,n,t;for(i=0;i<a.length;i++){t=C.profileType(a[i].href);if(t!=='pornstar')continue;n=C.clean(a[i].text||a[i].title);if(!n||n.length>80)continue;out.push({name:n,url:a[i].href});}return C.unique(out,function(v){return v.url;}).slice(0,25);};
  C.keywordLinks=function(html,url){var s=C.s(html),out=[],re=/<a\b([^>]*)href=["']([^"']+)["']([^>]*)class=["'][^"']*(?:is-keyword|keyword)[^"']*["']([^>]*)>([\s\S]*?)<\/a>/ig,m;while((m=re.exec(s))){var n=C.strip(m[5]),u=C.abs(m[2],url);if(n&&u)out.push({name:n,url:u});}return C.unique(out,function(v){return v.url;}).slice(0,40);};
  C.detail=function(html,url){var d=C.jsonLd(html),title=C.decode(d.name||C.meta(html,'og:title')||'Video'),desc=C.clean(d.description||C.meta(html,'description')||''),cover=d.thumbnailUrl||C.meta(html,'og:image')||'',date=d.uploadDate||'',duration='',views='',likes='',dislikes='',commentCount='',m;title=C.clean(title.replace(/\s*[-|｜]\s*XVideos.*$/i,''));if(Object.prototype.toString.call(cover)==='[object Array]')cover=cover[0]||'';m=C.s(html).match(/<span[^>]+class=["'][^"']*duration[^"']*["'][^>]*>([^<]+)<\/span>/i);if(m)duration=C.strip(m[1]);m=C.s(html).match(/<span[^>]+class=["'][^"']*icf-eye[^"']*["'][^>]*><\/span>\s*([^<]+)/i);if(m)views=C.strip(m[1]);m=C.s(html).match(/<span[^>]+class=["'][^"']*rating-good-nbr[^"']*["'][^>]*>([^<]+)<\/span>/i);if(m)likes=C.strip(m[1]);m=C.s(html).match(/<span[^>]+class=["'][^"']*rating-bad-nbr[^"']*["'][^>]*>([^<]+)<\/span>/i);if(m)dislikes=C.strip(m[1]);m=C.s(html).match(/<button[^>]+class=["'][^"']*comments[^"']*tab-button[^"']*["'][^>]*>[\s\S]{0,260}?(\d[\d,.]*)/i);if(m)commentCount=C.strip(m[1]);var sources=C.playSources(html,url),author=C.authorFrom(html,url),models=C.modelLinks(html,url),tags=C.keywordLinks(html,url),related=C.parseVideoCards(html,url).filter(function(v){return v.url!==url;}).slice(0,20);return{title:title||'Video',desc:desc,cover:C.abs(cover,url),date:date,duration:duration,views:views,likes:likes,dislikes:dislikes,commentCount:commentCount,sources:sources,author:author,models:models,tags:tags,related:related};};
  C.resolvePlay=function(url){var h=C.fetchText(url,{force:true,ttl:0,auth:C.authEnabled(),timeout:14000}),x=C.detail(h,url),src=x.sources,out=[],i,j,variants,seen={};for(i=0;i<src.length;i++){if(src[i].name.indexOf('HLS')===0){variants=C.expandHls(src[i].url,url);for(j=0;j<variants.length;j++)if(!seen[variants[j].url]){seen[variants[j].url]=1;out.push(variants[j]);}}if(!seen[src[i].url]){seen[src[i].url]=1;out.push(src[i]);}}if(out.length===1)return C.videoUrl(out[0].url,url);if(out.length>1){var urls=[],names=[],headers=[];for(i=0;i<out.length;i++){urls.push(out[i].url);names.push(out[i].name);headers.push({'Referer':url,'User-Agent':'Mozilla/5.0'});}return JSON.stringify({urls:urls,names:names,headers:headers});}return'video://'+url;};

  C.profile=function(url){var h=C.fetchText(url,{ttl:10*60*1000,auth:C.authEnabled()}),name=C.meta(h,'og:title')||'',img=C.meta(h,'og:image')||'',desc=C.meta(h,'og:description')||'',videos=C.parseVideoCards(h,url),m;if(!name){m=C.s(h).match(/<h2[^>]*>[\s\S]{0,120}?<strong[^>]*>([^<]+)<\/strong>/i);if(m)name=C.strip(m[1]);}if(!img){m=C.s(h).match(/class=["'][^"']*profile-pic[^"']*["'][\s\S]{0,500}?<img[^>]+src=["']([^"']+)["']/i);if(m)img=C.abs(m[1],url);}if(!videos.length){var vu=url.replace(/\/+$/,'')+'/videos/best/0',vh=C.fetchText(vu,{ttl:5*60*1000,auth:C.authEnabled()});videos=C.parseVideoCards(vh,vu);}var stats=[];var ids=[['pinfo-profile-hits','浏览'],['pinfo-subscribers','订阅'],['pinfo-videos-views','播放'],['pinfo-signedup','加入'],['pinfo-lastactivity','活跃']];for(var i=0;i<ids.length;i++){m=C.s(h).match(new RegExp('id=["\\\']'+ids[i][0]+'["\\\'][\\s\\S]{0,220}?<span[^>]*>([^<]+)<\\/span>','i'));if(m)stats.push(ids[i][1]+' '+C.strip(m[1]));}return{name:C.clean(name.replace(/\s*[-|｜]\s*XVideos.*$/i,''))||'Creator',img:C.image(img,url),rawImg:img,desc:C.clean(desc),stats:stats,videos:videos};};

  C.detectAccountName=function(html){var s=C.s(html),m=s.match(/href=["']\/profiles\/([^"'\/?#]+)["'][^>]*(?:class=["'][^"']*(?:profile|user|account)[^"']*["'])?/i);return m?decodeURIComponent(m[1]):'';};
  C.syncWebCookie=function(){var cookie='';try{cookie=C.clean(getCookie(C.base()));}catch(e){cookie='';}if(!cookie)return{ok:false,message:'未读取到网页登录 Cookie。请先用 X5 打开官网并完成登录，再回来同步。'};setItem(C.authCookieKey,cookie);setItem(C.authEnabledKey,'1');var h=C.fetchText(C.base()+'/',{force:true,ttl:0,auth:true}),name=C.detectAccountName(h);if(name)setItem(C.accountNameKey,name);return{ok:true,message:name?'已同步账号：'+name:'Cookie 已同步；账号名尚未识别，但账号列表可继续验证。',name:name};};
  C.accountName=function(){return C.clean(getItem(C.accountNameKey,''));};
  C.setAccountName=function(n){n=C.clean(n);if(n)setItem(C.accountNameKey,n);return n;};
  C.logoutLocal=function(){setItem(C.authEnabledKey,'0');setItem(C.authCookieKey,'');return true;};
  C.accountReady=function(){return C.authEnabled()&&!!C.savedCookie();};
  C.accountUrl=function(kind,page){var b=C.base(),n=Math.max(0,(parseInt(page,10)||1)-1);if(kind==='history')return b+'/history/'+n;if(kind==='liked')return b+'/videos-i-like/'+n;if(kind==='watchlater')return b+'/watch-later/'+n;if(kind==='home')return C.queryPage(b+'/',page||1);return'';};
  C.accountVideos=function(kind,page){var u=C.accountUrl(kind,page);if(!u)return{url:'',cards:[],error:'未知账号列表'};var h=C.fetchText(u,{ttl:90*1000,auth:true}),cards=C.parseVideoCards(h,u);return{url:u,cards:cards,error:C.isBad(h)?'账号页返回异常或登录态失效':''};};

  C.readList=function(key){try{var a=JSON.parse(getItem(key,'[]'));return Object.prototype.toString.call(a)==='[object Array]'?a:[];}catch(e){return[];}};
  C.sanitizeItem=function(x){return{url:C.clean(x.url),title:C.clean(x.title).slice(0,180),img:C.clean(x.img).slice(0,900),rawImg:C.clean(x.rawImg).slice(0,900),desc:C.clean(x.desc).slice(0,180),time:new Date().getTime()};};
  C.writeList=function(key,a){a=(a||[]).slice(0,C.maxLocalItems);try{setItem(key,JSON.stringify(a));return true;}catch(e){try{setItem(key,JSON.stringify(a.slice(0,30)));return true;}catch(e2){return false;}}};
  C.addHistory=function(x){x=C.sanitizeItem(x);if(!x.url)return;var a=C.readList(C.historyKey),out=[x],i;for(i=0;i<a.length;i++)if(a[i].url!==x.url)out.push(a[i]);C.writeList(C.historyKey,out);};
  C.isFav=function(url){var a=C.readList(C.favoriteKey),i;for(i=0;i<a.length;i++)if(a[i].url===url)return true;return false;};
  C.toggleFav=function(x){x=C.sanitizeItem(x);var a=C.readList(C.favoriteKey),out=[],found=false,i;for(i=0;i<a.length;i++){if(a[i].url===x.url){found=true;continue;}out.push(a[i]);}if(!found)out.unshift(x);C.writeList(C.favoriteKey,out);return!found;};

  C.parseFavoriteLists=function(html,base){var a=C.allAnchors(html,base||C.base()),out=[],seen={},i,n,ctx,img;for(i=0;i<a.length;i++){if(!/\/favorite\/\d+/i.test(a[i].href)||seen[a[i].href])continue;n=C.clean(a[i].text||a[i].title);ctx=C.context(html,a[i].index,500,1100);img=C.imgFrom(ctx,a[i].href);if(!n||n.length>100)n='收藏夹';seen[a[i].href]=1;out.push({url:a[i].href,title:n,img:C.image(img,a[i].href),desc:'公开收藏夹'});}return out;};
  C.favoriteLists=function(page){var u=C.queryPage(C.base()+'/',page||1),h=C.fetchText(u,{ttl:5*60*1000,auth:C.authEnabled()}),lists=C.parseFavoriteLists(h,u);if(!lists.length&&C.accountReady()){var ah=C.fetchText(C.accountUrl('liked',1),{ttl:3*60*1000,auth:true});lists=C.parseFavoriteLists(ah,C.accountUrl('liked',1));}return{url:u,lists:lists};};
  C.favoriteDetail=function(url,page){var u=url.replace(/\/+$/,'')+'/'+Math.max(0,(parseInt(page,10)||1)-1),h=C.fetchText(u,{ttl:5*60*1000,auth:C.authEnabled()}),cards=C.parseVideoCards(h,u);return{url:u,cards:cards};};

  C.parseComments=function(html,url){var s=C.s(html),out=[],seen={},re=/<(?:div|li)[^>]+class=["'][^"']*comment[^"']*["'][^>]*>/ig,m,idx,ctx,user,text,time,img,pm,tm,dm;while((m=re.exec(s))&&out.length<80){idx=m.index;ctx=C.context(s,idx,100,2200);pm=ctx.match(/<a[^>]+href=["']([^"']*\/profiles\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);user=pm?C.strip(pm[2]):'';if(!user)continue;tm=ctx.match(/<(?:p|div|span)[^>]+class=["'][^"']*(?:comment-text|comment-body|text)[^"']*["'][^>]*>([\s\S]*?)<\/(?:p|div|span)>/i);text=tm?C.strip(tm[1]):'';if(!text||text.length<2||text.length>1200)continue;dm=ctx.match(/<(?:span|small|time)[^>]+class=["'][^"']*(?:date|time|ago)[^"']*["'][^>]*>([^<]+)</i);time=dm?C.strip(dm[1]):'';img=C.imgFrom(ctx,url);var key=user+'|'+text;if(seen[key])continue;seen[key]=1;out.push({user:user,text:text,time:time,img:C.image(img,url),url:pm?C.abs(pm[1],url):''});}return out;};

  return C;
})();


/* module: apps/video/xvideos/releases/0.1.0-test.1/runtime.js */
/* XVideos Remote Runtime 0.1.0-test.1 */
var XVideosRemoteRuntime=(function(){
  var R={version:'0.1.0-test.1',build:10101};
  var A='';
  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function icon(d,t,desc,ico,url){add(d,{title:t,desc:desc||'',pic_url:__xvIcon(ico+'.svg'),col_type:'icon_small_4',url:url,extra:{lineVisible:false}});}
  function btn(d,t,url,on){add(d,{title:(on?'● ':'')+t,col_type:'flex_button',url:url,extra:{lineVisible:false}});}
  function videoCard(c){return{title:c.title||'Video',desc:c.desc||'',pic_url:c.img||'',url:XVideosCore.page('xvideosDetail',{u:c.url}),col_type:'movie_2',extra:{id:'xv_video_'+XVideosCore.hash(c.url),lineVisible:false}};}
  function renderVideos(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,videoCard(a[i]));}
  function renderProfiles(d,a){for(var i=0;i<a.length;i++){var p=a[i];add(d,{title:p.title,desc:p.desc||'',pic_url:p.img||'',url:XVideosCore.page('xvideosProfile',{u:p.url}),col_type:'avatar',extra:{id:'xv_profile_'+XVideosCore.hash(p.url),lineVisible:false}});}}
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在官网网页打开',desc:url,col_type:'text_1',url:'web://'+url,extra:{lineVisible:false}});}
  function searchInputUrl(){return'input://'+JSON.stringify({value:'',hint:'搜索视频、演员、频道',js:"'hiker://page/xvideosSearch?rule='+encodeURIComponent('"+XVideosCore.ruleTitle()+"')+'&simple=true&q='+encodeURIComponent(input)"});}

  R.home=function(){title('XVideos');var d=[],mode=getMyVar('xv_home_mode',XVideosCore.accountReady()?'home':'best');add(d,{title:'',desc:'',pic_url:__xvIcon('banner.svg'),col_type:'pic_1_full',url:'hiker://empty',extra:{lineVisible:false}});
    icon(d,'搜索','多条件筛选','search',searchInputUrl());icon(d,'分类','标签 / 主题','categories',XVideosCore.page('xvideosCategories'));icon(d,'演员','Pornstars','creators',XVideosCore.page('xvideosCreators',{kind:'pornstars'}));icon(d,'频道','Channels','channels',XVideosCore.page('xvideosCreators',{kind:'channels'}));
    icon(d,'最佳','热门精选','best',XVideosCore.page('xvideosCatalog',{m:'best',n:'最佳视频'}));icon(d,'最新','最新上传','new',XVideosCore.page('xvideosCatalog',{m:'new',n:'最新视频'}));icon(d,'高分','评分排序','rating',XVideosCore.page('xvideosCatalog',{m:'rated',n:'高分视频'}));icon(d,XVideosCore.accountReady()?'我的':'登录','账号空间','account',XVideosCore.accountReady()?XVideosCore.page('xvideosAccount'):XVideosCore.page('xvideosLogin'));
    icon(d,'喜欢','站内点赞','favorite',XVideosCore.page('xvideosAccountList',{kind:'liked',n:'喜欢的视频'}));icon(d,'稍后看','站内 Watch Later','watchlater',XVideosCore.page('xvideosAccountList',{kind:'watchlater',n:'稍后观看'}));icon(d,'观看历史','站内 History','history',XVideosCore.page('xvideosAccountList',{kind:'history',n:'观看历史'}));icon(d,'本地收藏','本机独立','localfav',XVideosCore.page('xvideosLocalFavorites'));
    section(d,XVideosCore.accountReady()?'你的首页':'精选视频',XVideosCore.accountReady()?'已携带账号 Cookie 请求首页；内容以当前账号实际返回为准':'匿名公开内容');var r=XVideosCore.homeVideos(mode,1);renderVideos(d,r.cards,20);if(!r.cards.length)empty(d,'首页暂未解析到视频','可能是区域访问、验证页或官网 DOM 已变化。',r.url);
    section(d,'更多','用户 / 公开收藏夹 / 本地足迹 / 设置');icon(d,'用户','Profiles','profiles',XVideosCore.page('xvideosCreators',{kind:'profiles'}));icon(d,'收藏夹','公开 Favorite','playlist',XVideosCore.page('xvideosFavorites'));icon(d,'本地足迹','本机详情历史','localhistory',XVideosCore.page('xvideosLocalHistory'));icon(d,'设置','域名 / 缓存 / 更新','settings',XVideosCore.page('xvideosSettings'));setResult(d);};

  R.catalog=function(){var mode=XVideosCore.param('m','best'),name=XVideosCore.param('n','视频'),page=XVideosCore.pageNo();title(name);var d=[],r=XVideosCore.homeVideos(mode,page);if(page===1){btn(d,'最佳',XVideosCore.page('xvideosCatalog',{m:'best',n:'最佳视频'}),mode==='best');btn(d,'最新',XVideosCore.page('xvideosCatalog',{m:'new',n:'最新视频'}),mode==='new');btn(d,'最多观看',XVideosCore.page('xvideosCatalog',{m:'views',n:'最多观看'}),mode==='views');btn(d,'最高评分',XVideosCore.page('xvideosCatalog',{m:'rated',n:'最高评分'}),mode==='rated');}renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'没有解析到视频','可打开官网确认当前页面结构。',r.url);setResult(d);};

  R.categories=function(){title('分类');var d=[],a=XVideosCore.tagList(false);section(d,'标签分类',a.length?'已从官网标签页恢复 '+a.length+' 个分类':'当前官网标签页未解析成功');for(var i=0;i<a.length;i++)add(d,{title:a[i].name,col_type:'flex_button',url:XVideosCore.page('xvideosCategory',{u:a[i].url,n:a[i].name})});if(!a.length)empty(d,'分类暂不可用','Test1 不会伪造分类；请用官网页辅助确认 DOM。',XVideosCore.base()+'/tags');setResult(d);};
  R.category=function(){var u=XVideosCore.param('u',''),n=XVideosCore.param('n','分类'),page=XVideosCore.pageNo();title(n);var d=[],r=XVideosCore.tagVideos(u,page);if(page===1)add(d,{title:'← 全部分类',col_type:'scroll_button',url:XVideosCore.page('xvideosCategories')});renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'该分类暂无可识别视频','当前链接没有解析出 frame-block 视频实体。',r.url);setResult(d);};

  R.searchPage=function(){var q=XVideosCore.param('q',''),sort=XVideosCore.param('sort','relevance'),datef=XVideosCore.param('datef','all'),durf=XVideosCore.param('durf','allduration'),quality=XVideosCore.param('quality','all'),page=XVideosCore.pageNo();title(q?'搜索 · '+q:'搜索');var d=[];add(d,{title:'搜索关键词',desc:q||'点击输入',col_type:'input',url:"(function(){var q=String(input||'').trim();return 'hiker://page/xvideosSearch?rule='+encodeURIComponent('"+XVideosCore.ruleTitle()+"')+'&simple=true&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});if(!q){section(d,'筛选能力','支持相关度、上传时间、评分、时长、观看量、随机；日期、视频时长和画质也可组合过滤。');setResult(d);return;}
    section(d,'排序','');var sorts=[['相关','relevance'],['最新','uploaddate'],['评分','rating'],['时长','length'],['观看量','views'],['随机','random']],i,x;for(i=0;i<sorts.length;i++){x=sorts[i];btn(d,x[0],XVideosCore.page('xvideosSearch',{q:q,sort:x[1],datef:datef,durf:durf,quality:quality}),sort===x[1]);}
    section(d,'日期','');var dates=[['全部','all'],['近3天','today'],['本周','week'],['本月','month'],['近3月','3month'],['近6月','6month']];for(i=0;i<dates.length;i++){x=dates[i];btn(d,x[0],XVideosCore.page('xvideosSearch',{q:q,sort:sort,datef:x[1],durf:durf,quality:quality}),datef===x[1]);}
    section(d,'时长','');var ds=[['全部','allduration'],['1–3分','1-3min'],['3–10分','3-10min'],['10分+','10min_more'],['10–20分','10-20min'],['20分+','20min_more']];for(i=0;i<ds.length;i++){x=ds[i];btn(d,x[0],XVideosCore.page('xvideosSearch',{q:q,sort:sort,datef:datef,durf:x[1],quality:quality}),durf===x[1]);}
    section(d,'画质','');var qs=[['全部','all'],['720P+','hd'],['1080P+','1080P']];for(i=0;i<qs.length;i++){x=qs[i];btn(d,x[0],XVideosCore.page('xvideosSearch',{q:q,sort:sort,datef:datef,durf:durf,quality:x[1]}),quality===x[1]);}
    var r=XVideosCore.searchVideos(q,page,{sort:sort,datef:datef,durf:durf,quality:quality});section(d,'结果',r.cards.length?r.cards.length+' 项':'未识别到结果');renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'没有匹配结果','可换关键词或打开官网搜索。',r.url);setResult(d);};
  R.search=function(){var q='';try{q=String(MY_KEYWORD||'');}catch(e){q=XVideosCore.param('q','');}var page=XVideosCore.pageNo(),d=[],r=XVideosCore.searchVideos(q,page,{sort:'relevance',datef:'all',durf:'allduration',quality:'all'});renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'没有匹配结果','本次搜索未返回可识别视频。',r.url);setResult(d);};

  R.detail=function(){var u=XVideosCore.param('u',''),d=[];if(!u){empty(d,'缺少视频地址','请从列表重新进入。');setResult(d);return;}var h=XVideosCore.fetchText(u,{force:true,ttl:0,auth:XVideosCore.authEnabled(),timeout:14000});if(XVideosCore.isBad(h)){title('视频详情');empty(d,'详情加载失败','官网返回验证页、空页面或当前网络异常。',u);setResult(d);return;}var x=XVideosCore.detail(h,u);title(x.title);XVideosCore.addHistory({url:u,title:x.title,img:XVideosCore.image(x.cover,u),rawImg:x.cover,desc:[x.duration,x.views?x.views+' views':''].filter(function(v){return!!v;}).join(' · ')});add(d,{title:x.title,desc:[x.duration,x.views?x.views+' views':'',x.date].filter(function(v){return!!v;}).join(' · '),pic_url:XVideosCore.image(x.cover,u),url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    add(d,{title:'▶ 立即播放',desc:x.sources.length?x.sources.length+' 条官网媒体源；HLS 会继续展开清晰度':'未发现直链，将回退网页媒体提取',pic_url:__xvIcon('play.svg'),col_type:'text_1',url:$(u).lazyRule(function(boot,target){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();return XVideosCore.resolvePlay(target);},XVideosCore.bootstrap,u),extra:{id:'xv_play_'+XVideosCore.hash(u),lineVisible:false}});
    var fav=XVideosCore.isFav(u);add(d,{title:fav?'取消本地收藏':'加入本地收藏',desc:'独立于 XVideos 账号，仅保存在本机',pic_url:__xvIcon('localfav.svg'),col_type:'text_1',url:$(u).lazyRule(function(boot,target,tt,cv,ds){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var on=XVideosCore.toggleFav({url:target,title:tt,rawImg:cv,img:XVideosCore.image(cv,target),desc:ds});refreshPage(false);return'toast://'+(on?'已加入本地收藏':'已取消本地收藏');},XVideosCore.bootstrap,u,x.title,x.cover,[x.duration,x.views].filter(function(v){return!!v;}).join(' · ')),extra:{lineVisible:false}});
    add(d,{title:'评论'+(x.commentCount?' · '+x.commentCount:''),desc:'读取官网评论；若当前 DOM 不暴露正文则保留官网入口',pic_url:__xvIcon('comments.svg'),col_type:'text_1',url:XVideosCore.page('xvideosComments',{u:u,n:x.title}),extra:{lineVisible:false}});add(d,{title:'官网详情与互动',desc:'点赞、回复、账号写操作继续由官网页面完成',col_type:'text_1',url:'web://'+u,extra:{lineVisible:false}});
    if(x.author){section(d,'上传者','');add(d,{title:x.author.name,desc:x.author.type,pic_url:x.author.img||__xvIcon('account.svg'),col_type:'avatar',url:XVideosCore.page('xvideosProfile',{u:x.author.url}),extra:{lineVisible:false}});}if(x.models.length){section(d,'出演者','');for(var i=0;i<x.models.length;i++)add(d,{title:x.models[i].name,col_type:'flex_button',url:XVideosCore.page('xvideosProfile',{u:x.models[i].url})});}if(x.desc){section(d,'简介','');add(d,{title:x.desc,col_type:'rich_text',url:'hiker://empty'});}if(x.tags.length){section(d,'标签','');for(var j=0;j<x.tags.length;j++)add(d,{title:x.tags[j].name,col_type:'flex_button',url:XVideosCore.page('xvideosCategory',{u:x.tags[j].url,n:x.tags[j].name})});}if(x.related.length){section(d,'相关推荐','');renderVideos(d,x.related,18);}setResult(d);};

  R.comments=function(){var u=XVideosCore.param('u',''),n=XVideosCore.param('n','视频评论');title('评论');var d=[],h=XVideosCore.fetchText(u,{force:true,ttl:0,auth:XVideosCore.authEnabled()}),a=XVideosCore.parseComments(h,u);section(d,n,a.length?'已解析 '+a.length+' 条评论':'当前 HTML 未恢复到稳定评论实体');for(var i=0;i<a.length;i++){var c=a[i];add(d,{title:c.user+(c.time?' · '+c.time:''),desc:c.text,pic_url:c.img||__xvIcon('account.svg'),col_type:'avatar',url:c.url?XVideosCore.page('xvideosProfile',{u:c.url}):'hiker://empty',extra:{lineVisible:false}});}if(!a.length){add(d,{title:'Test1 评论说明',desc:'现行公开解析项目确认详情页存在 comment_count，但没有提供稳定评论列表接口；因此本版只解析官网 HTML 中真实 comment DOM，不制造伪评论。后续以实机页面为准继续适配。',col_type:'long_text',url:'hiker://empty'});add(d,{title:'打开官网评论',desc:'使用当前登录态进行查看/回复',col_type:'text_1',url:'web://'+u,extra:{lineVisible:false}});}setResult(d);};

  R.creators=function(){var kind=XVideosCore.param('kind','pornstars'),q=XVideosCore.param('q',''),page=XVideosCore.pageNo();title('创作者');var d=[];btn(d,'演员',XVideosCore.page('xvideosCreators',{kind:'pornstars'}),kind==='pornstars');btn(d,'频道',XVideosCore.page('xvideosCreators',{kind:'channels'}),kind==='channels');btn(d,'用户',XVideosCore.page('xvideosCreators',{kind:'profiles'}),kind==='profiles');add(d,{title:'搜索创作者',desc:q||'输入名字',col_type:'input',url:"(function(){var q=String(input||'').trim();return 'hiker://page/xvideosCreators?rule='+encodeURIComponent('"+XVideosCore.ruleTitle()+"')+'&simple=true&kind='+encodeURIComponent('"+kind+"')+'&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});var r=XVideosCore.creatorList(kind,page,q);renderProfiles(d,r.profiles);if(!r.profiles.length&&page===1)empty(d,'暂未识别到创作者','可从官网确认该区域结构。',r.url);setResult(d);};
  R.profile=function(){var u=XVideosCore.param('u',''),d=[];if(!u){empty(d,'缺少创作者地址','请重新进入。');setResult(d);return;}var x=XVideosCore.profile(u);title(x.name);add(d,{title:x.name,desc:x.stats.length?x.stats.join(' · '):(x.desc||XVideosCore.profileType(u)),pic_url:x.img||__xvIcon('account.svg'),col_type:'movie_1_left_pic',url:'web://'+u,extra:{lineVisible:false}});if(x.desc)add(d,{title:x.desc,col_type:'rich_text',url:'hiker://empty'});section(d,'视频',x.videos.length?x.videos.length+' 项':'未解析到视频');renderVideos(d,x.videos);if(!x.videos.length)add(d,{title:'打开官网主页',desc:u,col_type:'text_1',url:'web://'+u,extra:{lineVisible:false}});setResult(d);};

  R.login=function(){title('登录 XVideos');var d=[];section(d,'账号登录','账号会话采用 X5 官方网页 Cookie，同 Pornhub 的账号策略一样：不在规则里保存密码。');add(d,{title:'① 打开 XVideos 官网登录',desc:'在 X5 页面点击 Login 并完成官方登录',pic_url:__xvIcon('account.svg'),col_type:'text_1',url:'x5://'+XVideosCore.base()+'/',extra:{lineVisible:false}});add(d,{title:'② 同步当前登录 Cookie',desc:'完成登录后返回这里点击',col_type:'text_1',url:$(XVideosCore.base()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var r=XVideosCore.syncWebCookie();refreshPage(false);return'toast://'+r.message;},XVideosCore.bootstrap),extra:{lineVisible:false}});add(d,{title:'当前状态',desc:XVideosCore.accountReady()?('已同步'+(XVideosCore.accountName()?' · '+XVideosCore.accountName():'')):'未同步',col_type:'text_1',url:XVideosCore.accountReady()?XVideosCore.page('xvideosAccount'):'hiker://empty',extra:{lineVisible:false}});setResult(d);};
  R.account=function(){title('我的 XVideos');var d=[];section(d,XVideosCore.accountReady()?'账号已连接':'未登录',XVideosCore.accountReady()?(XVideosCore.accountName()||'Cookie 会话已保存'):'请先从登录页同步官方 Cookie');if(!XVideosCore.accountReady()){add(d,{title:'去登录',pic_url:__xvIcon('account.svg'),col_type:'text_1',url:XVideosCore.page('xvideosLogin'),extra:{lineVisible:false}});setResult(d);return;}icon(d,'首页','账号 Cookie 首页','best',XVideosCore.page('xvideosAccountList',{kind:'home',n:'账号首页'}));icon(d,'喜欢','Videos I Like','favorite',XVideosCore.page('xvideosAccountList',{kind:'liked',n:'喜欢的视频'}));icon(d,'稍后看','Watch Later','watchlater',XVideosCore.page('xvideosAccountList',{kind:'watchlater',n:'稍后观看'}));icon(d,'历史','History','history',XVideosCore.page('xvideosAccountList',{kind:'history',n:'观看历史'}));add(d,{title:'重新同步 Cookie',desc:'X5 登录状态变化后使用',col_type:'text_1',url:$(XVideosCore.base()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var r=XVideosCore.syncWebCookie();refreshPage(false);return'toast://'+r.message;},XVideosCore.bootstrap),extra:{lineVisible:false}});add(d,{title:'清除小程序账号会话',desc:'只清除本小程序保存的 Cookie，不修改官网账号',col_type:'text_1',url:$(XVideosCore.base()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();XVideosCore.logoutLocal();refreshPage(false);return'toast://已清除小程序账号会话';},XVideosCore.bootstrap),extra:{lineVisible:false}});setResult(d);};
  R.accountList=function(){var kind=XVideosCore.param('kind','history'),n=XVideosCore.param('n','账号视频'),page=XVideosCore.pageNo();title(n);var d=[];if(!XVideosCore.accountReady()){empty(d,'需要登录','请先同步 XVideos 官方 Cookie。',XVideosCore.base()+'/');setResult(d);return;}var r=kind==='home'?XVideosCore.homeVideos('home',page):XVideosCore.accountVideos(kind,page);renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'该账号列表暂未解析到视频',r.error||'账号 Cookie 可能失效，或当前列表 DOM 已变化。',r.url);setResult(d);};

  R.favorites=function(){title('公开收藏夹');var page=XVideosCore.pageNo(),d=[],r=XVideosCore.favoriteLists(page);section(d,'Favorites',r.lists.length?'识别到 '+r.lists.length+' 个公开收藏夹链接':'当前页面未发现公开收藏夹实体');for(var i=0;i<r.lists.length;i++){var x=r.lists[i];add(d,{title:x.title,desc:x.desc,pic_url:x.img||__xvIcon('playlist.svg'),col_type:'movie_2',url:XVideosCore.page('xvideosFavoriteDetail',{u:x.url,n:x.title}),extra:{lineVisible:false}});}if(!r.lists.length)empty(d,'暂无可识别收藏夹','XVideos 的公开收藏链接通常形如 /favorite/<id>/...；Test1 只展示真实发现的实体。',r.url);setResult(d);};
  R.favoriteDetail=function(){var u=XVideosCore.param('u',''),n=XVideosCore.param('n','收藏夹'),page=XVideosCore.pageNo();title(n);var d=[],r=XVideosCore.favoriteDetail(u,page);renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'收藏夹未解析到视频','请从官网打开确认当前链接是否仍公开。',r.url);setResult(d);};

  function renderLocal(d,a,none){if(!a.length){section(d,none,'暂无记录');return;}for(var i=0;i<a.length;i++){var x=a[i];add(d,{title:x.title||'Video',desc:x.desc||'',pic_url:x.img||'',col_type:'movie_2',url:XVideosCore.page('xvideosDetail',{u:x.url}),extra:{lineVisible:false}});}}
  R.localFavorites=function(){title('本地收藏');var d=[];renderLocal(d,XVideosCore.readList(XVideosCore.favoriteKey),'暂无本地收藏');setResult(d);};
  R.localHistory=function(){title('本地足迹');var d=[];renderLocal(d,XVideosCore.readList(XVideosCore.historyKey),'暂无浏览足迹');setResult(d);};

  R.settings=function(){title('XVideos 设置');var d=[];section(d,'运行信息',R.version+' · Build '+R.build+' · Test');add(d,{title:'当前站点域名',desc:XVideosCore.base(),col_type:'text_1',url:'input://'+JSON.stringify({value:XVideosCore.base(),hint:'https://www.xvideos.com',js:"var v=String(input||'').trim().replace(/\\/+$/,'');if(!/^https?:\\/\\//i.test(v))return 'toast://请输入完整 http(s) 地址';setItem('"+XVideosCore.baseKey+"',v);refreshPage(false);return 'toast://已保存域名';"}),extra:{lineVisible:false}});add(d,{title:'清理页面缓存',desc:'不清账号 Cookie / 本地收藏 / 本地足迹',col_type:'text_1',url:$(XVideosCore.base()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();XVideosCore.clearCache();return'toast://缓存已清理';},XVideosCore.bootstrap),extra:{lineVisible:false}});add(d,{title:'检查远程更新',desc:'当前 Test 通道',col_type:'text_1',url:$(XVideosCore.base()).lazyRule(function(boot){return 'toast://请在「我的规则仓库」统一检查、更新或回退 XVideos';},XVideosCore.bootstrap),extra:{lineVisible:false}});add(d,{title:'安装/切换更新',desc:'由 Remote Manager 预加载并验证 release',col_type:'text_1',url:$(XVideosCore.base()).lazyRule(function(boot){return 'toast://请在「我的规则仓库」统一检查、更新或回退 XVideos';},XVideosCore.bootstrap),extra:{lineVisible:false}});add(d,{title:'回退上一版',desc:'仅在存在 previous release 时有效',col_type:'text_1',url:$(XVideosCore.base()).lazyRule(function(boot){return 'toast://请在「我的规则仓库」统一检查、更新或回退 XVideos';},XVideosCore.bootstrap),extra:{lineVisible:false}});section(d,'Test1 验收重点','首页与搜索视频卡、分类、详情封面与标题、HLS/MP4 播放、X5 登录 Cookie、喜欢/稍后看/历史、演员/频道页、评论页。');setResult(d);};

  R.module=function(){return{home:R.home,catalog:R.catalog,categories:R.categories,category:R.category,searchPage:R.searchPage,search:R.search,detail:R.detail,comments:R.comments,creators:R.creators,profile:R.profile,login:R.login,account:R.account,accountList:R.accountList,favorites:R.favorites,favoriteDetail:R.favoriteDetail,localFavorites:R.localFavorites,localHistory:R.localHistory,settings:R.settings};};
  return R;
})();


/* module: apps/video/xvideos/releases/0.1.0-test.2/core_patch.js */
/* XVideos Core Patch 0.1.0-test.2 - current video URL/frame-block parser */
(function(){
  if(typeof XVideosCore==='undefined')throw new Error('XVideosCore missing before Test2 patch');
  var C=XVideosCore;
  C.version='0.1.0-test.2';
  C.build=10102;

  /* Current XVideos video paths are not numeric-only. Examples can use video.<opaque token>/slug. */
  C.isVideoLink=function(u){
    u=C.clean(u);
    if(!u)return false;
    var p=u.replace(/^https?:\/\/[^\/]+/i,'').split(/[?#]/)[0];
    if(/^\/videos(?:-|\/|$)/i.test(p))return false;
    return /^\/video(?:[.\-_]?[A-Za-z0-9]+)(?:\/|$)/i.test(p);
  };
  C.videoId=function(u){
    var p=C.s(u).replace(/^https?:\/\/[^\/]+/i,'').split(/[?#]/)[0];
    var m=p.match(/^\/video(?:[.\-_]?)([A-Za-z0-9]+)/i);
    return m?m[1]:'';
  };

  function titleFromChunk(chunk,href){
    var a=C.allAnchors(chunk,href),i,n;
    for(i=0;i<a.length;i++){
      if(a[i].href===href){
        n=C.clean(a[i].title||a[i].text);
        if(n&&n.length>1&&n.length<240)return n;
      }
    }
    var m=chunk.match(/<div[^>]+class=["'][^"']*thumb-under[^"']*["'][^>]*>[\s\S]{0,1400}?<a[^>]*>([\s\S]*?)<\/a>/i)
      ||chunk.match(/(?:title|alt)\s*=\s*["']([^"']{2,240})["']/i);
    return m?C.strip(m[1]):'';
  }
  function viewsFromChunk(chunk){
    var m=chunk.match(/<p[^>]+class=["'][^"']*metadata[^"']*["'][^>]*>([\s\S]*?)<\/p>/i),x=m?C.strip(m[1]):'';
    if(!x)return'';
    var v=x.match(/([\d,.]+\s*[KMB]?)\s*(?:views?|vues|vistas|visualizaciones)?/i);
    return v?C.strip(v[1]):'';
  }
  function cardFromChunk(chunk,base){
    var a=C.allAnchors(chunk,base),href='',i;
    for(i=0;i<a.length;i++)if(C.isVideoLink(a[i].href)){href=a[i].href;break;}
    if(!href)return null;
    var title=titleFromChunk(chunk,href)||'Video',img=C.imgFrom(chunk,href),dur='',views=viewsFromChunk(chunk),pv='',id='';
    var dm=chunk.match(/<span[^>]+class=["'][^"']*duration[^"']*["'][^>]*>([^<]+)<\/span>/i)||chunk.match(/\b(\d{1,2}:\d{2}(?::\d{2})?)\b/);
    if(dm)dur=C.strip(dm[1]||dm[0]);
    var pvm=chunk.match(/data-pvv=["']([^"']+)["']/i);if(pvm)pv=C.abs(pvm[1],href);
    var im=chunk.match(/data-videoid=["']([^"']+)["']/i);id=im?C.clean(im[1]):C.videoId(href);
    return{url:href,title:title,img:C.image(img,href),rawImg:img,duration:dur,views:views,preview:pv,videoId:id,desc:[dur,views?views+' views':''].filter(function(x){return!!x;}).join(' · ')};
  }

  C.parseVideoCards=function(html,base){
    var s=C.s(html),out=[],seen={},starts=[],re=/<div\b[^>]*class=["'][^"']*\bframe-block\b[^"']*["'][^>]*>/ig,m,i,end,chunk,c;
    while((m=re.exec(s)))starts.push(m.index);
    for(i=0;i<starts.length;i++){
      end=i+1<starts.length?starts[i+1]:Math.min(s.length,starts[i]+9000);
      chunk=s.substring(starts[i],end);
      c=cardFromChunk(chunk,base||C.base());
      if(c&&c.url&&!seen[c.url]){seen[c.url]=1;out.push(c);}
    }
    if(out.length)return out;

    /* Fallback for layouts where frame-block is absent but video links are still present. */
    var a=C.allAnchors(s,base||C.base()),it,ctx;
    for(i=0;i<a.length;i++){
      it=a[i];if(!C.isVideoLink(it.href)||seen[it.href])continue;
      ctx=C.context(s,it.index,900,2600);c=cardFromChunk(ctx,it.href);
      if(!c)c={url:it.href,title:C.clean(it.title||it.text)||'Video',img:'',rawImg:'',duration:'',views:'',preview:'',videoId:C.videoId(it.href),desc:''};
      c.url=it.href;
      if(!c.title||c.title==='Video')c.title=C.clean(it.title||it.text)||c.title;
      if(!c.img){var raw=C.imgFrom(ctx,it.href);c.rawImg=raw;c.img=C.image(raw,it.href);}
      seen[it.href]=1;out.push(c);
    }
    return out;
  };
})();


/* module: apps/video/xvideos/releases/0.1.0-test.2/runtime_patch.js */
/* XVideos Runtime Patch 0.1.0-test.2 */
(function(){
  if(typeof XVideosRemoteRuntime==='undefined')throw new Error('XVideosRemoteRuntime missing before Test2 patch');
  XVideosRemoteRuntime.version='0.1.0-test.2';
  XVideosRemoteRuntime.build=10102;
})();


/* module: apps/video/xvideos/releases/0.1.0-test.3/core_product_patch.js */
/* XVideos Core Product Patch 0.1.0-test.3 */
(function(){
  if(typeof XVideosCore==='undefined')throw new Error('XVideosCore missing before Test3 patch');
  var C=XVideosCore;
  C.version='0.1.0-test.3';
  C.build=10103;
  C.bootstrap='';
  C.searchHistoryKey='xv_search_history_v3';
  C.maxSearchHistory=20;

  C.searchHistory=function(){
    var a=[];try{a=JSON.parse(getItem(C.searchHistoryKey,'[]'));}catch(e){a=[];}
    return Object.prototype.toString.call(a)==='[object Array]'?a:[];
  };
  C.recordSearch=function(q){
    q=C.clean(q);if(!q)return;
    var a=C.searchHistory(),out=[q],i;
    for(i=0;i<a.length;i++)if(C.clean(a[i]).toLowerCase()!==q.toLowerCase())out.push(C.clean(a[i]));
    try{setItem(C.searchHistoryKey,JSON.stringify(out.slice(0,C.maxSearchHistory)));}catch(e){}
  };
  C.clearSearchHistory=function(){try{setItem(C.searchHistoryKey,'[]');}catch(e){}return true;};
  C.removeSearchHistory=function(q){
    q=C.clean(q).toLowerCase();var a=C.searchHistory(),out=[],i;
    for(i=0;i<a.length;i++)if(C.clean(a[i]).toLowerCase()!==q)out.push(a[i]);
    try{setItem(C.searchHistoryKey,JSON.stringify(out));}catch(e){}return true;
  };

  C.cleanTagName=function(v){
    var s=C.clean(v),m=s.match(/^(.*?)(?:\s+([\d][\d,. ]*))$/);
    if(m&&m[1]&&/[A-Za-z]/.test(m[1]))s=C.trim(m[1]);
    return s.replace(/\s+/g,' ');
  };
  C.tagList=function(force){
    var b=C.base(),u=b+'/tags',h=C.fetchText(u,{force:!!force,ttl:60*60*1000}),a=C.allAnchors(h,u),out=[],seen={},i,it,raw,n,count,m,path,letter;
    for(i=0;i<a.length;i++){
      it=a[i];path=C.s(it.href).replace(/^https?:\/\/[^\/]+/i,'');
      if(C.isVideoLink(it.href)||/\/(?:profiles|channels|pornstars)\//i.test(path))continue;
      if(!(/\/tags?\//i.test(path)||/\/c\//i.test(path)||/[?&]k=/.test(it.href)))continue;
      raw=C.clean(it.text||it.title);n=C.cleanTagName(raw);
      if(!n||n.length<2||n.length>58)continue;
      m=raw.match(/\s([\d][\d,. ]*)$/);count=m?C.trim(m[1]):'';
      if(seen[n.toLowerCase()])continue;seen[n.toLowerCase()]=1;
      letter=/^[A-Za-z]/.test(n)?n.charAt(0).toUpperCase():'#';
      out.push({name:n,rawName:raw,count:count,url:it.href,letter:letter});
    }
    return out.slice(0,500);
  };

  C._creatorCountries={china:1,japan:1,usa:1,'united states':1,france:1,germany:1,spain:1,italy:1,brazil:1,russia:1,uk:1,'united kingdom':1,canada:1,korea:1,india:1,thai:1,thailand:1,mexico:1,colombia:1,argentina:1,australia:1,asia:1,europe:1,latina:1};
  C._creatorReserved={tags:1,channels:1,pornstars:1,profiles:1,video:1,videos:1,best:1,new:1,history:1,'videos-i-like':1,'watch-later':1,login:1,account:1,search:1,gay:1,straight:1};
  C.creatorPathKind=function(u){
    var p=C.s(u).replace(/^https?:\/\/[^\/]+/i,'').split(/[?#]/)[0].replace(/^\/+|\/+$/g,''),parts=p?p.split('/'):[];
    if(!parts.length)return'';
    if(parts[0]==='channels'&&parts.length>1)return'channel';
    if(parts[0]==='profiles'&&parts.length>1)return'profile';
    if(parts[0]==='pornstars'&&parts.length>1)return'pornstar';
    if(parts.length===1&&!C._creatorReserved[parts[0].toLowerCase()])return'creator';
    return'';
  };
  C.profileType=function(u){return C.creatorPathKind(u);};

  C.parseCreatorCards=function(html,base,expected){
    var s=C.s(html),a=C.allAnchors(s,base||C.base()),out=[],regions=[],seen={},seenR={},i,it,kind,ctx,name,img,desc,sm,path,slug;
    for(i=0;i<a.length;i++){
      it=a[i];kind=C.creatorPathKind(it.href);if(!kind)continue;
      path=C.s(it.href).replace(/^https?:\/\/[^\/]+/i,'').split(/[?#]/)[0];
      name=C.clean(it.title||it.text);
      ctx=C.context(s,it.index,450,1500);
      if(!name||name.length<2||name.length>100){
        var nm=ctx.match(/(?:title|alt)\s*=\s*["']([^"']{2,100})["']/i);name=nm?C.clean(C.decode(nm[1])):'';
      }
      if(!name)continue;
      slug=path.replace(/^\/+|\/+$/g,'').split('/').pop().toLowerCase();
      if(kind==='pornstar'&&(C._creatorCountries[name.toLowerCase()]||C._creatorCountries[slug])){
        if(!seenR[it.href]){seenR[it.href]=1;regions.push({name:name,url:it.href});}
        continue;
      }
      if(expected==='channels'&&kind!=='channel'&&kind!=='creator')continue;
      if(expected==='profiles'&&kind!=='profile'&&kind!=='creator')continue;
      if(kind==='creator'&&!/(videos?|subscribers?|profile|pornstar)/i.test(ctx))continue;
      img=C.imgFrom(it.raw,it.href)||C.imgFrom(ctx,it.href);
      if(!img)continue;
      if(seen[it.href])continue;
      desc=expected==='channels'?'频道':expected==='profiles'?'用户':'演员';
      sm=ctx.match(/([\d,.]+\s*[KMB]?)\s*(videos?|subscribers?|views?)/i);
      if(sm)desc+=' · '+C.strip(sm[1]+' '+sm[2]);
      seen[it.href]=1;out.push({url:it.href,title:name,img:C.image(img,it.href),rawImg:img,type:kind,desc:desc});
    }
    return{profiles:out.slice(0,120),regions:regions.slice(0,60)};
  };
  C.creatorList=function(kind,page,q,urlOverride){
    var b=C.base(),path=kind==='channels'?'channels':kind==='profiles'?'profiles':'pornstars',u=urlOverride||b+'/'+path;
    if(q&&!urlOverride)u+=(u.indexOf('?')>=0?'&':'?')+'k='+C.q(q);
    u=C.queryPage(u,page||1);
    var h=C.fetchText(u,{ttl:4*60*1000,auth:C.authEnabled()}),x=C.parseCreatorCards(h,u,kind);
    if(q){var k=C.clean(q).toLowerCase();x.profiles=x.profiles.filter(function(v){return C.clean(v.title).toLowerCase().indexOf(k)>=0;});}
    return{url:u,profiles:x.profiles,regions:x.regions,html:h};
  };

  C.modelLinks=function(html,url){
    var s=C.s(html),out=[],seen={},re=/<li\b[^>]*class=["'][^"']*\bmodel\b[^"']*["'][^>]*>/ig,m,start,chunk,a,i,n;
    while((m=re.exec(s))&&out.length<30){
      start=m.index;chunk=s.substring(start,Math.min(s.length,start+1200));a=C.allAnchors(chunk,url);
      for(i=0;i<a.length;i++){
        if(!C.creatorPathKind(a[i].href))continue;n=C.clean(a[i].text||a[i].title);
        if(!n||n.length>90||seen[a[i].href])continue;seen[a[i].href]=1;out.push({name:n,url:a[i].href});break;
      }
    }
    if(out.length)return out;
    var aa=C.allAnchors(s,url),t;
    for(i=0;i<aa.length&&out.length<25;i++){t=C.creatorPathKind(aa[i].href);if(!t)continue;n=C.clean(aa[i].text||aa[i].title);if(!n||n.length>80||seen[aa[i].href])continue;if(/model|pornstar/i.test(C.context(s,aa[i].index,200,500))){seen[aa[i].href]=1;out.push({name:n,url:aa[i].href});}}
    return out;
  };

  C.authorFrom=function(html,url){
    var s=C.s(html),m=s.match(/<li[^>]+class=["'][^"']*main-uploader[^"']*["'][\s\S]{0,1500}?<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
    if(!m)return null;
    var u=C.abs(m[1],url),raw=C.strip(m[2]),name=raw.replace(/\s+[\d,.]+\s*[KMB]?\s*$/i,''),ctx=C.context(s,m.index,300,1500),img=C.imgFrom(ctx,u),subs='';
    var sm=raw.match(/([\d,.]+\s*[KMB]?)\s*$/i);if(sm)subs=sm[1];
    return{url:u,name:name||raw||'上传者',img:C.image(img,u),type:C.creatorPathKind(u)||'channel',subs:subs};
  };

  C.fetchProfilePayload=function(url,ttl){
    var key=C.cacheKey('profile-payload:'+url),tsKey=key+'_ts',now=new Date().getTime(),old=getItem(key,''),ts=parseInt(getItem(tsKey,'0'),10)||0;
    if(old&&now-ts<(ttl||180000))return old;
    var h=C.headers(url,C.authEnabled(),'application/json, text/plain, */*');h['X-Requested-With']='XMLHttpRequest';var body='';
    try{body=C.s(fetch(url,{timeout:12000,headers:h}));}catch(e){body='';}
    if(body){try{if(body.length<240000){setItem(key,body);setItem(tsKey,String(now));}}catch(e2){}return body;}return old||'';
  };
  C.profilePayloadVideos=function(body,base){
    body=C.s(body);var cards=C.parseVideoCards(body,base);if(cards.length)return{cards:cards,total:0};
    var j=null;try{j=JSON.parse(body);}catch(e){j=null;}if(!j)return{cards:[],total:0};
    var total=parseInt(j.nb_videos||j.total||j.count||0,10)||0,out=[],seen={};
    function pushObj(o){
      if(!o||typeof o!=='object')return;var u=C.abs(o.url||o.video_url||o.link||o.href||o.page_url||'',base);if(!C.isVideoLink(u)||seen[u])return;
      var img=C.abs(o.thumbnail_url||o.thumbnail||o.thumb||o.image||o.img||'',u),dur=C.clean(o.length||o.duration||o.duration_str||''),views=C.clean(o.views||o.view_count||'');
      seen[u]=1;out.push({url:u,title:C.clean(o.title||o.name||'Video'),rawImg:img,img:C.image(img,u),duration:dur,views:views,preview:C.abs(o.preview_video_url||o.preview||'',u),desc:[dur,views?views+' views':''].filter(function(x){return!!x;}).join(' · ')});
    }
    function walk(v,depth){
      if(depth>5||v===null||v===undefined)return;
      if(typeof v==='string'){if(v.indexOf('frame-block')>=0){var a=C.parseVideoCards(v,base);for(var z=0;z<a.length;z++)if(!seen[a[z].url]){seen[a[z].url]=1;out.push(a[z]);}}return;}
      if(Object.prototype.toString.call(v)==='[object Array]'){for(var i=0;i<v.length;i++){pushObj(v[i]);walk(v[i],depth+1);}return;}
      if(typeof v==='object'){pushObj(v);for(var k in v)if(v.hasOwnProperty(k))walk(v[k],depth+1);}
    }
    walk(j,0);return{cards:out,total:total};
  };
  C.profileVideos=function(url,page){
    var p=Math.max(0,(parseInt(page,10)||1)-1),u=C.s(url).replace(/\/+$/,'')+'/videos/best/'+p,body=C.fetchProfilePayload(u,150000),x=C.profilePayloadVideos(body,u);
    return{url:u,cards:x.cards,total:x.total,raw:body};
  };
  C.profile=function(url,page){
    var h=C.fetchText(url,{ttl:10*60*1000,auth:C.authEnabled()}),name=C.meta(h,'og:title')||'',img=C.meta(h,'og:image')||'',desc=C.meta(h,'og:description')||'',m;
    if(!name){m=C.s(h).match(/<h2[^>]*>[\s\S]{0,160}?<strong[^>]*>([^<]+)<\/strong>/i);if(m)name=C.strip(m[1]);}
    if(!img){m=C.s(h).match(/class=["'][^"']*profile-pic[^"']*["'][\s\S]{0,700}?<img[^>]+src=["']([^"']+)["']/i);if(m)img=C.abs(m[1],url);}
    var stats=[],ids=[['pinfo-profile-hits','浏览'],['pinfo-subscribers','订阅'],['pinfo-videos-views','播放'],['pinfo-signedup','加入'],['pinfo-lastactivity','活跃']];
    for(var i=0;i<ids.length;i++){m=C.s(h).match(new RegExp('id=["\\\']'+ids[i][0]+'["\\\'][\\s\\S]{0,260}?<span[^>]*>([^<]+)<\\/span>','i'));if(m)stats.push({name:ids[i][1],value:C.strip(m[1])});}
    var pv=C.profileVideos(url,page||1);if(pv.total)stats.unshift({name:'视频',value:String(pv.total)});
    return{name:C.clean(name.replace(/\s*[-|｜]\s*XVideos.*$/i,''))||'Creator',img:C.image(img,url),rawImg:img,desc:C.clean(desc),stats:stats,videos:pv.cards,totalVideos:pv.total,videoUrl:pv.url};
  };

  C.qualityScore=function(name,url){
    var s=(C.s(name)+' '+C.s(url)).toLowerCase(),m=s.match(/(?:^|[^\d])(2160|1440|1080|720|480|360|240)p?/);if(m)return parseInt(m[1],10);
    if(s.indexOf('4k')>=0)return 2160;if(s.indexOf('2k')>=0)return 1440;if(s.indexOf('high')>=0||s.indexOf('高清')>=0)return 720;if(s.indexOf('low')>=0||s.indexOf('流畅')>=0)return 360;if(s.indexOf('original')>=0||s.indexOf('原始')>=0)return 500;return 400;
  };
  C.resolveKnownSources=function(sources,ref){
    sources=sources||[];var out=[],seen={},i,j,src,vars,hasVariants=false;
    function push(name,u){u=C.clean(u);if(!u||seen[u])return;seen[u]=1;out.push({name:name||'视频',url:u,score:C.qualityScore(name,u)});}
    for(i=0;i<sources.length;i++){
      src=sources[i];if(!src||!src.url)continue;
      if(/\.m3u8(?:$|\?)/i.test(src.url)||/hls/i.test(C.s(src.name))){vars=C.expandHls(src.url,ref);if(vars.length){hasVariants=true;for(j=0;j<vars.length;j++)push(vars[j].name,vars[j].url);}}
    }
    for(i=0;i<sources.length;i++){
      src=sources[i];if(!src||!src.url)continue;
      if(hasVariants&&(/\.m3u8(?:$|\?)/i.test(src.url)||/hls/i.test(C.s(src.name))))continue;
      push(src.name,src.url);
    }
    out.sort(function(a,b){return b.score-a.score;});
    if(!out.length)return'video://'+ref;
    if(out.length===1)return C.videoUrl(out[0].url,ref);
    var urls=[],names=[],headers=[];for(i=0;i<out.length;i++){urls.push(out[i].url);names.push(out[i].name);headers.push({'Referer':ref,'User-Agent':'Mozilla/5.0'});}return JSON.stringify({urls:urls,names:names,headers:headers});
  };
  C.resolvePlay=function(url){
    var h=C.fetchText(url,{force:true,ttl:0,auth:C.authEnabled(),timeout:14000}),x=C.detail(h,url);return C.resolveKnownSources(x.sources,url);
  };
})();


/* module: apps/video/xvideos/releases/0.1.0-test.3/ui_product_patch.js */
/* XVideos UI/Product Patch 0.1.0-test.3 */
(function(){
  if(typeof XVideosRemoteRuntime==='undefined'||typeof XVideosCore==='undefined')throw new Error('XVideos Test3 runtime preflight failed');
  var R=XVideosRemoteRuntime,C=XVideosCore;
  var A='';
  R.version='0.1.0-test.3';R.build=10103;

  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function divider(d){add(d,{col_type:'line'});}
  function smallIcon(d,t,desc,ico,url){add(d,{title:t,desc:desc||'',pic_url:__xvIcon(ico+'.svg'),col_type:'icon_small_4',url:url,extra:{lineVisible:false}});}
  function action(d,t,ico,url){add(d,{title:t,pic_url:__xvIcon(ico+'.svg'),col_type:'icon_small_4',url:url,extra:{lineVisible:false}});}
  function stat(d,t,v,ico){add(d,{title:t,desc:v||'—',pic_url:__xvIcon(ico+'.svg'),col_type:'icon_small_4',url:'hiker://empty',extra:{lineVisible:false}});}
  function btn(d,t,url,on){add(d,{title:(on?'● ':'')+t,col_type:'flex_button',url:url,extra:{lineVisible:false}});}
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在官网打开',desc:url,col_type:'text_center_1',url:'web://'+url,extra:{lineVisible:false}});}
  function videoCard(c){return{title:c.title||'Video',desc:c.desc||'',pic_url:c.img||'',url:C.page('xvideosDetail',{u:c.url}),col_type:'movie_2',extra:{id:'xv3_video_'+C.hash(c.url),lineVisible:false}};}
  function renderVideos(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,videoCard(a[i]));}
  function renderProfiles(d,a){for(var i=0;i<a.length;i++){var p=a[i];add(d,{title:p.title,desc:p.desc||'',pic_url:p.img||__xvIcon('account.svg'),url:C.page('xvideosProfile',{u:p.url}),col_type:'avatar',extra:{id:'xv3_profile_'+C.hash(p.url),lineVisible:false}});}}
  function queryRoute(q,sort,datef,durf,quality){return C.page('xvideosSearch',{q:q||'',sort:sort||'relevance',datef:datef||'all',durf:durf||'allduration',quality:quality||'all'});}

  R.home=function(){
    title('XVideos');var d=[],ready=C.accountReady(),mode=getMyVar('xv_home_mode3',ready?'home':'best');
    add(d,{title:'',desc:'',pic_url:__xvIcon('banner.svg'),col_type:'pic_1_full',url:'hiker://empty',extra:{lineVisible:false}});
    smallIcon(d,'搜索','独立搜索中心','search',C.page('xvideosSearch'));
    smallIcon(d,'分类','热门 + A-Z 标签','categories',C.page('xvideosCategories'));
    smallIcon(d,'演员','Pornstars','creators',C.page('xvideosCreators',{kind:'pornstars'}));
    smallIcon(d,'频道','Channels','channels',C.page('xvideosCreators',{kind:'channels'}));
    smallIcon(d,'喜欢','站内点赞','favorite',ready?C.page('xvideosAccountList',{kind:'liked',n:'喜欢的视频'}):C.page('xvideosLogin'));
    smallIcon(d,'稍后看','Watch Later','watchlater',ready?C.page('xvideosAccountList',{kind:'watchlater',n:'稍后观看'}):C.page('xvideosLogin'));
    smallIcon(d,'观看历史','站内 History','history',ready?C.page('xvideosAccountList',{kind:'history',n:'观看历史'}):C.page('xvideosLogin'));
    smallIcon(d,ready?'我的':'登录','账号空间','account',ready?C.page('xvideosAccount'):C.page('xvideosLogin'));
    btn(d,'最佳',$('#noLoading#').lazyRule(function(){putMyVar('xv_home_mode3','best');refreshPage(false);return'hiker://empty';}),mode==='best');
    btn(d,'最新',$('#noLoading#').lazyRule(function(){putMyVar('xv_home_mode3','new');refreshPage(false);return'hiker://empty';}),mode==='new');
    btn(d,'高分',$('#noLoading#').lazyRule(function(){putMyVar('xv_home_mode3','rated');refreshPage(false);return'hiker://empty';}),mode==='rated');
    btn(d,'最多观看',$('#noLoading#').lazyRule(function(){putMyVar('xv_home_mode3','views');refreshPage(false);return'hiker://empty';}),mode==='views');
    var r=C.homeVideos(mode,1);section(d,'视频',r.cards.length?('当前 '+r.cards.length+' 项'):'当前没有可展示内容');renderVideos(d,r.cards,24);
    if(!r.cards.length)empty(d,'首页暂未解析到视频','可切换排序或打开官网检查当前页面。',r.url);
    divider(d);section(d,'更多','本机工具与设置');smallIcon(d,'本地收藏','本机独立','localfav',C.page('xvideosLocalFavorites'));smallIcon(d,'本地足迹','浏览记录','localhistory',C.page('xvideosLocalHistory'));smallIcon(d,'用户','Profiles','profiles',C.page('xvideosCreators',{kind:'profiles'}));smallIcon(d,'设置','域名 / 更新','settings',C.page('xvideosSettings'));setResult(d);
  };

  R.searchPage=function(){
    var q=C.param('q',''),sort=C.param('sort','relevance'),datef=C.param('datef','all'),durf=C.param('durf','allduration'),quality=C.param('quality','all'),page=C.pageNo(),d=[],i,x;
    title('搜索');if(q)C.recordSearch(q);
    add(d,{title:'搜索视频',desc:q||'输入关键词',pic_url:__xvIcon('search.svg'),col_type:'input',url:"(function(){var q=String(input||'').trim();return '"+C.page('xvideosSearch')+"&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});
    if(page===1){
      var hs=C.searchHistory();if(hs.length){section(d,'搜索历史','点击直接搜索');for(i=0;i<hs.length;i++)add(d,{title:hs[i],col_type:'scroll_button',url:queryRoute(hs[i],'relevance','all','allduration','all'),extra:{lineVisible:false}});add(d,{title:'清空搜索历史',pic_url:__xvIcon('history.svg'),col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(){XVideosCore.clearSearchHistory();refreshPage(false);return'toast://搜索历史已清空';}),extra:{lineVisible:false}});}
    }
    if(!q){section(d,'搜索说明','输入关键词后可继续组合排序、日期、时长和画质筛选。');setResult(d);return;}
    section(d,'排序','');var sorts=[['相关','relevance'],['最新','uploaddate'],['评分','rating'],['时长','length'],['观看量','views'],['随机','random']];for(i=0;i<sorts.length;i++){x=sorts[i];btn(d,x[0],queryRoute(q,x[1],datef,durf,quality),sort===x[1]);}
    section(d,'日期','');var dates=[['全部','all'],['近3天','today'],['本周','week'],['本月','month'],['近3月','3month'],['近6月','6month']];for(i=0;i<dates.length;i++){x=dates[i];btn(d,x[0],queryRoute(q,sort,x[1],durf,quality),datef===x[1]);}
    section(d,'时长','');var ds=[['全部','allduration'],['1–3分','1-3min'],['3–10分','3-10min'],['10分+','10min_more'],['10–20分','10-20min'],['20分+','20min_more']];for(i=0;i<ds.length;i++){x=ds[i];btn(d,x[0],queryRoute(q,sort,datef,x[1],quality),durf===x[1]);}
    section(d,'画质','');var qs=[['全部','all'],['720P+','hd'],['1080P+','1080P']];for(i=0;i<qs.length;i++){x=qs[i];btn(d,x[0],queryRoute(q,sort,datef,durf,x[1]),quality===x[1]);}
    var r=C.searchVideos(q,page,{sort:sort,datef:datef,durf:durf,quality:quality});section(d,'搜索结果',r.cards.length?('当前页 '+r.cards.length+' 项'):'没有匹配结果');renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'没有匹配结果','可换关键词或放宽筛选。',r.url);setResult(d);
  };

  R.categories=function(){
    title('分类');var d=[],q=C.clean(C.param('q','')),all=C.tagList(false),i,t,letter=getMyVar('xv_tag_letter3','ALL'),shown=[],popularNames=['Asian','Amateur','Anal','Big Ass','Big Tits','Blonde','Brunette','Creampie','Cumshot','Lesbian','Mature','Milf','Redhead','Solo','Teen','Interracial','Latina','Indian','Japanese','Massage','POV','Threesome','1080p'],popular=[],map={};
    add(d,{title:'搜索分类',desc:q||'输入标签名',pic_url:__xvIcon('categories.svg'),col_type:'input',url:"(function(){var q=String(input||'').trim();return '"+C.page('xvideosCategories')+"&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});
    for(i=0;i<all.length;i++)map[all[i].name.toLowerCase()]=all[i];
    if(q){var k=q.toLowerCase();for(i=0;i<all.length;i++)if(all[i].name.toLowerCase().indexOf(k)>=0)shown.push(all[i]);section(d,'匹配分类',shown.length+' 项');for(i=0;i<shown.length;i++)add(d,{title:shown[i].name,col_type:'flex_button',url:C.page('xvideosCategory',{u:shown[i].url,n:shown[i].name}),extra:{lineVisible:false}});setResult(d);return;}
    section(d,'热门分类','来自官网标签集合');for(i=0;i<popularNames.length;i++){t=map[popularNames[i].toLowerCase()];if(t)popular.push(t);}for(i=0;i<popular.length;i++)add(d,{title:popular[i].name,col_type:'flex_button',url:C.page('xvideosCategory',{u:popular[i].url,n:popular[i].name}),extra:{lineVisible:false}});
    section(d,'全部标签','共 '+all.length+' 个 · 按首字母收纳');var letters=['ALL','#','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];for(i=0;i<letters.length;i++){(function(l){add(d,{title:(letter===l?'● ':'')+(l==='ALL'?'全部':l),col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(v){putMyVar('xv_tag_letter3',v);refreshPage(false);return'hiker://empty';},l),extra:{lineVisible:false}});})(letters[i]);}
    for(i=0;i<all.length;i++)if(letter==='ALL'||all[i].letter===letter)shown.push(all[i]);section(d,letter==='ALL'?'全部分类':(letter==='#'?'其它':letter+' 开头'),shown.length+' 项');for(i=0;i<shown.length;i++)add(d,{title:shown[i].name,col_type:'flex_button',url:C.page('xvideosCategory',{u:shown[i].url,n:shown[i].name}),extra:{lineVisible:false}});setResult(d);
  };

  R.creators=function(){
    var kind=C.param('kind','pornstars'),q=C.clean(C.param('q','')),group=C.param('u',''),groupName=C.param('n',''),page=C.pageNo(),d=[];title(groupName||'创作者');
    if(!group){btn(d,'演员',C.page('xvideosCreators',{kind:'pornstars'}),kind==='pornstars');btn(d,'频道',C.page('xvideosCreators',{kind:'channels'}),kind==='channels');btn(d,'用户',C.page('xvideosCreators',{kind:'profiles'}),kind==='profiles');add(d,{title:'搜索创作者',desc:q||'输入名字',pic_url:__xvIcon('creators.svg'),col_type:'input',url:"(function(){var q=String(input||'').trim();return '"+C.page('xvideosCreators',{kind:kind})+"&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});}
    var r=C.creatorList(kind,page,q,group||'');if(r.regions.length&&!group){section(d,'地区入口','地区不是演员本体，单独收纳');for(var i=0;i<r.regions.length;i++)add(d,{title:r.regions[i].name,col_type:'flex_button',url:C.page('xvideosCreators',{kind:kind,u:r.regions[i].url,n:r.regions[i].name}),extra:{lineVisible:false}});}section(d,group?(groupName||'创作者'):(kind==='channels'?'频道':kind==='profiles'?'用户':'演员'),r.profiles.length?('当前页 '+r.profiles.length+' 项'):'当前页未识别到实体');renderProfiles(d,r.profiles);if(!r.profiles.length&&page===1)empty(d,'暂未识别到创作者','当前页面可能仍有需要适配的新卡片结构。',r.url);setResult(d);
  };

  R.profile=function(){
    var u=C.param('u',''),page=C.pageNo(),d=[];if(!u){empty(d,'缺少创作者地址','请重新进入。');setResult(d);return;}var x=C.profile(u,page);title(x.name);
    add(d,{title:x.name,desc:x.desc||'XVideos 创作者',pic_url:x.img||__xvIcon('account.svg'),col_type:'movie_1_left_pic',url:'web://'+u,extra:{lineVisible:false}});
    var stats=x.stats||[],m={};for(var i=0;i<stats.length;i++)m[stats[i].name]=stats[i].value;stat(d,'视频',m['视频']||String(x.videos.length),'videos');stat(d,'浏览',m['浏览']||'—','views');stat(d,'订阅',m['订阅']||'—','favorite');stat(d,'播放',m['播放']||'—','play');
    if(x.desc){section(d,'简介','');add(d,{title:x.desc,col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});}section(d,'视频',x.totalVideos?('共 '+x.totalVideos+' 个 · 当前页 '+x.videos.length+' 个'):('当前页 '+x.videos.length+' 个'));renderVideos(d,x.videos);if(!x.videos.length)empty(d,'该主页暂未解析到视频','已切换到 /videos/best/<page> 的真实账号视频载荷解析。',x.videoUrl||u);divider(d);action(d,'官网主页','globe','web://'+u);setResult(d);
  };

  R.detail=function(){
    var u=C.param('u',''),d=[];if(!u){empty(d,'缺少视频地址','请从列表重新进入。');setResult(d);return;}var h=C.fetchText(u,{force:true,ttl:0,auth:C.authEnabled(),timeout:14000});if(C.isBad(h)){title('视频详情');empty(d,'详情加载失败','官网返回异常页面。',u);setResult(d);return;}var x=C.detail(h,u);title(x.title);var cover=C.image(x.cover,u),meta=[x.duration,x.views?x.views+' views':'',x.date].filter(function(v){return!!v;}).join(' · ');C.addHistory({url:u,title:x.title,img:cover,rawImg:x.cover,desc:meta});
    add(d,{title:x.title,desc:meta,pic_url:cover,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    var sourcePayload=JSON.stringify(x.sources||[]),playDesc=x.sources.length?('默认最高画质 · '+x.sources.length+' 组官网媒体源'):'未发现结构化直链 · 使用网页媒体提取';
    add(d,{title:'▶ 立即播放',desc:playDesc,col_type:'text_center_1',url:x.sources.length?$(sourcePayload).lazyRule(function(boot,payload,ref){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var a=[];try{a=JSON.parse(payload);}catch(e){}return XVideosCore.resolveKnownSources(a,ref);},C.bootstrap,sourcePayload,u):'video://'+u,extra:{id:'xv3_play_'+C.hash(u),lineVisible:false,blockRules:['.jpg','.jpeg','.png','.gif','.webp','banner','advert','doubleclick','googleads'],videoRules:['.m3u8','.mp4','m3u8','mp4'],videoExcludeRules:['advert','promo','banner','?ad='],cacheM3u8:true}});divider(d);
    stat(d,'时长',x.duration||'—','videos');stat(d,'观看',x.views||'—','views');stat(d,'点赞',x.likes||'—','rating');stat(d,'评论',x.commentCount||'0','comments');
    if(x.author){section(d,'上传者',x.author.subs?('订阅 '+x.author.subs):'');add(d,{title:x.author.name,desc:x.author.type||'creator',pic_url:x.author.img||__xvIcon('account.svg'),col_type:'avatar',url:C.page('xvideosProfile',{u:x.author.url}),extra:{lineVisible:false}});}if(x.models.length){section(d,'出演者','');for(var i=0;i<x.models.length;i++)add(d,{title:x.models[i].name,col_type:'flex_button',url:C.page('xvideosProfile',{u:x.models[i].url}),extra:{lineVisible:false}});}if(x.desc){section(d,'简介','');add(d,{title:x.desc,col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});}if(x.tags.length){section(d,'标签','');for(var j=0;j<x.tags.length;j++)add(d,{title:x.tags[j].name,col_type:'flex_button',url:C.page('xvideosCategory',{u:x.tags[j].url,n:x.tags[j].name}),extra:{lineVisible:false}});}if(x.related.length){section(d,'相关推荐','');renderVideos(d,x.related,18);}divider(d);
    var fav=C.isFav(u);action(d,fav?'取消收藏':'本地收藏','localfav',$(u).lazyRule(function(boot,target,tt,cv,ds){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var on=XVideosCore.toggleFav({url:target,title:tt,rawImg:cv,img:XVideosCore.image(cv,target),desc:ds});refreshPage(false);return'toast://'+(on?'已加入本地收藏':'已取消本地收藏');},C.bootstrap,u,x.title,x.cover,meta));action(d,'评论','comments',C.page('xvideosComments',{u:u,n:x.title}));action(d,'官网','globe','web://'+u);action(d,'上传者','account',x.author?C.page('xvideosProfile',{u:x.author.url}):'hiker://empty');setResult(d);
  };

  R.comments=function(){
    var u=C.param('u',''),n=C.param('n','视频评论');title('评论');var d=[],h=C.fetchText(u,{force:true,ttl:0,auth:C.authEnabled()}),a=C.parseComments(h,u);add(d,{title:n,desc:a.length?('已解析 '+a.length+' 条评论'):'当前页面未恢复到评论正文',pic_url:__xvIcon('comments.svg'),col_type:'avatar',url:'hiker://empty',extra:{lineVisible:false}});for(var i=0;i<a.length;i++){var c=a[i];add(d,{title:c.user+(c.time?' · '+c.time:''),desc:c.text,pic_url:c.img||__xvIcon('account.svg'),col_type:'avatar',url:c.url?C.page('xvideosProfile',{u:c.url}):'hiker://empty',extra:{lineVisible:false}});}if(!a.length)empty(d,'评论正文暂未解析','评论数量已经能识别，正文继续按实机 DOM 适配。',u);divider(d);action(d,'官网评论','globe','web://'+u);setResult(d);
  };

  R.module=function(){return R;};
})();


/* module: apps/video/xvideos/releases/0.1.0-test.3/route_patch.js */
/* XVideos Test3 generic route patch */
(function(){
  if(typeof XVideosCore==='undefined'||typeof XVideosRemoteRuntime==='undefined')throw new Error('XVideos route preflight failed');
  var C=XVideosCore,R=XVideosRemoteRuntime;
  C.page=function(path,params){
    var a=['rule='+encodeURIComponent(C.ruleTitle()),'simple=true','view='+encodeURIComponent(C.s(path||''))],k;params=params||{};
    for(k in params)if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&C.s(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(params[k])));
    return'hiker://page/xvideosRoute?'+a.join('&');
  };
  R.route=function(){
    var v=C.param('view',''),m={
      xvideos:R.home,xvideosCatalog:R.catalog,xvideosCategories:R.categories,xvideosCategory:R.category,xvideosSearch:R.searchPage,
      xvideosDetail:R.detail,xvideosComments:R.comments,xvideosCreators:R.creators,xvideosProfile:R.profile,xvideosLogin:R.login,
      xvideosAccount:R.account,xvideosAccountList:R.accountList,xvideosFavorites:R.favorites,xvideosFavoriteDetail:R.favoriteDetail,
      xvideosLocalFavorites:R.localFavorites,xvideosLocalHistory:R.localHistory,xvideosSettings:R.settings
    };
    return (m[v]||R.home)();
  };
  R.module=function(){return R;};
})();


/* module: apps/video/xvideos/releases/0.1.0-test.4/core_account_patch.js */
/* XVideos Account/Pagination Core Patch 0.1.0-test.4 */
(function(){
  if(typeof XVideosCore==='undefined')throw new Error('XVideosCore missing before Test4 account patch');
  var C=XVideosCore;
  C.version='0.1.0-test.4';
  C.build=10104;
  C.bootstrap='';
  C.authSessionKey='xv_auth_session_v4';

  C.liveCookie=function(){
    var cookie='';
    try{cookie=C.clean(getCookie(C.base()));}catch(e){cookie='';}
    return cookie;
  };
  C.activeCookie=function(){
    if(!C.authEnabled())return'';
    return C.liveCookie()||C.clean(getItem(C.authCookieKey,''));
  };
  C.savedCookie=function(){return C.activeCookie();};
  C.authFingerprint=function(cookie){
    cookie=C.clean(cookie===undefined?C.activeCookie():cookie);
    if(!cookie)return'anon';
    return 's'+C.hash(cookie+'|'+cookie.length)+'l'+cookie.length;
  };
  C.headers=function(ref,auth,accept){
    var h={'User-Agent':C.ua,'Referer':ref||C.base()+'/','Accept':accept||'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8','Accept-Language':'en-US,en;q=0.9'};
    var cookie=auth?C.activeCookie():'';
    if(cookie)h.Cookie=cookie;
    return h;
  };
  C.fetchText=function(url,opt){
    opt=opt||{};
    var auth=!!opt.auth,cookie=auth?C.activeCookie():'',scope=auth?('auth:'+C.authFingerprint(cookie)+':'):'anon:';
    var key=C.cacheKey(scope+url),tsKey=key+'_ts',now=new Date().getTime(),ttl=opt.ttl===undefined?3*60*1000:opt.ttl;
    var old=getItem(key,''),ts=parseInt(getItem(tsKey,'0'),10)||0;
    if(!opt.force&&old&&now-ts<ttl)return old;
    var body='';
    try{body=C.s(fetch(url,{timeout:opt.timeout||12000,headers:C.headers(opt.ref||url,auth,opt.accept)}));}catch(e){body='';}
    if(!C.isBad(body)){
      if(body.length<240000){try{setItem(key,body);setItem(tsKey,String(now));}catch(e2){}}
      return body;
    }
    return old||body;
  };

  C.detectAccountName=function(html){
    var s=C.s(html),patterns=[
      /<(?:a|span|div)[^>]+class=["'][^"']*(?:account|current-user|user-profile|profile-name)[^"']*["'][^>]*>[\s\S]{0,600}?href=["']\/profiles\/([^"'\/?#]+)["']/i,
      /href=["']\/profiles\/([^"'\/?#]+)["'][^>]*>[\s\S]{0,200}?<(?:span|strong)[^>]+class=["'][^"']*(?:name|user)[^"']*["']/i
    ],m,i;
    for(i=0;i<patterns.length;i++){m=s.match(patterns[i]);if(m&&m[1]){try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}}
    return'';
  };
  C.syncWebCookie=function(){
    var cookie=C.liveCookie();
    if(!cookie)return{ok:false,message:'未读取到 X5 登录 Cookie。请先在登录页用 X5 完成官网登录，再回来同步。'};
    setItem(C.authCookieKey,cookie);setItem(C.authEnabledKey,'1');setItem(C.accountNameKey,'');setItem(C.authSessionKey,C.authFingerprint(cookie));
    var h=C.fetchText(C.base()+'/',{force:true,ttl:0,auth:true,timeout:14000}),name=C.detectAccountName(h);
    if(name)setItem(C.accountNameKey,name);
    return{ok:true,message:name?('已同步当前 X5 会话：'+name):'当前 X5 Cookie 已同步。请进入喜欢/稍后看/历史核对账号私有内容。',name:name,fingerprint:C.authFingerprint(cookie)};
  };
  C.logoutLocal=function(){
    setItem(C.authEnabledKey,'0');setItem(C.authCookieKey,'');setItem(C.accountNameKey,'');setItem(C.authSessionKey,'');return true;
  };
  C.accountReady=function(){return C.authEnabled()&&!!C.activeCookie();};

  C.mainVideoRegion=function(html){
    var s=C.s(html),best='',bestCount=0,re=/<(?:div|section)\b[^>]*class=["'][^"']*(?:mozaique|video-list|videos-list|content-videos)[^"']*["'][^>]*>/ig,m,start,chunk,count;
    while((m=re.exec(s))){start=m.index;chunk=s.substring(start,Math.min(s.length,start+180000));count=(chunk.match(/class=["'][^"']*frame-block/ig)||[]).length;if(count>bestCount){bestCount=count;best=chunk;}}
    return bestCount?best:s;
  };
  C.accountVideos=function(kind,page){
    var u=C.accountUrl(kind,page);if(!u)return{url:'',cards:[],error:'未知账号列表'};
    var h=C.fetchText(u,{ttl:60*1000,auth:true}),region=C.mainVideoRegion(h),cards=C.parseVideoCards(region,u);
    return{url:u,cards:cards,error:C.isBad(h)?'账号页返回异常或登录态失效':'',session:C.authFingerprint()};
  };

  var oldComments=C.parseComments;
  C.parseComments=function(html,url){
    var s=C.s(html),out=[],seen={},re=/<(?:div|li|article)[^>]+class=["'][^"']*(?:comment|comments-item)[^"']*["'][^>]*>/ig,m,idx,ctx,a,i,user,text,time,img,key,tm,dm,nm;
    while((m=re.exec(s))&&out.length<100){
      idx=m.index;ctx=C.context(s,idx,100,2800);a=C.allAnchors(ctx,url);user='';
      for(i=0;i<a.length;i++)if(C.creatorPathKind&&C.creatorPathKind(a[i].href)){user=C.clean(a[i].text||a[i].title);if(user)break;}
      if(!user){nm=ctx.match(/<(?:span|strong|div)[^>]+class=["'][^"']*(?:comment-user|user-name|username|name)[^"']*["'][^>]*>([\s\S]*?)<\/(?:span|strong|div)>/i);if(nm)user=C.strip(nm[1]);}
      tm=ctx.match(/<(?:p|div|span)[^>]+class=["'][^"']*(?:comment-text|comment-body|comment-content|text)[^"']*["'][^>]*>([\s\S]*?)<\/(?:p|div|span)>/i);text=tm?C.strip(tm[1]):'';
      dm=ctx.match(/<(?:span|small|time)[^>]+class=["'][^"']*(?:date|time|ago)[^"']*["'][^>]*>([^<]+)</i);time=dm?C.strip(dm[1]):'';
      if(!user||!text||text.length<2||text.length>1600)continue;
      key=user+'|'+text;if(seen[key])continue;seen[key]=1;img=C.imgFrom(ctx,url);
      out.push({user:user,text:text,time:time,img:C.image(img,url),url:(a&&a.length&&C.creatorPathKind)?(function(){for(var z=0;z<a.length;z++)if(C.creatorPathKind(a[z].href))return a[z].href;return'';})():''});
    }
    if(out.length)return out;
    return oldComments?oldComments(html,url):[];
  };
})();


/* module: apps/video/xvideos/releases/0.1.0-test.4/ui_account_patch.js */
/* XVideos Product/Account UI Patch 0.1.0-test.4 */
(function(){
  if(typeof XVideosRemoteRuntime==='undefined'||typeof XVideosCore==='undefined')throw new Error('XVideos Test4 UI preflight failed');
  var R=XVideosRemoteRuntime,C=XVideosCore,A='';
  R.version='0.1.0-test.4';R.build=10104;
  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function divider(d){add(d,{col_type:'line'});}
  function icon(d,t,desc,ico,url){add(d,{title:t,desc:desc||'',pic_url:__xvIcon(ico+'.svg'),col_type:'icon_small_4',url:url,extra:{lineVisible:false}});}
  function action(d,t,desc,ico,url){add(d,{title:t,desc:desc||'',pic_url:__xvIcon(ico+'.svg'),col_type:'text_1',url:url,extra:{lineVisible:false}});}
  function btn(d,t,url,on){add(d,{title:(on?'● ':'')+t,col_type:'flex_button',url:url,extra:{lineVisible:false}});}
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在官网打开',desc:url,col_type:'text_center_1',url:'web://'+url,extra:{lineVisible:false}});}
  function card(c){return{title:c.title||'Video',desc:c.desc||'',pic_url:c.img||'',url:C.page('xvideosDetail',{u:c.url}),col_type:'movie_2',extra:{id:'xv4_video_'+C.hash(c.url),lineVisible:false}};}
  function videos(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,card(a[i]));}

  R.home=function(){
    title('XVideos');var d=[],ready=C.accountReady(),page=C.pageNo(),mode=getMyVar('xv_home_mode4',ready?'home':'best');
    if(page===1){
      add(d,{title:'',desc:'',pic_url:__xvIcon('banner.svg'),col_type:'pic_1_full',url:'hiker://empty',extra:{lineVisible:false}});
      icon(d,'搜索','独立搜索中心','search',C.page('xvideosSearch'));icon(d,'分类','热门 + A-Z','categories',C.page('xvideosCategories'));icon(d,'演员','创作者目录','creators',C.page('xvideosCreators',{kind:'pornstars'}));icon(d,'频道','Channels','channels',C.page('xvideosCreators',{kind:'channels'}));
      icon(d,'喜欢','站内私有列表','favorite',ready?C.page('xvideosAccountList',{kind:'liked',n:'喜欢的视频'}):C.page('xvideosLogin'));icon(d,'稍后看','Watch Later','watchlater',ready?C.page('xvideosAccountList',{kind:'watchlater',n:'稍后观看'}):C.page('xvideosLogin'));icon(d,'观看历史','站内 History','history',ready?C.page('xvideosAccountList',{kind:'history',n:'观看历史'}):C.page('xvideosLogin'));icon(d,ready?'我的':'登录','X5 官方会话','account',ready?C.page('xvideosAccount'):C.page('xvideosLogin'));
      if(ready)btn(d,'推荐',$('#noLoading#').lazyRule(function(){putMyVar('xv_home_mode4','home');refreshPage(false);return'hiker://empty';}),mode==='home');
      btn(d,'最佳',$('#noLoading#').lazyRule(function(){putMyVar('xv_home_mode4','best');refreshPage(false);return'hiker://empty';}),mode==='best');btn(d,'最新',$('#noLoading#').lazyRule(function(){putMyVar('xv_home_mode4','new');refreshPage(false);return'hiker://empty';}),mode==='new');btn(d,'高分',$('#noLoading#').lazyRule(function(){putMyVar('xv_home_mode4','rated');refreshPage(false);return'hiker://empty';}),mode==='rated');btn(d,'最多观看',$('#noLoading#').lazyRule(function(){putMyVar('xv_home_mode4','views');refreshPage(false);return'hiker://empty';}),mode==='views');
      section(d,ready?'视频流 · 当前 X5 会话':'视频流',ready?'推荐/私有页面按当前会话隔离缓存':'公开内容');
    }
    var r=C.homeVideos(mode,page);videos(d,r.cards,28);if(!r.cards.length&&page===1)empty(d,'首页暂未解析到视频','可切换排序或打开官网检查当前页面。',r.url);
    if(page===1){divider(d);section(d,'更多','本机工具与设置');icon(d,'本地收藏','本机独立','localfav',C.page('xvideosLocalFavorites'));icon(d,'本地足迹','浏览记录','localhistory',C.page('xvideosLocalHistory'));icon(d,'用户','Profiles','profiles',C.page('xvideosCreators',{kind:'profiles'}));icon(d,'设置','账号 / 域名 / 更新','settings',C.page('xvideosSettings'));}
    setResult(d);
  };

  R.login=function(){
    title('登录 XVideos');var d=[],ready=C.accountReady();section(d,'官方账号会话','网页登录与原生请求统一使用海阔 X5 Cookie 容器；不保存密码。');
    action(d,'① 打开 XVideos 官网登录','在 X5 页面完成官网登录','account','x5://'+C.base()+'/');
    action(d,'② 同步当前 X5 会话','登录完成后返回这里点击','refresh',$(C.base()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var r=XVideosCore.syncWebCookie();refreshPage(false);return'toast://'+r.message;},C.bootstrap));
    section(d,'当前状态',ready?('已连接'+(C.accountName()?' · '+C.accountName():'')+' · '+C.authFingerprint()):'未同步');
    if(ready)action(d,'进入我的账号','核对喜欢 / 稍后看 / 历史是否与官网一致','account',C.page('xvideosAccount'));
    setResult(d);
  };

  R.account=function(){
    title('我的 XVideos');var d=[],ready=C.accountReady();section(d,ready?'账号会话已连接':'未登录',ready?((C.accountName()||'当前 X5 会话')+' · '+C.authFingerprint()):'请先从登录页同步官方 Cookie');
    if(!ready){action(d,'去登录','使用 X5 官方登录','account',C.page('xvideosLogin'));setResult(d);return;}
    icon(d,'推荐','账号 Cookie 首页','best',C.page('xvideosAccountList',{kind:'home',n:'账号首页'}));icon(d,'喜欢','Videos I Like','favorite',C.page('xvideosAccountList',{kind:'liked',n:'喜欢的视频'}));icon(d,'稍后看','Watch Later','watchlater',C.page('xvideosAccountList',{kind:'watchlater',n:'稍后观看'}));icon(d,'历史','History','history',C.page('xvideosAccountList',{kind:'history',n:'观看历史'}));
    action(d,'重新同步当前 X5 会话','切换官网账号后必须重新同步','refresh',$(C.base()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var r=XVideosCore.syncWebCookie();refreshPage(false);return'toast://'+r.message;},C.bootstrap));
    action(d,'清除小程序账号会话','仅清本程序保存状态，不删除官网浏览器 Cookie','account',$(C.base()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();XVideosCore.logoutLocal();refreshPage(false);return'toast://已清除小程序账号会话';},C.bootstrap));
    setResult(d);
  };

  R.accountList=function(){
    var kind=C.param('kind','history'),n=C.param('n','账号视频'),page=C.pageNo();title(n);var d=[];
    if(!C.accountReady()){empty(d,'需要登录','请先同步 XVideos 官方 X5 Cookie。',C.base()+'/');setResult(d);return;}
    if(page===1)section(d,n,(C.accountName()?C.accountName()+' · ':'')+'会话 '+C.authFingerprint());
    var r=kind==='home'?C.homeVideos('home',page):C.accountVideos(kind,page);videos(d,r.cards);
    if(!r.cards.length&&page===1)empty(d,'该账号列表暂未解析到视频',r.error||'请先到官网核对当前账号与列表内容，再重新同步会话。',r.url);
    setResult(d);
  };

  function localList(key,name,none){title(name);var d=[],a=C.readList(key);if(a.length){for(var i=0;i<a.length;i++)add(d,card(a[i]));divider(d);action(d,'清空'+name,'只删除本机记录','history',$(key).lazyRule(function(boot,k){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();XVideosCore.writeList(k,[]);refreshPage(false);return'toast://已清空';},C.bootstrap,key));}else section(d,none,'暂无记录');setResult(d);}
  R.localFavorites=function(){localList(C.favoriteKey,'本地收藏','暂无本地收藏');};
  R.localHistory=function(){localList(C.historyKey,'本地足迹','暂无浏览足迹');};

  R.settings=function(){
    title('XVideos 设置');var d=[];section(d,'运行信息',R.version+' · Build '+R.build+' · Test');section(d,'账号隔离',C.accountReady()?('当前会话 '+C.authFingerprint()+'；私有缓存已按会话隔离'):'未启用账号会话');
    add(d,{title:'当前站点域名',desc:C.base(),col_type:'text_1',url:'input://'+JSON.stringify({value:C.base(),hint:'https://www.xvideos.com',js:"var v=String(input||'').trim().replace(/\\/+$/,'');if(!/^https?:\\/\\//i.test(v))return 'toast://请输入完整 http(s) 地址';setItem('"+C.baseKey+"',v);refreshPage(false);return 'toast://已保存域名';"}),extra:{lineVisible:false}});
    action(d,'清理页面缓存','不清账号 Cookie / 本地收藏 / 本地足迹','refresh',$(C.base()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();XVideosCore.clearCache();return'toast://缓存已清理';},C.bootstrap));
    action(d,'检查远程更新','当前 Test 通道','settings',$(C.base()).lazyRule(function(boot){return 'toast://请在「我的规则仓库」统一检查、更新或回退 XVideos';},C.bootstrap));
    action(d,'安装/切换更新','Remote Manager 预加载并验证 Release','settings',$(C.base()).lazyRule(function(boot){return 'toast://请在「我的规则仓库」统一检查、更新或回退 XVideos';},C.bootstrap));
    action(d,'回退上一版','上一版为 Test3 / Build10103','history',$(C.base()).lazyRule(function(boot){return 'toast://请在「我的规则仓库」统一检查、更新或回退 XVideos';},C.bootstrap));
    section(d,'Test4 实机重点','首页连续翻页；登录后“推荐”态；切换账号后喜欢/稍后看/历史是否与官网一致；评论正文；本地收藏/足迹清空；Test3 的搜索、分类、创作者、详情和最高画质不得回退。');setResult(d);
  };
})();


/* module: apps/video/xvideos/releases/0.1.0-test.5/core_rescue_patch.js */
/* XVideos Core Rescue/Product Patch 0.1.0-test.5 */
(function(){
  if(typeof XVideosCore==='undefined')throw new Error('XVideosCore missing before Test5 rescue patch');
  var C=XVideosCore;
  var ROOT='';
  var S={};
  C.version='0.1.0-test.5';C.build=10105;C.bootstrap='';

  S.ACCOUNT_FILE='xvideos_t5_account.json';
  S.FAVORITES_FILE='xvideos_t5_favorites.json';
  S.HISTORY_FILE='xvideos_t5_history.json';
  S.SEARCH_FILE='xvideos_t5_search_history.json';
  S.BASE_FILE='xvideos_t5_base.txt';
  S.COMMENT_DIAG='xvideos_t5_comment_diag.txt';
  S.MEM={};S.MEM_TS={};S.PROFILE_MEM={};S.PROFILE_TS={};
  S.str=function(v){return v===undefined||v===null?'':String(v);};
  S.readText=function(name,def){var s='';try{s=S.str(readFile(name));}catch(e){}return s||def||'';};
  S.writeText=function(name,text){try{saveFile(name,S.str(text));return true;}catch(e){return false;}};
  S.readJson=function(name,def){var s=S.readText(name,'');if(!s)return def;try{return JSON.parse(s);}catch(e){return def;}};
  S.writeJson=function(name,obj,max){var s='';try{s=JSON.stringify(obj);}catch(e){return false;}if(max&&s.length>max)return false;return S.writeText(name,s);};
  S.safeRemove=function(key){
    if(!key)return false;
    try{if(typeof clearItem==='function'){clearItem(key);return true;}}catch(e){}
    try{if(typeof removeItem==='function'){removeItem(key);return true;}}catch(e2){}
    return false;
  };
  S.slim=function(x){x=x||{};var img=S.str(x.img||''),raw=S.str(x.rawImg||'');if(/^data:/i.test(img)||img.length>1400)img='';if(/^data:/i.test(raw)||raw.length>1400)raw='';return{url:S.str(x.url||'').slice(0,1600),title:C.clean(x.title||'Video').slice(0,180),img:img,rawImg:raw,desc:C.clean(x.desc||'').slice(0,220),time:Number(x.time||new Date().getTime())};};
  S.fileForList=function(key){return key===C.favoriteKey?S.FAVORITES_FILE:S.HISTORY_FILE;};

  var oldDecode=C.decode;
  C.decode=function(v){
    var s=oldDecode?oldDecode(v):S.str(v),map={lbrack:'[',rbrack:']',period:'.',comma:',',colon:':',semi:';',sol:'/',bsol:'\\',quest:'?',excl:'!',num:'#',equals:'=',plus:'+',minus:'-',ndash:'–',mdash:'—',hellip:'…',laquo:'«',raquo:'»',lsquo:'‘',rsquo:'’',ldquo:'“',rdquo:'”',middot:'·'};
    s=s.replace(/&#x([0-9a-f]+);/ig,function(_,h){var n=parseInt(h,16);return n?String.fromCharCode(n):_;});
    return s.replace(/&([a-z][a-z0-9]+);/ig,function(_,n){n=String(n).toLowerCase();return map.hasOwnProperty(n)?map[n]:_;});
  };

  C.base=function(){var b=C.trim(S.readText(S.BASE_FILE,''));if(!b){try{b=C.trim(getItem(C.baseKey,C.defaultBase));}catch(e){b=C.defaultBase;}}if(!/^https?:\/\//i.test(b))b=C.defaultBase;return b.replace(/\/+$/,'');};
  C.saveBase=function(v){v=C.trim(v).replace(/\/+$/,'');if(!/^https?:\/\//i.test(v))return false;return S.writeText(S.BASE_FILE,v);};
  C.loginUrl=function(){return C.base()+'/account';};
  C.liveCookie=function(){
    var urls=[C.loginUrl(),C.base()+'/',C.base()],best='',i,x;
    for(i=0;i<urls.length;i++){try{x=C.clean(getCookie(urls[i]));}catch(e){x='';}if(x.length>best.length)best=x;}
    return best;
  };
  C.authFingerprint=function(cookie){cookie=C.clean(cookie===undefined?C.liveCookie():cookie);if(!cookie)return'anon';return's'+C.hash(cookie+'|'+cookie.length)+'l'+cookie.length;};
  C.accountState=function(){var o=S.readJson(S.ACCOUNT_FILE,{});return o&&typeof o==='object'?o:{};};
  C.accountName=function(){return C.clean(C.accountState().name||'');};
  C.authEnabled=function(){var st=C.accountState();return st.enabled===true&&!!C.liveCookie();};
  C.activeCookie=function(){return C.authEnabled()?C.liveCookie():'';};
  C.savedCookie=function(){return C.activeCookie();};
  C.accountReady=function(){return C.authEnabled()&&!!C.activeCookie();};
  C.headers=function(ref,auth,accept){var h={'User-Agent':C.ua,'Referer':ref||C.base()+'/','Accept':accept||'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8','Accept-Language':'zh-CN,zh;q=0.9,en;q=0.7'};var ck=auth?C.liveCookie():'';if(ck)h.Cookie=ck;return h;};

  S.cleanupUrl=function(url){var fp=C.authFingerprint(C.liveCookie()),keys=[C.cacheKey('anon:'+url),C.cacheKey('auth:'+url),C.cacheKey('auth:'+fp+':'+url),C.cacheKey('profile-payload:'+url)],i;for(i=0;i<keys.length;i++){S.safeRemove(keys[i]);S.safeRemove(keys[i]+'_ts');}};
  S.cleanupKnown=function(){
    var b=C.base(),urls=[b+'/',b+'/tags',b+'/best',b+'/new',b+'/pornstars',b+'/channels',b+'/profiles',b+'/account',b+'/history/0',b+'/videos-i-like/0',b+'/watch-later/0'],i,a,k;
    for(i=0;i<urls.length;i++)S.cleanupUrl(urls[i]);
    try{a=JSON.parse(getItem(C.historyKey,'[]'));}catch(e){a=[];}if(Object.prototype.toString.call(a)==='[object Array]')for(i=0;i<a.length&&i<100;i++)if(a[i]&&a[i].url)S.cleanupUrl(a[i].url);
    try{a=JSON.parse(getItem(C.favoriteKey,'[]'));}catch(e2){a=[];}if(Object.prototype.toString.call(a)==='[object Array]')for(i=0;i<a.length&&i<100;i++)if(a[i]&&a[i].url)S.cleanupUrl(a[i].url);
    var legacy=[C.authCookieKey,C.authEnabledKey,C.accountNameKey,'xv_auth_session_v4','hc_remote_state_xvideos-test'];for(k=0;k<legacy.length;k++)S.safeRemove(legacy[k]);
  };

  C.fetchText=function(url,opt){
    opt=opt||{};url=C.clean(url);var auth=!!opt.auth,scope=auth?('auth:'+C.authFingerprint()+':'):'anon:',key=scope+url,now=new Date().getTime(),ttl=opt.ttl===undefined?180000:opt.ttl,old=S.MEM[key]||'',ts=Number(S.MEM_TS[key]||0),body='',h;
    if(!opt.force&&old&&now-ts<ttl)return old;
    S.cleanupUrl(url);
    try{h=C.headers(opt.ref||url,auth,opt.accept);if(opt.xhr)h['X-Requested-With']='XMLHttpRequest';body=S.str(fetch(url,{timeout:opt.timeout||12000,headers:h}));}catch(e){body='';}
    if(!C.isBad(body)){S.MEM[key]=body;S.MEM_TS[key]=now;return body;}return old||body;
  };
  C.fetchProfilePayload=function(url,ttl){var now=new Date().getTime(),old=S.PROFILE_MEM[url]||'',ts=Number(S.PROFILE_TS[url]||0),body='';if(old&&now-ts<(ttl||180000))return old;body=C.fetchText(url,{force:true,ttl:0,auth:C.authEnabled(),accept:'application/json, text/plain, */*',xhr:true,timeout:12000});if(body){S.PROFILE_MEM[url]=body;S.PROFILE_TS[url]=now;}return body||old;};

  C.readList=function(key){var fn=S.fileForList(key),a=S.readJson(fn,null),legacy,i,out=[];if(Object.prototype.toString.call(a)!=='[object Array]'){try{legacy=JSON.parse(getItem(key,'[]'));}catch(e){legacy=[];}a=Object.prototype.toString.call(legacy)==='[object Array]'?legacy:[];if(a.length)S.writeJson(fn,a,180000);}for(i=0;i<(a||[]).length;i++)if(a[i]&&a[i].url)out.push(S.slim(a[i]));return out;};
  C.writeList=function(key,items){var fn=S.fileForList(key),src=items||[],out=[],max=key===C.historyKey?70:100,i,s;for(i=0;i<src.length&&i<max;i++)out.push(S.slim(src[i]));s=JSON.stringify(out);while(s.length>160000&&out.length>10){out=out.slice(0,Math.max(10,Math.floor(out.length*0.7)));s=JSON.stringify(out);}return S.writeText(fn,s);};
  C.addHistory=function(item){var cur=S.slim(item),old=C.readList(C.historyKey),out=[cur],i;if(!cur.url)return false;for(i=0;i<old.length&&out.length<70;i++)if(old[i].url!==cur.url)out.push(S.slim(old[i]));return C.writeList(C.historyKey,out);};
  C.toggleFav=function(item){var cur=S.slim(item),old=C.readList(C.favoriteKey),out=[],hit=false,i;for(i=0;i<old.length;i++){if(old[i].url===cur.url)hit=true;else out.push(S.slim(old[i]));}if(!hit)out.unshift(cur);C.writeList(C.favoriteKey,out);return!hit;};
  C.isFav=function(url){var a=C.readList(C.favoriteKey),i;for(i=0;i<a.length;i++)if(a[i].url===url)return true;return false;};
  C.searchHistory=function(){var a=S.readJson(S.SEARCH_FILE,null),legacy;if(Object.prototype.toString.call(a)!=='[object Array]'){try{legacy=JSON.parse(getItem(C.searchHistoryKey,'[]'));}catch(e){legacy=[];}a=Object.prototype.toString.call(legacy)==='[object Array]'?legacy:[];if(a.length)S.writeJson(S.SEARCH_FILE,a,24000);}return a||[];};
  C.recordSearch=function(q){q=C.clean(q);if(!q)return;var a=C.searchHistory(),out=[q],i;for(i=0;i<a.length;i++)if(C.clean(a[i]).toLowerCase()!==q.toLowerCase())out.push(C.clean(a[i]));S.writeJson(S.SEARCH_FILE,out.slice(0,20),24000);};
  C.clearSearchHistory=function(){return S.writeJson(S.SEARCH_FILE,[],24000);};
  C.removeSearchHistory=function(q){q=C.clean(q).toLowerCase();var a=C.searchHistory(),out=[],i;for(i=0;i<a.length;i++)if(C.clean(a[i]).toLowerCase()!==q)out.push(a[i]);return S.writeJson(S.SEARCH_FILE,out,24000);};

  C.detectAccountName=function(html){
    var s=S.str(html),m,patterns=[/href=["']\/profiles\/([^"'\/?#]+)["'][^>]*class=["'][^"']*(?:account|profile|user)[^"']*["']/i,/class=["'][^"']*(?:account|user|profile)[^"']*["'][\s\S]{0,500}?href=["']\/profiles\/([^"'\/?#]+)["']/i,/data-(?:username|user-name)=["']([^"']+)["']/i];
    for(var i=0;i<patterns.length;i++){m=s.match(patterns[i]);if(m&&m[1]){try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}}return'';
  };
  C.syncWebCookie=function(){
    var cookie=C.liveCookie();if(!cookie)return{ok:false,message:'未读取到 X5 登录 Cookie。请先打开官方账号页完成登录，再返回同步。'};
    var u=C.loginUrl(),h=C.fetchText(u,{force:true,ttl:0,auth:true,timeout:14000}),name=C.detectAccountName(h),logged=/session_token(?:_auth)?=/i.test(cookie)||/\b(?:logout|sign out|my account|my profile)\b/i.test(C.strip(h));
    if(!logged)return{ok:false,message:'已读取 Cookie，但官网账号页仍未确认登录。请在 X5 的 XVideos 账号页完成登录后再同步。'};
    var st={enabled:true,name:name||'',fingerprint:C.authFingerprint(cookie),syncedAt:new Date().getTime()};S.writeJson(S.ACCOUNT_FILE,st,12000);return{ok:true,name:st.name,fingerprint:st.fingerprint,message:st.name?('已连接当前 X5 账号：'+st.name):('已连接当前 X5 登录会话 · '+st.fingerprint)};
  };
  C.logoutLocal=function(){return S.writeJson(S.ACCOUNT_FILE,{enabled:false,name:'',fingerprint:'',syncedAt:new Date().getTime()},12000);};

  C._creatorCountries={china:1,japan:1,taiwan:1,kazakhstan:1,usa:1,'united states':1,france:1,germany:1,spain:1,italy:1,brazil:1,russia:1,uk:1,'united kingdom':1,canada:1,korea:1,'south korea':1,india:1,thai:1,thailand:1,mexico:1,colombia:1,argentina:1,australia:1,asia:1,europe:1,latina:1,philippines:1,vietnam:1,indonesia:1,malaysia:1,singapore:1};
  C.countryZh=function(n){var m={china:'中国',japan:'日本',taiwan:'台湾',kazakhstan:'哈萨克斯坦',usa:'美国','united states':'美国',france:'法国',germany:'德国',spain:'西班牙',italy:'意大利',brazil:'巴西',russia:'俄罗斯',uk:'英国','united kingdom':'英国',canada:'加拿大',korea:'韩国','south korea':'韩国',india:'印度',thai:'泰国',thailand:'泰国',mexico:'墨西哥',colombia:'哥伦比亚',argentina:'阿根廷',australia:'澳大利亚',philippines:'菲律宾',vietnam:'越南',indonesia:'印度尼西亚',malaysia:'马来西亚',singapore:'新加坡'};return m[C.clean(n).toLowerCase()]||n;};
  C.parseCreatorCards=function(html,base,expected){
    var s=S.str(html),a=C.allAnchors(s,base||C.base()),out=[],regions=[],seen={},seenRegion={},i,it,kind,ctx,name,img,desc,sm,path,slug,isCountry;
    for(i=0;i<a.length;i++){
      it=a[i];kind=C.creatorPathKind(it.href);if(!kind)continue;path=S.str(it.href).replace(/^https?:\/\/[^\/]+/i,'').split(/[?#]/)[0];name=C.clean(C.decode(it.title||it.text));ctx=C.context(s,it.index,450,1500);
      if(!name||name.length<2||name.length>100){var nm=ctx.match(/(?:title|alt)\s*=\s*["']([^"']{2,100})["']/i);name=nm?C.clean(C.decode(nm[1])):'';}if(!name)continue;
      slug=path.replace(/^\/+|\/+$/g,'').split('/').pop().toLowerCase();isCountry=!!(C._creatorCountries[name.toLowerCase()]||C._creatorCountries[slug]);
      if(isCountry){var rn=C.countryZh(name),rk=rn.toLowerCase();if(!seenRegion[rk]){seenRegion[rk]=1;regions.push({name:rn,url:it.href});}continue;}
      if(expected==='pornstars'&&kind!=='pornstar')continue;
      if(expected==='channels'&&kind!=='channel'&&kind!=='creator')continue;
      if(expected==='profiles'&&kind!=='profile'&&kind!=='creator')continue;
      if(kind==='creator'&&!/(videos?|subscribers?|profile|channel)/i.test(ctx))continue;
      img=C.imgFrom(it.raw,it.href)||C.imgFrom(ctx,it.href);if(!img||seen[it.href])continue;
      desc=expected==='channels'?'频道':expected==='profiles'?'创作者':'演员';sm=ctx.match(/([\d,.]+\s*[KMB]?)\s*(videos?|subscribers?|views?)/i);if(sm)desc+=' · '+C.strip(sm[1])+' '+(/video/i.test(sm[2])?'视频':/subscriber/i.test(sm[2])?'订阅':'观看');
      seen[it.href]=1;out.push({url:it.href,title:name,img:C.image(img,it.href),rawImg:img,type:kind,desc:desc});
    }
    return{profiles:out.slice(0,120),regions:regions.slice(0,40)};
  };
  C.modelLinks=function(html,url){
    var s=S.str(html),out=[],seen={},re=/<li\b[^>]*class=["'][^"']*\bmodel\b[^"']*["'][^>]*>/ig,m,chunk,a,i,n,k;
    while((m=re.exec(s))&&out.length<30){chunk=s.substring(m.index,Math.min(s.length,m.index+1500));a=C.allAnchors(chunk,url);for(i=0;i<a.length;i++){k=C.creatorPathKind(a[i].href);if(k!=='pornstar'&&k!=='profile')continue;n=C.clean(C.decode(a[i].text||a[i].title));if(!n||n.length>80||/^(?:channels?|pornstars?|transsexual porn|models?|users?)$/i.test(n)||seen[a[i].href])continue;seen[a[i].href]=1;out.push({name:n,url:a[i].href});break;}}return out;
  };

  S.TAG_ZH={arab:'阿拉伯',arabic:'阿拉伯',bisexual:'双性',mature:'成熟',cheating:'出轨背叛',cuckold:'出轨背叛',fetish:'调教',bdsm:'调教',anal:'肛交',brunette:'褐发',black:'黑人',redhead:'红发',family:'家庭乱搞',blonde:'金发','big-dick':'巨屌','big-cock':'巨屌','big-tits':'巨乳','big-boobs':'巨乳','big-ass':'巨臀',oral:'口交',blowjob:'口交',asian:'亚洲',amateur:'业余',milf:'熟女',lesbian:'女同',teen:'年轻',japanese:'日本',chinese:'中国',korean:'韩国',indian:'印度',latina:'拉丁',massage:'按摩',pov:'第一视角',threesome:'三人',creampie:'内射',cumshot:'射精',solo:'单人',interracial:'跨种族',hentai:'成人动画','animated-hentai':'成人动画','ai-generated':'AI生成',transsexual:'跨性别',trans:'跨性别'};
  S.tagKey=function(u,n){var p=S.str(u).replace(/^https?:\/\/[^\/]+/i,'').split(/[?#]/)[0].replace(/\/+$/,'').split('/').pop();if(!p){var m=S.str(u).match(/[?&]k=([^&#]+)/);p=m?m[1]:n||'';}try{p=decodeURIComponent(p);}catch(e){}return C.clean(p).toLowerCase();};
  C.localizedTagMap=function(force){if(S._zhMap&&!force)return S._zhMap;var b=C.base(),cands=[b.replace(/^https?:\/\/[^\/]+/i,'https://zh.xvideos.com')+'/tags',b.replace(/^https?:\/\/[^\/]+/i,'https://cn.xvideos.com')+'/tags'],map={},i,h,a,j,k,n,cnt;for(i=0;i<cands.length;i++){h=C.fetchText(cands[i],{force:!!force,ttl:3600000,accept:'text/html',timeout:8000});if(C.isBad(h))continue;a=C.allAnchors(h,cands[i]);for(j=0;j<a.length;j++){n=C.clean(C.decode(a[j].text||a[j].title));k=S.tagKey(a[j].href,n);if(k&&n&&n.length<60&&/[\u3400-\u9fff]/.test(n)&&!map[k])map[k]=n;}cnt=0;for(k in map)if(map.hasOwnProperty(k))cnt++;if(cnt>30)break;}S._zhMap=map;return map;};
  C.tagDisplayName=function(item){item=item||{};var key=S.tagKey(item.url,item.name),map=C.localizedTagMap(false),n=map[key]||S.TAG_ZH[key]||S.TAG_ZH[C.clean(item.name).toLowerCase()];if(n)return n;var raw=C.clean(C.decode(item.name)),parts=key.split(/[-_ ]+/),out=[],i,t,dict={big:'大',small:'小',young:'年轻',old:'年长',asian:'亚洲',japanese:'日本',chinese:'中国',black:'黑人',white:'白人',girl:'女孩',girls:'女孩',woman:'女性',women:'女性',man:'男性',men:'男性',sex:'性爱',porn:'成人视频',hairy:'多毛',tattoo:'纹身',uniform:'制服',school:'校园',teacher:'教师',nurse:'护士',wife:'妻子',husband:'丈夫',mom:'妈妈',mother:'妈妈',dad:'爸爸',father:'爸爸',step:'继亲',public:'公共场所',outdoor:'户外',group:'多人',double:'双重',penetration:'插入',rough:'激烈',hardcore:'重口',softcore:'轻度',homemade:'自拍',professional:'专业'};for(i=0;i<parts.length;i++){t=S.TAG_ZH[parts.slice(i).join('-')]||dict[parts[i]]||'';if(t)out.push(t);}return out.length?out.join(''):raw;};
  C.tagListZh=function(force){var a=C.tagList(!!force),out=[],i;for(i=0;i<a.length;i++){var x={};for(var k in a[i])if(a[i].hasOwnProperty(k))x[k]=a[i][k];x.sourceName=a[i].name;x.zhName=C.tagDisplayName(a[i]);x.name=x.zhName||x.sourceName;out.push(x);}return out;};

  var oldDetail=C.detail;
  C.detail=function(html,url){var x=oldDetail(html,url),i;x.title=C.clean(C.decode(x.title));x.desc=C.clean(C.decode(x.desc));if(x.author)x.author.name=C.clean(C.decode(x.author.name));for(i=0;i<(x.models||[]).length;i++)x.models[i].name=C.clean(C.decode(x.models[i].name));for(i=0;i<(x.tags||[]).length;i++){x.tags[i].sourceName=x.tags[i].name;x.tags[i].name=C.tagDisplayName(x.tags[i]);}return x;};

  C.parseComments=function(html,url){
    var s=S.str(html),out=[],seen={},starts=[],re=/<(?:div|li|article|section)\b[^>]*(?:class|id)=["'][^"']*comment[^"']*["'][^>]*>/ig,m,i,end,chunk,user,text,time,img,likes,key,a,nodes,tm,dm,lm,um;
    while((m=re.exec(s))&&starts.length<180)starts.push(m.index);
    function push(u,t,ti,im,href,lk){u=C.clean(C.decode(u));t=C.clean(C.decode(t));if(!u||!t||t.length<2||t.length>1800)return;key=u+'|'+t;if(seen[key])return;seen[key]=1;out.push({user:u,text:t,time:C.clean(C.decode(ti)),img:C.image(im||'',url),url:href||'',likes:C.clean(lk)});}
    for(i=0;i<starts.length&&out.length<120;i++){
      end=i+1<starts.length?Math.min(starts[i+1],starts[i]+5000):Math.min(s.length,starts[i]+5000);chunk=s.substring(starts[i],end);
      um=chunk.match(/<(?:span|strong|div|a)[^>]+class=["'][^"']*(?:comment-user|user-name|username|profile-name|name)[^"']*["'][^>]*>([\s\S]*?)<\/(?:span|strong|div|a)>/i);user=um?C.strip(um[1]):'';
      a=C.allAnchors(chunk,url);if(!user){for(var j=0;j<a.length;j++){if(C.creatorPathKind(a[j].href)){user=C.clean(a[j].text||a[j].title);if(user)break;}}}
      tm=chunk.match(/<(?:p|div|span)[^>]+class=["'][^"']*(?:comment-text|comment-body|comment-content|comment-message|message|text)[^"']*["'][^>]*>([\s\S]*?)<\/(?:p|div|span)>/i);text=tm?C.strip(tm[1]):'';
      if(!text){nodes=chunk.match(/<p\b[^>]*>[\s\S]*?<\/p>/ig)||[];for(var z=0;z<nodes.length;z++){var cand=C.strip(nodes[z]);if(cand.length>text.length&&cand.length>2&&cand.length<1800&&!/^(reply|like|report|more|less)$/i.test(cand))text=cand;}}
      dm=chunk.match(/<(?:span|small|time)[^>]+class=["'][^"']*(?:date|time|ago)[^"']*["'][^>]*>([^<]+)</i);time=dm?C.strip(dm[1]):'';
      lm=chunk.match(/(?:like|vote)[^>]*>[\s\S]{0,80}?([\d,.]+\s*[KMB]?)/i);likes=lm?C.strip(lm[1]):'';img=C.imgFrom(chunk,url);
      var href='';for(var q=0;q<a.length;q++)if(C.creatorPathKind(a[q].href)){href=a[q].href;break;}push(user,text,time,img,href,likes);
    }
    return out;
  };
  C.commentCandidates=function(html,url){var s=S.str(html),out=[],seen={},res=[/(?:data-url|data-href|href|action)=["']([^"']*comment[^"']*)["']/ig,/(["'])(\/[^"']*(?:comment|reply)[^"']*)\1/ig],r,m,u,i;for(i=0;i<res.length;i++){r=res[i];while((m=r.exec(s))&&out.length<12){u=C.abs(m[i===0?1:2],url);if(!u||seen[u]||C.origin(u)!==C.origin(url))continue;seen[u]=1;out.push(u);}}return out;};
  C.commentsForVideo=function(url,html){
    html=html||C.fetchText(url,{force:true,ttl:0,auth:C.authEnabled(),timeout:14000});var out=C.parseComments(html,url),cands=C.commentCandidates(html,url),seen={},i,body,jv;
    for(i=0;i<out.length;i++)seen[out[i].user+'|'+out[i].text]=1;
    function merge(a){for(var k=0;k<(a||[]).length;k++){var kk=a[k].user+'|'+a[k].text;if(!seen[kk]){seen[kk]=1;out.push(a[k]);}}}
    function walk(v,depth,base){if(depth>5||v===null||v===undefined)return;if(typeof v==='string'){if(v.indexOf('<')>=0)merge(C.parseComments(v,base));return;}if(Object.prototype.toString.call(v)==='[object Array]'){for(var a=0;a<v.length;a++)walk(v[a],depth+1,base);return;}if(typeof v==='object'){var user=C.clean(v.username||v.user_name||v.author||v.name||(v.user&&v.user.name)||''),text=C.clean(v.comment||v.message||v.body||v.text||v.content||''),time=C.clean(v.time||v.date||v.created_at||''),avatar=C.clean(v.avatar||v.image||(v.user&&v.user.avatar)||'');if(user&&text&&text.indexOf('<')<0){var kk=user+'|'+text;if(!seen[kk]){seen[kk]=1;out.push({user:C.decode(user),text:C.decode(text),time:C.decode(time),img:C.image(avatar,base),url:'',likes:C.clean(v.likes||v.votes||'')});}}for(var k in v)if(v.hasOwnProperty(k))walk(v[k],depth+1,base);}}
    for(i=0;i<cands.length&&i<8&&out.length<120;i++){body=C.fetchText(cands[i],{force:true,ttl:0,auth:C.authEnabled(),xhr:true,accept:'application/json, text/html, */*',timeout:9000});if(!body)continue;merge(C.parseComments(body,cands[i]));try{jv=JSON.parse(body);}catch(e){jv=null;}if(jv)walk(jv,0,cands[i]);}
    if(!out.length)S.writeText(S.COMMENT_DIAG,JSON.stringify({time:new Date().getTime(),url:url,candidates:cands.slice(0,8),htmlLength:S.str(html).length}));
    return{comments:out.slice(0,120),candidates:cands};
  };

  C._t5Storage=S;
  try{S.cleanupKnown();}catch(e){}
})();


/* module: apps/video/xvideos/releases/0.1.0-test.5/ui_rescue_patch.js */
/* XVideos UI/Product Rescue Patch 0.1.0-test.5 */
(function(){
  if(typeof XVideosRemoteRuntime==='undefined'||typeof XVideosCore==='undefined')throw new Error('XVideos Test5 UI preflight failed');
  var R=XVideosRemoteRuntime,C=XVideosCore,A='';
  R.version='0.1.0-test.5';R.build=10105;
  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(C.decode(t));}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function divider(d){add(d,{col_type:'line'});}
  function btn(d,t,url,on){add(d,{title:(on?'● ':'')+t,col_type:'flex_button',url:url,extra:{lineVisible:false}});}
  function action(d,t,desc,ico,url){add(d,{title:t,desc:desc||'',pic_url:__xvIcon(ico+'.svg'),col_type:'icon_small_4',url:url||'hiker://empty',extra:{lineVisible:false}});}
  function textStat(d,label,value){add(d,{title:label+'：'+(C.clean(value)||'—'),col_type:'text_2',url:'hiker://empty',extra:{lineVisible:false}});}
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在官网打开',desc:url,col_type:'text_center_1',url:'web://'+url,extra:{lineVisible:false}});}
  function videoCard(c){return{title:C.decode(c.title||'Video'),desc:C.decode(c.desc||''),pic_url:c.img||'',url:C.page('xvideosDetail',{u:c.url}),col_type:'movie_2',extra:{id:'xv5_video_'+C.hash(c.url),lineVisible:false}};}
  function videos(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,videoCard(a[i]));}
  function creatorCard(p){return{title:C.decode(p.title||'创作者'),desc:C.decode(p.desc||''),pic_url:p.img||__xvIcon('account.svg'),url:C.page('xvideosProfile',{u:p.url}),col_type:'movie_2',extra:{id:'xv5_creator_'+C.hash(p.url),lineVisible:false}};}
  function creators(d,a){for(var i=0;i<a.length;i++)add(d,creatorCard(a[i]));}

  R.categories=function(){
    title('分类');var d=[],q=C.clean(C.param('q','')),all=C.tagListZh(false),i,t,letter=getMyVar('xv_tag_letter5','ALL'),shown=[],popularKeys=['asian','amateur','anal','big-ass','big-tits','blonde','brunette','creampie','cumshot','lesbian','mature','milf','redhead','solo','teen','interracial','latina','indian','japanese','massage','pov','threesome','ai-generated','animated-hentai'],popular=[],map={};
    add(d,{title:'搜索分类',desc:q||'输入中文或英文标签',pic_url:__xvIcon('categories.svg'),col_type:'input',url:"(function(){var q=String(input||'').trim();return '"+C.page('xvideosCategories')+"&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});
    for(i=0;i<all.length;i++){map[String(all[i].sourceName||'').toLowerCase()]=all[i];map[String(all[i].name||'').toLowerCase()]=all[i];}
    if(q){var k=q.toLowerCase();for(i=0;i<all.length;i++)if(String(all[i].name||'').toLowerCase().indexOf(k)>=0||String(all[i].sourceName||'').toLowerCase().indexOf(k)>=0)shown.push(all[i]);section(d,'匹配分类',shown.length+' 项');for(i=0;i<shown.length;i++)add(d,{title:shown[i].name,col_type:'flex_button',url:C.page('xvideosCategory',{u:shown[i].url,n:shown[i].name}),extra:{lineVisible:false}});setResult(d);return;}
    section(d,'热门分类','官网真实标签 · 中文显示');for(i=0;i<popularKeys.length;i++){t=map[popularKeys[i]];if(t&&popular.indexOf(t)<0)popular.push(t);}for(i=0;i<popular.length;i++)add(d,{title:popular[i].name,col_type:'flex_button',url:C.page('xvideosCategory',{u:popular[i].url,n:popular[i].name}),extra:{lineVisible:false}});
    section(d,'全部分类','共 '+all.length+' 个 · 中文名称，按原标签首字母收纳');var letters=['ALL','#','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];for(i=0;i<letters.length;i++){(function(l){add(d,{title:(letter===l?'● ':'')+(l==='ALL'?'全部':l),col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(v){putMyVar('xv_tag_letter5',v);refreshPage(false);return'hiker://empty';},l),extra:{lineVisible:false}});})(letters[i]);}
    for(i=0;i<all.length;i++)if(letter==='ALL'||all[i].letter===letter)shown.push(all[i]);section(d,letter==='ALL'?'全部分类':(letter==='#'?'其它':letter+' 开头'),shown.length+' 项');for(i=0;i<shown.length;i++)add(d,{title:shown[i].name,col_type:'flex_button',url:C.page('xvideosCategory',{u:shown[i].url,n:shown[i].name}),extra:{lineVisible:false}});setResult(d);
  };

  R.creators=function(){
    var paramKind=C.param('kind',''),kind=getMyVar('xv_creator_kind5',paramKind||'pornstars'),q=C.clean(C.param('q','')),group=C.param('u',''),groupName=C.param('n',''),page=C.pageNo(),d=[],r,i;title(groupName||(kind==='channels'?'频道':kind==='profiles'?'创作者':'演员'));
    if(!group){
      btn(d,'演员',$('#noLoading#').lazyRule(function(){putMyVar('xv_creator_kind5','pornstars');refreshPage(false);return'hiker://empty';}),kind==='pornstars');
      btn(d,'频道',$('#noLoading#').lazyRule(function(){putMyVar('xv_creator_kind5','channels');refreshPage(false);return'hiker://empty';}),kind==='channels');
      btn(d,'创作者',$('#noLoading#').lazyRule(function(){putMyVar('xv_creator_kind5','profiles');refreshPage(false);return'hiker://empty';}),kind==='profiles');
      add(d,{title:'搜索'+(kind==='channels'?'频道':kind==='profiles'?'创作者':'演员'),desc:q||'输入名字',pic_url:__xvIcon('creators.svg'),col_type:'input',url:"(function(){var q=String(input||'').trim();return '"+C.page('xvideosCreators',{kind:kind})+"&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});
    }
    r=C.creatorList(kind,page,q,group||'');
    if(r.regions.length&&!group&&kind==='pornstars'){section(d,'地区入口','地区只作筛选，不再混进演员实体');for(i=0;i<r.regions.length;i++)add(d,{title:r.regions[i].name,col_type:'flex_button',url:C.page('xvideosCreators',{kind:kind,u:r.regions[i].url,n:r.regions[i].name}),extra:{lineVisible:false}});}
    section(d,group?(groupName||'结果'):(kind==='channels'?'频道':kind==='profiles'?'创作者':'演员'),r.profiles.length?('当前页 '+r.profiles.length+' 项 · 双列卡片'):'当前页未识别到实体');creators(d,r.profiles);
    if(!r.profiles.length&&page===1)empty(d,'暂未识别到实体','本版宁可空缺，也不把地区、分类或导航项伪装成演员/频道。',r.url);setResult(d);
  };

  R.profile=function(){
    var u=C.param('u',''),page=C.pageNo(),d=[],i;if(!u){empty(d,'缺少创作者地址','请重新进入。');setResult(d);return;}var x=C.profile(u,page);title(x.name);
    add(d,{title:C.decode(x.name),desc:C.decode(x.desc||'XVideos 创作者'),pic_url:x.img||__xvIcon('account.svg'),col_type:'movie_1_left_pic',url:'web://'+u,extra:{lineVisible:false}});
    var stats=x.stats||[],m={};for(i=0;i<stats.length;i++)m[stats[i].name]=stats[i].value;textStat(d,'视频',m['视频']||String(x.videos.length));textStat(d,'浏览',m['浏览']||'—');textStat(d,'订阅',m['订阅']||'—');textStat(d,'播放',m['播放']||'—');
    if(x.desc){section(d,'简介','');add(d,{title:C.decode(x.desc),col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});}section(d,'视频',x.totalVideos?('共 '+x.totalVideos+' 个 · 当前页 '+x.videos.length+' 个'):('当前页 '+x.videos.length+' 个'));videos(d,x.videos);if(!x.videos.length)empty(d,'该主页暂未解析到视频','当前使用 /videos/best/<page> 的真实创作者视频载荷。',x.videoUrl||u);divider(d);add(d,{title:'官网主页',pic_url:__xvIcon('globe.svg'),col_type:'text_center_1',url:'web://'+u,extra:{lineVisible:false}});setResult(d);
  };

  R.detail=function(){
    var u=C.param('u',''),d=[],i;if(!u){empty(d,'缺少视频地址','请从列表重新进入。');setResult(d);return;}var h=C.fetchText(u,{force:true,ttl:0,auth:C.authEnabled(),timeout:14000});if(C.isBad(h)){title('视频详情');empty(d,'详情加载失败','官网返回异常页面。',u);setResult(d);return;}var x=C.detail(h,u),cover=C.image(x.cover,u),meta=[x.duration,x.views?x.views+' views':'',x.date].filter(function(v){return!!v;}).join(' · ');title(x.title);C.addHistory({url:u,title:x.title,img:cover,rawImg:x.cover,desc:meta});
    add(d,{title:C.decode(x.title),desc:[x.duration,x.views?('观看 '+x.views):'',x.date].filter(function(v){return!!v;}).join(' · '),pic_url:cover,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    var sourcePayload=JSON.stringify(x.sources||[]),playDesc=x.sources.length?('默认最高画质 · '+x.sources.length+' 组官网媒体源'):'未发现结构化直链 · 使用网页媒体提取';
    add(d,{title:'▶ 立即播放',desc:playDesc,col_type:'text_center_1',url:x.sources.length?$(sourcePayload).lazyRule(function(boot,payload,ref){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var a=[];try{a=JSON.parse(payload);}catch(e){}return XVideosCore.resolveKnownSources(a,ref);},C.bootstrap,sourcePayload,u):'video://'+u,extra:{id:'xv5_play_'+C.hash(u),lineVisible:false,blockRules:['.jpg','.jpeg','.png','.gif','.webp','banner','advert','doubleclick','googleads'],videoRules:['.m3u8','.mp4','m3u8','mp4'],videoExcludeRules:['advert','promo','banner','?ad='],cacheM3u8:true}});
    divider(d);textStat(d,'时长',x.duration);textStat(d,'观看',x.views);textStat(d,'点赞',x.likes);textStat(d,'评论',x.commentCount||'0');if(x.date)section(d,'发布',x.date);
    var fav=C.isFav(u),favDesc=fav?'已收藏':'本机独立';action(d,fav?'已收藏':'本地收藏',favDesc,'localfav',$(u).lazyRule(function(boot,target,tt,cv,ds){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var on=XVideosCore.toggleFav({url:target,title:tt,rawImg:cv,img:XVideosCore.image(cv,target),desc:ds});return'toast://'+(on?'已加入本地收藏；重新进入详情后图标状态会更新':'已取消本地收藏；重新进入详情后图标状态会更新');},C.bootstrap,u,x.title,x.cover,[x.duration,x.views].filter(function(v){return!!v;}).join(' · ')));
    action(d,'评论',x.commentCount?x.commentCount+' 条':'查看','comments',C.page('xvideosComments',{u:u,n:x.title}));action(d,'官网','原站互动','globe','web://'+u);action(d,'上传者',x.author?x.author.name:'暂无','account',x.author&&x.author.url?C.page('xvideosProfile',{u:x.author.url}):'hiker://empty');
    if(x.author){divider(d);section(d,'上传者',x.author.subs?('订阅 '+x.author.subs):'');add(d,{title:C.decode(x.author.name),desc:x.author.type==='channel'?'频道':'创作者',pic_url:x.author.img||__xvIcon('account.svg'),col_type:'avatar',url:C.page('xvideosProfile',{u:x.author.url}),extra:{lineVisible:false}});}
    if(x.models&&x.models.length){section(d,'出演者','仅显示详情页真实人物实体');for(i=0;i<x.models.length;i++)add(d,{title:C.decode(x.models[i].name),col_type:'flex_button',url:C.page('xvideosProfile',{u:x.models[i].url}),extra:{lineVisible:false}});}
    if(x.desc){section(d,'简介','');add(d,{title:C.decode(x.desc),col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});}
    if(x.tags&&x.tags.length){section(d,'标签','中文显示 · 仍进入官网真实标签');for(i=0;i<x.tags.length;i++)add(d,{title:C.decode(x.tags[i].name),col_type:'flex_button',url:C.page('xvideosCategory',{u:x.tags[i].url,n:x.tags[i].name}),extra:{lineVisible:false}});}
    if(x.related&&x.related.length){section(d,'相关推荐','');videos(d,x.related,18);}setResult(d);
  };

  R.comments=function(){
    var u=C.param('u',''),n=C.decode(C.param('n','视频评论'));title('评论');var d=[],h=C.fetchText(u,{force:true,ttl:0,auth:C.authEnabled(),timeout:14000}),r=C.commentsForVideo(u,h),a=r.comments||[],i,c;section(d,n,a.length?('已恢复 '+a.length+' 条真实评论'):'评论数量可识别，但当前返回仍未恢复正文');
    for(i=0;i<a.length;i++){c=a[i];add(d,{title:C.decode(c.user)+(c.time?' · '+C.decode(c.time):''),desc:C.decode(c.text)+(c.likes?('\n赞 '+c.likes):''),pic_url:c.img||__xvIcon('account.svg'),col_type:'avatar',url:c.url?C.page('xvideosProfile',{u:c.url}):'hiker://empty',extra:{lineVisible:false}});}
    if(!a.length){add(d,{title:'当前页面没有可安全还原的评论正文',desc:r.candidates&&r.candidates.length?('已检查详情 DOM 与 '+r.candidates.length+' 个评论/AJAX 候选；下一轮可继续按实机返回定向适配。'):'详情页没有暴露可验证的评论/AJAX 地址；不伪造评论内容。',col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});add(d,{title:'官网评论',pic_url:__xvIcon('globe.svg'),col_type:'text_center_1',url:'x5://'+u,extra:{lineVisible:false}});}setResult(d);
  };

  R.login=function(){
    title('登录 XVideos');var d=[],ready=C.accountReady(),st=C.accountState();section(d,'官方账号登录','使用 XVideos /account 账号页与海阔 X5 Cookie 容器；不保存账号密码，也不持久化 Cookie。');
    action(d,'① 打开官方账号页','完成登录 / 验证码','account','x5://'+C.loginUrl());
    action(d,'② 同步当前 X5 会话','登录完成后返回点击','refresh',$(C.loginUrl()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var r=XVideosCore.syncWebCookie();if(!r.ok)return'toast://'+r.message;return XVideosCore.page('xvideosAccount');},C.bootstrap));
    section(d,'当前状态',ready?('已连接'+(C.accountName()?' · '+C.accountName():'')+' · '+C.authFingerprint()):(st.enabled?'旧会话已失效，请重新同步':'未连接'));if(ready)add(d,{title:'进入我的账号',col_type:'text_center_1',url:C.page('xvideosAccount'),extra:{lineVisible:false}});setResult(d);
  };

  R.account=function(){
    title('我的 XVideos');var d=[],ready=C.accountReady();if(!ready){section(d,'账号会话未连接','请先在官方 /account 页完成登录并同步当前 X5 会话。');action(d,'去登录','X5 官方账号页','account',C.page('xvideosLogin'));setResult(d);return;}
    section(d,'当前账号',C.accountName()?(C.accountName()+' · '+C.authFingerprint()):('X5 会话 '+C.authFingerprint()));action(d,'账号首页','当前会话','best',C.page('xvideosAccountList',{kind:'home',n:'账号首页'}));action(d,'喜欢','Videos I Like','favorite',C.page('xvideosAccountList',{kind:'liked',n:'喜欢的视频'}));action(d,'稍后看','Watch Later','watchlater',C.page('xvideosAccountList',{kind:'watchlater',n:'稍后观看'}));action(d,'历史','History','history',C.page('xvideosAccountList',{kind:'history',n:'观看历史'}));divider(d);
    add(d,{title:'官网账号页',desc:'用 X5 核对当前登录身份',col_type:'text_1',url:'x5://'+C.loginUrl(),extra:{lineVisible:false}});add(d,{title:'重新同步会话',desc:'切换官网账号后使用',col_type:'text_1',url:$(C.loginUrl()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var r=XVideosCore.syncWebCookie();return'toast://'+r.message;},C.bootstrap),extra:{lineVisible:false}});add(d,{title:'退出小程序会话',desc:'只清本程序文件状态，不删除 X5 官网 Cookie',col_type:'text_1',url:$(C.loginUrl()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();XVideosCore.logoutLocal();return XVideosCore.page('xvideosLogin');},C.bootstrap),extra:{lineVisible:false}});setResult(d);
  };

  R.accountList=function(){var kind=C.param('kind','history'),n=C.param('n','账号视频'),page=C.pageNo();title(n);var d=[];if(!C.accountReady()){empty(d,'需要登录','请先同步 XVideos 官方 X5 会话。',C.loginUrl());setResult(d);return;}if(page===1)section(d,n,(C.accountName()?C.accountName()+' · ':'')+'会话 '+C.authFingerprint());var r=kind==='home'?C.homeVideos('home',page):C.accountVideos(kind,page);videos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'该账号列表暂未解析到视频',r.error||'请在 X5 官网核对当前账号与列表内容。',r.url);setResult(d);};

  function localPage(key,name,none){title(name);var d=[],a=C.readList(key),i;if(a.length){for(i=0;i<a.length;i++)add(d,videoCard(a[i]));divider(d);add(d,{title:'清空'+name,desc:'文件存储 · 不触碰官网账号数据',col_type:'text_center_1',url:$(key).lazyRule(function(boot,k){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();XVideosCore.writeList(k,[]);return'toast://已清空；重新进入页面后生效';},C.bootstrap,key),extra:{lineVisible:false}});}else section(d,none,'暂无记录');setResult(d);}
  R.localFavorites=function(){localPage(C.favoriteKey,'本地收藏','暂无本地收藏');};R.localHistory=function(){localPage(C.historyKey,'本地足迹','暂无浏览足迹');};

  R.settings=function(){
    title('XVideos 设置');var d=[];section(d,'运行信息','Test 0.1.0-test.5 · Build 10105 · 私有存储救援模式');section(d,'存储策略','完整 HTML、账号会话状态、收藏、足迹、搜索历史均不再写入 setItem；账号 Cookie 只实时读取 X5。');add(d,{title:'当前站点域名',desc:C.base(),col_type:'text_1',url:'input://'+JSON.stringify({value:C.base(),hint:'https://www.xvideos.com',js:"var v=String(input||'').trim().replace(/\\/+$/,'');if(!/^https?:\\/\\//i.test(v))return 'toast://请输入完整 http(s) 地址';return XVideosCore.saveBase(v)?'toast://已保存，重新进入页面生效':'toast://保存失败';"}),extra:{lineVisible:false}});add(d,{title:'清理本次运行内存缓存',desc:'不写私有 KV，不清收藏/足迹',col_type:'text_1',url:$('#noLoading#').lazyRule(function(){if(XVideosCore._t5Storage){XVideosCore._t5Storage.MEM={};XVideosCore._t5Storage.MEM_TS={};XVideosCore._t5Storage.PROFILE_MEM={};XVideosCore._t5Storage.PROFILE_TS={};}return'toast://本次运行内存缓存已清理';}),extra:{lineVisible:false}});add(d,{title:'更新说明',desc:'Test5 使用直接不可变加载器，避免 1MB 私有 KV 阻断 Remote Manager；后续更新请从“我的规则仓库”同步并覆盖。',col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});section(d,'本轮实机重点','详情真实统计值与四个操作图标；中文分类；演员/频道/创作者双列；/account 登录同步；评论正文；确认不再出现 1MB setItem 报错。');setResult(d);
  };
})();


/* module: apps/video/xvideos/releases/0.1.0-test.6/core_feature_patch.js */
/* XVideos Core Feature Patch 0.1.0-test.6 */
(function(){
  if(typeof XVideosCore==='undefined')throw new Error('XVideosCore missing before Test6 patch');
  var C=XVideosCore,S=C._t5Storage||{};
  C.version='0.1.0-test.6';C.build=10106;
  C.bootstrap='';

  function str(v){return v===undefined||v===null?'':String(v);}
  function clone(o){var x={},k;for(k in (o||{}))if(o.hasOwnProperty(k))x[k]=o[k];return x;}
  function pathOf(u){return str(u).replace(/^https?:\/\/[^\/]+/i,'').split(/[?#]/)[0];}
  function slugOf(u){var p=pathOf(u).replace(/^\/+|\/+$/g,''),a=p?p.split('/'):[];return a.length?a[a.length-1]:'';}
  function slugName(u){var s=slugOf(u);try{s=decodeURIComponent(s);}catch(e){}s=s.replace(/-\d+$/,'').replace(/[-_]+/g,' ').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'');return s.replace(/\b[a-z]/g,function(m){return m.toUpperCase();});}
  function countryLike(n,u){n=C.clean(n).toLowerCase();var s=slugOf(u).toLowerCase();return !!((C._creatorCountries&&C._creatorCountries[n])||(C._creatorCountries&&C._creatorCountries[s]));}
  function explicitType(u,ctx,expected){
    var p=pathOf(u),lc=str(ctx).toLowerCase();
    if(/^\/pornstars\/[^\/]+/i.test(p))return'pornstar';
    if(/^\/channels\/[^\/]+/i.test(p))return'channel';
    if(/^\/profiles\/[^\/]+/i.test(p))return'profile';
    if(/^\/amateur-channels\/[^\/]+/i.test(p))return'channel';
    if(/^\/[^\/]+\/?$/i.test(p)){
      if(expected==='channels'&&/(?:\bchannel\b|videos?\s*<|videos?|subscribers?)/i.test(lc))return'channel';
      if(expected==='profiles'&&/(?:\bprofile\b|\buser\b|subscribers?)/i.test(lc))return'profile';
    }
    return'';
  }
  C.creatorPathKindV6=function(u,ctx,expected){return explicitType(u,ctx||'',expected||'');};

  C.parseCreatorCards=function(html,base,expected){
    var s=str(html),out=[],regions=[],seen={},seenRegion={},blocks=[],re=/<(?:div|li|article)\b[^>]*class=["'][^"']*(?:profile|channel|pornstar|model|thumb|item|list)[^"']*["'][^>]*>/ig,m,i,start,end,chunk,a,j,it,kind,name,img,videoCount,subs,vm,sm,regionName,key;
    while((m=re.exec(s))&&blocks.length<450)blocks.push(m.index);
    if(!blocks.length)blocks=[0];
    function addCard(it,ctx){
      kind=explicitType(it.href,ctx,expected);if(!kind)return;
      if(expected==='pornstars'&&kind!=='pornstar')return;
      if(expected==='channels'&&kind!=='channel')return;
      if(expected==='profiles'&&kind!=='profile')return;
      name=C.clean(C.decode(it.title||it.text));
      if(!name||name.length<2||name.length>90||countryLike(name,it.href)||/^(?:pornstars?|channels?|profiles?|users?|videos?|more|next|previous)$/i.test(name))name=slugName(it.href);
      if(!name||countryLike(name,it.href))return;
      img=C.imgFrom(it.raw,it.href)||C.imgFrom(ctx,it.href);if(!img)return;
      vm=str(ctx).match(/([\d,.]+\s*[KMB]?)\s*(?:videos?|vid[eé]os?|视频)/i);videoCount=vm?C.strip(vm[1]):'';
      sm=str(ctx).match(/([\d,.]+\s*[KMB]?)\s*(?:subscribers?|followers?|订阅)/i);subs=sm?C.strip(sm[1]):'';
      if(seen[it.href])return;seen[it.href]=1;
      out.push({url:it.href,title:name,img:C.image(img,it.href),rawImg:img,type:kind,videoCount:videoCount,subscribers:subs,desc:(expected==='channels'?'频道':expected==='profiles'?'创作者':'演员')+(videoCount?' · '+videoCount+' 视频':'')+(subs?' · '+subs+' 订阅':'')});
    }
    for(i=0;i<blocks.length;i++){
      start=blocks[i];end=i+1<blocks.length?Math.min(blocks[i+1],start+6500):Math.min(s.length,start+6500);chunk=s.substring(start,end);a=C.allAnchors(chunk,base||C.base());
      for(j=0;j<a.length;j++)addCard(a[j],chunk);
    }
    if(!out.length){a=C.allAnchors(s,base||C.base());for(i=0;i<a.length;i++)addCard(a[i],C.context(s,a[i].index,300,1800));}
    a=C.allAnchors(s,base||C.base());
    for(i=0;i<a.length;i++){
      regionName=C.clean(C.decode(a[i].text||a[i].title));if(!regionName||!countryLike(regionName,a[i].href))continue;
      regionName=C.countryZh?C.countryZh(regionName):regionName;key=regionName.toLowerCase();if(seenRegion[key])continue;seenRegion[key]=1;regions.push({name:regionName,url:a[i].href});
    }
    return{profiles:out.slice(0,120),regions:regions.slice(0,40)};
  };

  C.creatorList=function(kind,page,q,urlOverride){
    var b=C.base(),path=kind==='channels'?'channels':kind==='profiles'?'profiles':'pornstars',u=urlOverride||b+'/'+path;
    if(q&&!urlOverride)u+=(u.indexOf('?')>=0?'&':'?')+'k='+C.q(q);
    u=C.queryPage(u,page||1);
    var h=C.fetchText(u,{ttl:180000,auth:C.authEnabled()}),x=C.parseCreatorCards(h,u,kind),k;
    if(q){k=C.clean(q).toLowerCase();x.profiles=x.profiles.filter(function(v){return C.clean(v.title).toLowerCase().indexOf(k)>=0;});}
    return{url:u,profiles:x.profiles,regions:x.regions,html:h};
  };

  function normalizePayload(body){
    var s=str(body);
    return s.replace(/\\u003[cC]/g,'<').replace(/\\u003[eE]/g,'>').replace(/\\u002[fF]/g,'/').replace(/\\\//g,'/').replace(/\\"/g,'"').replace(/\\n/g,'\n').replace(/\\t/g,' ');
  }
  function cardFromObject(o,base,seen,out){
    if(!o||typeof o!=='object')return;
    var u=C.abs(o.url||o.video_url||o.videoUrl||o.link||o.href||o.page_url||o.pageUrl||'',base);if(!C.isVideoLink(u)||seen[u])return;
    var img=C.abs(o.thumbnail_url||o.thumbnailUrl||o.thumbnail||o.thumb_url||o.thumb||o.image||o.img||'',u),dur=C.clean(o.length||o.duration||o.duration_str||o.durationStr||''),views=C.clean(o.views||o.view_count||o.viewCount||''),pv=C.abs(o.preview_video_url||o.previewVideoUrl||o.preview||'',u);
    seen[u]=1;out.push({url:u,title:C.clean(C.decode(o.title||o.name||slugName(u)||'Video')),rawImg:img,img:C.image(img,u),duration:dur,views:views,preview:pv,desc:[dur,views?views+' views':''].filter(function(x){return!!x;}).join(' · ')});
  }
  C.profilePayloadVideos=function(body,base){
    var raw=str(body),norm=normalizePayload(raw),out=[],seen={},j=null,total=0;
    function mergeCards(text,ref){var a=C.parseVideoCards(normalizePayload(text),ref||base),i;for(i=0;i<a.length;i++)if(a[i]&&a[i].url&&!seen[a[i].url]){seen[a[i].url]=1;out.push(a[i]);}}
    mergeCards(norm,base);
    try{j=JSON.parse(raw);}catch(e){try{j=JSON.parse(norm);}catch(e2){j=null;}}
    function walk(v,depth){
      if(depth>7||v===null||v===undefined)return;
      if(typeof v==='string'){if(v.indexOf('video')>=0||v.indexOf('frame-block')>=0||v.indexOf('thumb-block')>=0)mergeCards(v,base);return;}
      if(Object.prototype.toString.call(v)==='[object Array]'){for(var i=0;i<v.length;i++){cardFromObject(v[i],base,seen,out);walk(v[i],depth+1);}return;}
      if(typeof v==='object'){
        if(!total)total=parseInt(v.nb_videos||v.total_videos||v.totalVideos||v.total||v.count||0,10)||0;
        cardFromObject(v,base,seen,out);for(var k in v)if(v.hasOwnProperty(k))walk(v[k],depth+1);
      }
    }
    if(j)walk(j,0);
    var re=/(?:https?:\\?\/\\?\/[^"'\\\s]+)?\\?\/video(?:[._-]?[A-Za-z0-9]+)\\?\/[^"'\\\s<]+/ig,m,href,ctx,cards,i;
    while((m=re.exec(raw))&&out.length<120){href=normalizePayload(m[0]);href=C.abs(href,base);if(!C.isVideoLink(href)||seen[href])continue;ctx=normalizePayload(raw.substring(Math.max(0,m.index-2200),Math.min(raw.length,m.index+4200)));cards=C.parseVideoCards(ctx,base);for(i=0;i<cards.length;i++)if(cards[i].url&&!seen[cards[i].url]){seen[cards[i].url]=1;out.push(cards[i]);}if(!seen[href]){seen[href]=1;out.push({url:href,title:slugName(href)||'Video',rawImg:'',img:'',duration:'',views:'',preview:'',desc:''});}}
    return{cards:out.slice(0,120),total:total};
  };

  C.profileVideos=function(url,page){
    var p=Math.max(0,(parseInt(page,10)||1)-1),base=str(url).split('#')[0].split('?')[0].replace(/\/+$/,''),u=base+'/videos/best/'+p,body=C.fetchProfilePayload(u,90000),x=C.profilePayloadVideos(body,u),post='';
    if(!x.cards.length){try{post=str(fetch(u,{timeout:12000,method:'POST',body:'',headers:C.headers(u,C.authEnabled(),'application/json, text/plain, */*')}));}catch(e){post='';}if(post){var y=C.profilePayloadVideos(post,u);if(y.cards.length||y.total){x=y;body=post;}}}
    return{url:u,cards:x.cards,total:x.total,raw:body};
  };

  C.profile=function(url,page){
    var h=C.fetchText(url,{ttl:300000,auth:C.authEnabled()}),name='',img='',desc=C.meta(h,'og:description')||'',m,ctx,stats=[],ids,i,pv;
    m=str(h).match(/class=["'][^"']*profile-pic[^"']*["'][\s\S]{0,1200}?<img[^>]+(?:data-src|src)=["']([^"']+)["']/i);if(m)img=C.abs(m[1],url);
    m=str(h).match(/<h2[^>]*>[\s\S]{0,260}?<strong[^>]*>([^<]+)<\/strong>/i);if(m)name=C.strip(m[1]);
    if(!name)name=C.meta(h,'og:title')||slugName(url)||'Creator';
    if(!img)img=C.abs(C.meta(h,'og:image')||'',url);
    ids=[['pinfo-profile-hits','浏览'],['pinfo-subscribers','订阅'],['pinfo-videos-views','播放'],['pinfo-signedup','加入'],['pinfo-lastactivity','活跃'],['pinfo-sex','性别'],['pinfo-age','年龄']];
    for(i=0;i<ids.length;i++){m=str(h).match(new RegExp('id=["\\\']'+ids[i][0]+'["\\\'][\\s\\S]{0,360}?<span[^>]*>([^<]+)<\\/span>','i'));if(m)stats.push({name:ids[i][1],value:C.strip(m[1])});}
    pv=C.profileVideos(url,page||1);if(pv.total)stats.unshift({name:'视频',value:String(pv.total)});
    return{name:C.clean(C.decode(name.replace(/\s*[-|｜]\s*XVideos.*$/i,'')))||slugName(url)||'Creator',img:C.image(img,url),rawImg:img,desc:C.clean(C.decode(desc)),stats:stats,videos:pv.cards,totalVideos:pv.total,videoUrl:pv.url};
  };

  C.fetchAccountPage=function(url){
    var h='',headers=C.headers(url,true,'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8');headers['X-Requested-With']='XMLHttpRequest';
    try{h=str(fetch(url,{timeout:14000,method:'POST',body:'',headers:headers}));}catch(e){h='';}
    if(C.isBad(h)||h.length<120){try{h=C.fetchText(url,{force:true,ttl:0,auth:true,timeout:14000});}catch(e2){h='';}}
    return h;
  };
  C.accountUrl=function(kind,page){var b=C.base(),n=Math.max(0,(parseInt(page,10)||1)-1);if(kind==='history'||kind==='recommended')return b+'/history/'+n;if(kind==='liked')return b+'/videos-i-like/'+n;if(kind==='watchlater')return b+'/watch-later/'+n;if(kind==='home')return b+'/account';return'';};
  C.accountVideos=function(kind,page){
    var u=C.accountUrl(kind,page);if(!u)return{url:'',cards:[],error:'未知账号列表'};
    var h=C.fetchAccountPage(u),region=C.mainVideoRegion?C.mainVideoRegion(h):h,cards=C.parseVideoCards(region,u);
    if(!cards.length&&region!==h)cards=C.parseVideoCards(h,u);
    return{url:u,cards:cards,error:C.isBad(h)?'账号页返回异常或登录态失效':(!cards.length?'当前账号页已返回，但主视频列表尚未恢复或该列表为空':''),session:C.authFingerprint(),htmlLength:h.length};
  };
  C.accountIdentity=function(){
    var u=C.loginUrl(),h=C.fetchText(u,{force:true,ttl:0,auth:true,timeout:14000}),name=C.detectAccountName(h),profileUrl='',avatar='',a=C.allAnchors(h,u),i,ctx;
    for(i=0;i<a.length;i++){
      if(!/^\/profiles\/[^\/]+/i.test(pathOf(a[i].href)))continue;ctx=C.context(h,a[i].index,400,1200);if(/(?:account|current-user|profile|logout|my\s+profile)/i.test(ctx)){profileUrl=a[i].href;if(!name)name=C.clean(C.decode(a[i].text||a[i].title));avatar=C.imgFrom(ctx,a[i].href);break;}
    }
    return{name:name||'',profileUrl:profileUrl,avatar:avatar?C.image(avatar,profileUrl||u):'',html:h};
  };
  C.syncWebCookie=function(){
    var cookie=C.liveCookie();if(!cookie)return{ok:false,message:'未读取到 X5 登录 Cookie。请先打开官方账号页完成登录，再返回同步。'};
    var id=C.accountIdentity(),logged=/session_token(?:_auth)?=/i.test(cookie)||/\b(?:logout|sign out|my account|my profile)\b/i.test(C.strip(id.html));
    if(!logged)return{ok:false,message:'已读取 Cookie，但官网账号页仍未确认登录。请在 X5 完成登录后再同步。'};
    var st={enabled:true,name:id.name||'',profileUrl:id.profileUrl||'',avatar:id.avatar||'',fingerprint:C.authFingerprint(cookie),syncedAt:new Date().getTime()};
    if(S.writeJson)S.writeJson(S.ACCOUNT_FILE,st,18000);return{ok:true,name:st.name,profileUrl:st.profileUrl,fingerprint:st.fingerprint,message:st.name?('已连接当前 X5 账号：'+st.name):('已连接当前 X5 登录会话 · '+st.fingerprint)};
  };

  C.videoNumericId=function(html,url){var s=str(html),m=s.match(/data-videoid=["'](\d+)["']/i)||s.match(/["']video_id["']\s*[:=]\s*["']?(\d+)/i)||s.match(/\bvideoId\s*[:=]\s*["']?(\d+)/i);return m?m[1]:'';};
  C.commentCandidatesV6=function(html,url){
    var out=C.commentCandidates?C.commentCandidates(html,url):[],seen={},i,s=str(html),id=C.videoNumericId(html,url),re=/["']([^"']{0,180}comment[^"']{0,180})["']/ig,m,u;
    for(i=0;i<out.length;i++)seen[out[i]]=1;
    while((m=re.exec(s))&&out.length<24){u=C.clean(m[1]);if(!u)continue;u=u.replace(/\\\//g,'/');if(id)u=u.replace(/\{(?:video_?id|id)\}|%VIDEO_ID%|VIDEO_ID/ig,id);if(/^\//.test(u)||/^https?:\/\//i.test(u)){u=C.abs(u,url);if(u&&C.origin(u)===C.origin(url)&&!seen[u]){seen[u]=1;out.push(u);}}}
    return{urls:out,id:id};
  };
  var oldCommentsForVideo=C.commentsForVideo;
  C.commentsForVideo=function(url,html){
    html=html||C.fetchText(url,{force:true,ttl:0,auth:C.authEnabled(),timeout:14000});var first=oldCommentsForVideo?oldCommentsForVideo(url,html):{comments:[],candidates:[]};if(first.comments&&first.comments.length)return first;
    var probe=C.commentCandidatesV6(html,url),out=[],seen={},i,u,body,jv;
    function merge(a){for(var k=0;k<(a||[]).length;k++){var key=(a[k].user||'')+'|'+(a[k].text||'');if(key!=='|'&&!seen[key]){seen[key]=1;out.push(a[k]);}}}
    function jsonWalk(v,depth,base){if(depth>6||v===null||v===undefined)return;if(typeof v==='string'){if(v.indexOf('<')>=0)merge(C.parseComments(v,base));return;}if(Object.prototype.toString.call(v)==='[object Array]'){for(var q=0;q<v.length;q++)jsonWalk(v[q],depth+1,base);return;}if(typeof v==='object'){var user=C.clean(v.username||v.user_name||v.author_name||v.author||v.name||(v.user&&v.user.name)||''),text=C.clean(v.comment||v.message||v.body||v.text||v.content||''),time=C.clean(v.time||v.date||v.created_at||v.createdAt||''),avatar=C.clean(v.avatar||v.image||(v.user&&v.user.avatar)||'');if(user&&text&&text.indexOf('<')<0)merge([{user:C.decode(user),text:C.decode(text),time:C.decode(time),img:C.image(avatar,base),url:'',likes:C.clean(v.likes||v.votes||'')}]);for(var k in v)if(v.hasOwnProperty(k))jsonWalk(v[k],depth+1,base);}}
    for(i=0;i<probe.urls.length&&i<12&&out.length<120;i++){
      u=probe.urls[i];body=C.fetchText(u,{force:true,ttl:0,auth:C.authEnabled(),xhr:true,accept:'application/json, text/html, */*',timeout:9000});merge(C.parseComments(body,u));try{jv=JSON.parse(body);}catch(e){jv=null;}if(jv)jsonWalk(jv,0,u);
      if(!out.length&&probe.id){try{body=str(fetch(u,{timeout:9000,method:'POST',body:{video_id:probe.id,id:probe.id},headers:C.headers(u,C.authEnabled(),'application/json, text/html, */*')}));}catch(e2){body='';}merge(C.parseComments(body,u));try{jv=JSON.parse(body);}catch(e3){jv=null;}if(jv)jsonWalk(jv,0,u);}
    }
    if(out.length)return{comments:out.slice(0,120),candidates:probe.urls,videoId:probe.id};
    return{comments:[],candidates:probe.urls,videoId:probe.id};
  };
})();


/* module: apps/video/xvideos/releases/0.1.0-test.6/ui_feature_patch.js */
/* XVideos UI Feature Patch 0.1.0-test.6 */
(function(){
  if(typeof XVideosRemoteRuntime==='undefined'||typeof XVideosCore==='undefined')throw new Error('XVideos Test6 UI preflight failed');
  var R=XVideosRemoteRuntime,C=XVideosCore,A='';
  R.version='0.1.0-test.6';R.build=10106;
  function add(d,x){d.push(x);}function title(t){try{setPageTitle(C.decode(t));}catch(e){}}function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}function divider(d){add(d,{col_type:'line'});}function btn(d,t,url,on){add(d,{title:(on?'● ':'')+t,col_type:'flex_button',url:url,extra:{lineVisible:false}});}function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在官网打开',desc:url,col_type:'text_center_1',url:'web://'+url,extra:{lineVisible:false}});}function videoCard(c){return{title:C.decode(c.title||'Video'),desc:C.decode(c.desc||''),pic_url:c.img||'',url:C.page('xvideosDetail',{u:c.url}),col_type:'movie_2',extra:{id:'xv6_video_'+C.hash(c.url),lineVisible:false}};}function videos(d,a){for(var i=0;i<(a||[]).length;i++)add(d,videoCard(a[i]));}
  function creatorCard(p,kind){var label=kind==='channels'?'频道':kind==='profiles'?'创作者':'演员',desc=p.videoCount?(p.videoCount+' 个视频'):(p.desc||label);return{title:C.decode(p.title||label),desc:C.decode(desc),pic_url:p.img||__xvIcon('account.svg'),url:C.page('xvideosProfile',{u:p.url,k:kind}),col_type:'movie_2',extra:{id:'xv6_creator_'+C.hash(p.url),lineVisible:false}};}

  R.creators=function(){
    var kind=C.param('kind','pornstars'),q=C.clean(C.param('q','')),group=C.param('u',''),groupName=C.param('n',''),page=C.pageNo(),d=[],r,i;title(groupName||(kind==='channels'?'频道':kind==='profiles'?'创作者':'演员'));
    if(!group){
      btn(d,'演员',C.page('xvideosCreators',{kind:'pornstars'}),kind==='pornstars');btn(d,'频道',C.page('xvideosCreators',{kind:'channels'}),kind==='channels');btn(d,'创作者',C.page('xvideosCreators',{kind:'profiles'}),kind==='profiles');
      add(d,{title:'搜索'+(kind==='channels'?'频道':kind==='profiles'?'创作者':'演员'),desc:q||'输入名字',pic_url:__xvIcon('creators.svg'),col_type:'input',url:"(function(){var q=String(input||'').trim();return '"+C.page('xvideosCreators',{kind:kind})+"&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});
    }
    r=C.creatorList(kind,page,q,group||'');
    if(r.regions.length&&!group&&kind==='pornstars'){section(d,'地区筛选','只用于筛选演员，不再作为人物卡');for(i=0;i<r.regions.length;i++)add(d,{title:r.regions[i].name,col_type:'flex_button',url:C.page('xvideosCreators',{kind:'pornstars',u:r.regions[i].url,n:r.regions[i].name}),extra:{lineVisible:false}});}
    section(d,group?(groupName||'结果'):(kind==='channels'?'频道':kind==='profiles'?'创作者':'演员'),r.profiles.length?('当前页 '+r.profiles.length+' 项 · 双列'+(kind==='channels'?' · 优先显示视频数':'')):'当前页未识别到实体');
    for(i=0;i<r.profiles.length;i++)add(d,creatorCard(r.profiles[i],kind));if(!r.profiles.length&&page===1)empty(d,'暂无可识别实体','Test6 已严格按演员/频道/账号路径分离，不再用地区或导航项补数量。',r.url);setResult(d);
  };

  R.profile=function(){
    var u=C.param('u',''),kind=C.param('k',''),page=C.pageNo(),d=[],i;if(!u){empty(d,'缺少创作者地址','请重新进入。');setResult(d);return;}var x=C.profile(u,page);title(x.name);
    add(d,{title:C.decode(x.name),desc:C.decode(x.desc||'XVideos 创作者'),pic_url:x.img||__xvIcon('account.svg'),col_type:'movie_1_left_pic',url:'web://'+u,extra:{lineVisible:false}});
    var stats=x.stats||[],m={};for(i=0;i<stats.length;i++)m[stats[i].name]=stats[i].value;
    add(d,{title:'视频：'+(m['视频']||String(x.totalVideos||x.videos.length||0)),col_type:'text_2',url:'hiker://empty',extra:{lineVisible:false}});add(d,{title:'浏览：'+(m['浏览']||'—'),col_type:'text_2',url:'hiker://empty',extra:{lineVisible:false}});add(d,{title:'订阅：'+(m['订阅']||'—'),col_type:'text_2',url:'hiker://empty',extra:{lineVisible:false}});add(d,{title:'播放：'+(m['播放']||'—'),col_type:'text_2',url:'hiker://empty',extra:{lineVisible:false}});
    if(m['性别']||m['年龄'])section(d,'资料',[m['性别']?('性别 '+m['性别']):'',m['年龄']?('年龄 '+m['年龄']):''].filter(function(v){return!!v;}).join(' · '));
    if(x.desc){section(d,'简介','');add(d,{title:C.decode(x.desc),col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});}
    section(d,'视频',x.totalVideos?('共 '+x.totalVideos+' 个 · 当前页 '+x.videos.length+' 个'):('当前页 '+x.videos.length+' 个'));videos(d,x.videos);
    if(!x.videos.length)empty(d,'主页视频仍未恢复','已同时尝试 /videos/best/<page> JSON/HTML、转义载荷解包以及 POST fallback；若本轮仍为空，下一轮直接依据该账号返回载荷诊断继续定向适配。',x.videoUrl||u);divider(d);add(d,{title:'官网主页',pic_url:__xvIcon('globe.svg'),col_type:'text_center_1',url:'web://'+u,extra:{lineVisible:false}});setResult(d);
  };

  R.comments=function(){
    var u=C.param('u',''),n=C.decode(C.param('n','视频评论'));title('评论');var d=[],h=C.fetchText(u,{force:true,ttl:0,auth:C.authEnabled(),timeout:14000}),r=C.commentsForVideo(u,h),a=r.comments||[],i,c;section(d,n,a.length?('已恢复 '+a.length+' 条真实评论'):'详情能识别评论数量，但正文仍未由当前返回恢复');
    for(i=0;i<a.length;i++){c=a[i];add(d,{title:C.decode(c.user)+(c.time?' · '+C.decode(c.time):''),desc:C.decode(c.text)+(c.likes?('\n赞 '+c.likes):''),pic_url:c.img||__xvIcon('account.svg'),col_type:'avatar',url:c.url?C.page('xvideosProfile',{u:c.url}):'hiker://empty',extra:{lineVisible:false}});}
    if(!a.length){add(d,{title:'原生评论尚未恢复',desc:'Test6 已扩大到内联脚本评论 URL、真实 video_id、GET/POST AJAX 两种请求方式；当前仍不制造伪评论。'+(r.videoId?'\n视频ID：'+r.videoId:'')+(r.candidates&&r.candidates.length?'\n候选接口：'+r.candidates.length+' 个':''),col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});add(d,{title:'官网评论',desc:'在当前 X5 登录态查看原站评论',pic_url:__xvIcon('comments.svg'),col_type:'text_center_1',url:'x5://'+u+'#comments',extra:{lineVisible:false}});}setResult(d);
  };

  R.account=function(){
    title('我的 XVideos');var d=[],ready=C.accountReady(),st=C.accountState?C.accountState():{},identity;if(!ready){section(d,'账号会话未连接','请先在官方 /account 页完成登录并同步当前 X5 会话。');add(d,{title:'去登录',pic_url:__xvIcon('account.svg'),col_type:'text_center_1',url:C.page('xvideosLogin'),extra:{lineVisible:false}});setResult(d);return;}
    identity=C.accountIdentity();section(d,'当前账号',(identity.name||C.accountName()||'已登录')+' · '+C.authFingerprint());
    if(identity.profileUrl)add(d,{title:identity.name||'我的主页',desc:'官方个人主页',pic_url:identity.avatar||__xvIcon('account.svg'),col_type:'avatar',url:C.page('xvideosProfile',{u:identity.profileUrl,k:'profiles'}),extra:{lineVisible:false}});
    add(d,{title:'喜欢',desc:'Videos I Like',pic_url:__xvIcon('favorite.svg'),col_type:'icon_small_4',url:C.page('xvideosAccountList',{kind:'liked',n:'喜欢的视频'}),extra:{lineVisible:false}});add(d,{title:'稍后看',desc:'Watch Later',pic_url:__xvIcon('watchlater.svg'),col_type:'icon_small_4',url:C.page('xvideosAccountList',{kind:'watchlater',n:'稍后观看'}),extra:{lineVisible:false}});add(d,{title:'观看历史',desc:'History',pic_url:__xvIcon('history.svg'),col_type:'icon_small_4',url:C.page('xvideosAccountList',{kind:'history',n:'观看历史'}),extra:{lineVisible:false}});add(d,{title:'推荐',desc:'账号推荐流',pic_url:__xvIcon('best.svg'),col_type:'icon_small_4',url:C.page('xvideosAccountList',{kind:'recommended',n:'推荐视频'}),extra:{lineVisible:false}});divider(d);
    add(d,{title:'官网账号页',desc:'用 X5 核对当前登录身份',col_type:'text_1',url:'x5://'+C.loginUrl(),extra:{lineVisible:false}});add(d,{title:'重新同步会话',desc:'切换官网账号后使用',col_type:'text_1',url:$(C.loginUrl()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var r=XVideosCore.syncWebCookie();return'toast://'+r.message;},C.bootstrap),extra:{lineVisible:false}});add(d,{title:'退出小程序会话',desc:'只清本程序文件状态，不删除 X5 官网 Cookie',col_type:'text_1',url:$(C.loginUrl()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();XVideosCore.logoutLocal();return XVideosCore.page('xvideosLogin');},C.bootstrap),extra:{lineVisible:false}});setResult(d);
  };

  R.accountList=function(){var kind=C.param('kind','history'),n=C.param('n','账号视频'),page=C.pageNo();title(n);var d=[];if(!C.accountReady()){empty(d,'需要登录','请先同步 XVideos 官方 X5 会话。',C.loginUrl());setResult(d);return;}if(page===1)section(d,n,(C.accountName()?C.accountName()+' · ':'')+'会话 '+C.authFingerprint());var r=C.accountVideos(kind,page);videos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'该账号列表暂未解析到视频',r.error||'请在 X5 官网核对当前账号与列表内容。',r.url);setResult(d);};
})();


/* module: apps/video/xvideos/releases/0.1.0-test.7/core_protocol_patch.js */
/* XVideos Core Protocol Patch 0.1.0-test.7 */
(function(){
  if(typeof XVideosCore==='undefined')throw new Error('XVideosCore missing before Test7 patch');
  var C=XVideosCore;
  C.version='0.1.0-test.7';C.build=10107;
  C.bootstrap='';

  function str(v){return v===undefined||v===null?'':String(v);}
  function arr(v){return Object.prototype.toString.call(v)==='[object Array]'?v:[];}
  function trim(v){return C.clean(v);}
  function rootProfileUrl(url){
    var u=str(url).split('#')[0].split('?')[0].replace(/\/+$/,'');
    u=u.replace(/\/videos\/(?:best|new)(?:\/[^\/]+)?\/\d+$/i,'');
    u=u.replace(/\/videos\/(?:best|new)$/i,'');
    return u.replace(/\/+$/,'');
  }
  function pathOf(u){return str(u).replace(/^https?:\/\/[^\/]+/i,'').split(/[?#]/)[0];}
  function defaultAvatar(u){return /(?:default|placeholder|no[_-]?(?:photo|avatar|image)|silhouette|anonymous|profile[_-]?(?:blank|default))/i.test(str(u));}

  C.apiHeadersV7=function(ref,auth,accept){
    var h=C.headers(ref||C.base()+'/',!!auth,accept||'application/json, text/plain, */*');
    h['Accept']=accept||'application/json, text/plain, */*';
    h['Accept-Language']='en-US,en;q=0.9';
    h['Referer']=ref||C.base()+'/';
    h['X-Requested-With']='XMLHttpRequest';
    h['Connection']='keep-alive';
    h['Sec-Fetch-Dest']='empty';
    h['Sec-Fetch-Mode']='cors';
    h['Sec-Fetch-Site']='same-origin';
    var ck='';try{ck=auth&&C.liveCookie?C.liveCookie():'';}catch(e){ck='';}if(ck)h.Cookie=ck;
    return h;
  };

  C.apiRequestV7=function(url,opt){
    opt=opt||{};var h=C.apiHeadersV7(opt.ref||C.base()+'/',!!opt.auth,opt.accept||'application/json, text/plain, */*'),o={timeout:opt.timeout||14000,headers:h},body='';
    if(opt.method){o.method=String(opt.method).toUpperCase();}
    if(o.method==='POST'){
      h['Content-Type']=opt.contentType||'application/x-www-form-urlencoded; charset=UTF-8';
      o.body=opt.body===undefined?'':opt.body;
    }
    try{body=str(fetch(url,o));}catch(e){body='';}
    return body;
  };

  function apiVideoCard(o,ref){
    if(!o||typeof o!=='object')return null;
    var eid=trim(o.eid||o.video_id||o.videoId||o.id||''),u=trim(o.u||o.url||o.video_url||o.videoUrl||o.href||o.link||''),title,img,dur,views,pn,pu,pv;
    if(u)u=C.abs(str(u).replace(/\\\//g,'/'),C.base()+'/');
    if((!u||!C.isVideoLink(u))&&eid)u=C.base()+'/video.'+eid+'/_';
    if(!u||!C.isVideoLink(u))return null;
    title=trim(C.decode(o.tf||o.t||o.title||o.name||''));if(!title)title=eid?('Video '+eid):'Video';
    img=trim(o.i||o.thumbnail_url||o.thumbnailUrl||o.thumbnail||o.thumb_url||o.thumb||o.image||o.img||'');img=C.abs(str(img).replace(/\\\//g,'/'),u);
    dur=trim(o.d||o.length||o.duration||o.duration_str||o.durationStr||'');
    views=trim(o.views||o.view_count||o.viewCount||o.n||'');
    pn=trim(o.pn||o.uploader_name||o.uploaderName||o.author||'');
    pu=trim(o.pu||o.uploader_url||o.uploaderUrl||o.author_url||'');if(pu)pu=C.abs(str(pu).replace(/\\\//g,'/'),C.base()+'/');
    pv=trim(o.pvv||o.preview_video_url||o.previewVideoUrl||o.preview||'');if(pv)pv=C.abs(str(pv).replace(/\\\//g,'/'),u);
    return{url:u,title:title,rawImg:img,img:C.image(img,u),duration:dur,views:views,preview:pv,uploader:pn,uploaderUrl:pu,desc:[dur,views?(views+' views'):'',pn].filter(function(x){return!!x;}).join(' · ')};
  }

  C.parseApiVideoPayloadV7=function(body,ref){
    var raw=str(body).replace(/^\uFEFF/,''),j=null,videos=[],cards=[],seen={},total=0,perPage=0,currentPage=0,hasMore=null,code=null,i,k,c,extra=[];
    try{j=JSON.parse(raw);}catch(e){j=null;}
    if(j!==null){
      if(Object.prototype.toString.call(j)==='[object Array]')videos=j;
      else if(typeof j==='object'){
        code=j.code;
        total=parseInt(j.nb_videos||j.total_videos||j.totalVideos||j.total||j.count||0,10)||0;
        perPage=parseInt(j.nb_per_page||j.per_page||j.perPage||0,10)||0;
        currentPage=parseInt(j.current_page||j.currentPage||0,10)||0;
        if(j.hasMoreVideos!==undefined)hasMore=!!j.hasMoreVideos;
        if(Object.prototype.toString.call(j.videos)==='[object Array]')videos=j.videos;
        else if(j.videos&&typeof j.videos==='object'){
          if(j.videos.eid||j.videos.u||j.videos.url)videos=[j.videos];
          else for(k in j.videos)if(j.videos.hasOwnProperty(k)&&j.videos[k]&&typeof j.videos[k]==='object')videos.push(j.videos[k]);
        }
        extra=[j.html,j.content,j.items_html,j.videos_html,j.template,j.data&&j.data.html];
      }
    }
    for(i=0;i<videos.length;i++){c=apiVideoCard(videos[i],ref);if(c&&!seen[c.url]){seen[c.url]=1;cards.push(c);}}
    for(i=0;i<extra.length;i++)if(typeof extra[i]==='string'&&extra[i].indexOf('<')>=0){var a=C.parseVideoCards(extra[i],ref),z;for(z=0;z<a.length;z++)if(a[z]&&!seen[a[z].url]){seen[a[z].url]=1;cards.push(a[z]);}}
    if(!cards.length&&raw.indexOf('<')>=0){var b=C.parseVideoCards(raw,ref),q;for(q=0;q<b.length;q++)if(b[q]&&!seen[b[q].url]){seen[b[q].url]=1;cards.push(b[q]);}}
    return{cards:cards,total:total,perPage:perPage,currentPage:currentPage,hasMore:hasMore,code:code,json:j,raw:raw};
  };

  C.profileVideos=function(url,page){
    var p=Math.max(0,(parseInt(page,10)||1)-1),base=rootProfileUrl(url),path=pathOf(base),form='main_cats%5B%5D=straight&main_cats%5B%5D=shemale&main_cats%5B%5D=gay',cands=[],best={cards:[],total:0,perPage:0,raw:'',url:'',source:''},i,it,body,x;
    if(/^\/channels\//i.test(path)||/^\/amateur-channels\//i.test(path)){
      cands.push({url:base+'/videos/best/straight/'+p,method:'POST',body:form,ref:base,source:'channel-best-straight'});
      cands.push({url:base+'/videos/new/'+p,method:'POST',body:'',ref:base,source:'channel-new'});
      cands.push({url:base+'/videos/best/'+p,method:'GET',ref:base,source:'channel-best'});
    }else{
      cands.push({url:base+'/videos/best/'+p,method:'GET',ref:base,source:'profile-best-get'});
      cands.push({url:base+'/videos/best/'+p,method:'POST',body:'',ref:base,source:'profile-best-post'});
      cands.push({url:base+'/videos/new/'+p,method:'POST',body:'',ref:base,source:'profile-new'});
      cands.push({url:base+'/videos/best/straight/'+p,method:'POST',body:form,ref:base,source:'profile-best-straight'});
    }
    for(i=0;i<cands.length;i++){
      it=cands[i];body=C.apiRequestV7(it.url,{method:it.method,body:it.body,ref:it.ref,auth:C.authEnabled(),timeout:12000});if(!body)continue;
      x=C.parseApiVideoPayloadV7(body,it.url);if(x.total&&!best.total)best.total=x.total;if(x.perPage&&!best.perPage)best.perPage=x.perPage;if(body.length>best.raw.length){best.raw=body;best.url=it.url;best.source=it.source;}
      if(x.cards.length){best.cards=x.cards;best.total=x.total||best.total;best.perPage=x.perPage||best.perPage;best.raw=body;best.url=it.url;best.source=it.source;break;}
    }
    if(!best.cards.length&&typeof fetchCodeByWebView==='function'){
      try{
        var rendered=fetchCodeByWebView(base+'#_tabVideos',{headers:C.headers(base,C.authEnabled()),blockRules:['.mp4','.m3u8','videopreview'],timeout:12000,checkJs:$.toString(function(){try{var a=document.querySelectorAll('div.frame-block');return a&&a.length?a.length:null;}catch(e){return null;}})}),webCards=C.parseVideoCards(rendered,base),w;
        if(webCards.length){best.cards=[];for(w=0;w<webCards.length&&w<80;w++)best.cards.push(webCards[w]);best.raw=rendered;best.url=base+'#_tabVideos';best.source='webview-tab-videos';}
      }catch(e2){}
    }
    return{url:best.url||base+'/videos/best/'+p,cards:best.cards,total:best.total,perPage:best.perPage,raw:best.raw,source:best.source};
  };

  var oldProfile=C.profile;
  C.profile=function(url,page,seed){
    var x=oldProfile(url,page),raw=trim(x.rawImg||''),fallback=trim(seed||'');
    if((!raw||defaultAvatar(raw))&&fallback){x.rawImg=fallback;x.img=C.image(fallback,url);}
    if((!x.rawImg||defaultAvatar(x.rawImg))&&x.videos&&x.videos.length&&x.videos[0].rawImg){x.rawImg=x.videos[0].rawImg;x.img=C.image(x.rawImg,url);}
    return x;
  };

  C.regionDisplayV7=function(name,url){
    var s=(trim(name)+' '+pathOf(url)).toLowerCase(),m=[
      [/\b(?:china|chinese|cn)\b|中国/,'中国'],[/\b(?:thailand|thai|th)\b|泰国/,'泰国'],[/\b(?:japan|japanese|jp)\b|日本/,'日本'],[/\b(?:taiwan|taiwanese|tw)\b|台湾/,'台湾'],[/\b(?:korea|korean|kr)\b|韩国/,'韩国'],[/\b(?:usa|us|united[-_ ]states|american)\b|美国/,'美国'],[/\b(?:france|french|fr)\b|法国/,'法国'],[/\b(?:uk|united[-_ ]kingdom|british|gb)\b|英国/,'英国'],[/\b(?:germany|german|de)\b|德国/,'德国'],[/\b(?:spain|spanish|es)\b|西班牙/,'西班牙'],[/\b(?:italy|italian|it)\b|意大利/,'意大利'],[/\b(?:brazil|brazilian|br)\b|巴西/,'巴西'],[/\b(?:russia|russian|ru)\b|俄罗斯/,'俄罗斯'],[/\b(?:india|indian|in)\b|印度/,'印度'],[/\b(?:mexico|mexican|mx)\b|墨西哥/,'墨西哥'],[/\b(?:philippines|filipina|filipino|ph)\b|菲律宾/,'菲律宾'],[/\b(?:vietnam|vietnamese|vn)\b|越南/,'越南'],[/\b(?:asia|asian)\b|亚洲/,'亚洲']
    ],i;for(i=0;i<m.length;i++)if(m[i][0].test(s))return m[i][1];return'';
  };
  var oldCreatorList=C.creatorList;
  C.creatorList=function(kind,page,q,urlOverride){
    var r=oldCreatorList(kind,page,q,urlOverride),out=[],seen={},i,n;
    if(kind==='pornstars'&&r.regions){for(i=0;i<r.regions.length;i++){n=C.regionDisplayV7(r.regions[i].name,r.regions[i].url);if(!n||seen[n])continue;seen[n]=1;out.push({name:n,url:r.regions[i].url});}r.regions=out;}
    return r;
  };

  C.fetchAccountPage=function(url){
    var body=C.apiRequestV7(url,{method:'POST',body:'',ref:C.base()+'/',auth:true,timeout:14000}),x=C.parseApiVideoPayloadV7(body,url);
    if(!body||(!x.cards.length&&x.json===null&&body.length<120))body=C.apiRequestV7(url,{method:'GET',ref:C.base()+'/',auth:true,accept:'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8',timeout:14000});
    return body;
  };
  C.accountVideos=function(kind,page){
    var u=C.accountUrl(kind,page);if(!u)return{url:'',cards:[],error:'未知账号列表'};
    var h=C.fetchAccountPage(u),api=C.parseApiVideoPayloadV7(h,u),cards=api.cards,region,loginHtml=false,rendered='';
    if(!cards.length&&h){region=C.mainVideoRegion?C.mainVideoRegion(h):h;cards=C.parseVideoCards(region,u);if(!cards.length&&region!==h)cards=C.parseVideoCards(h,u);}
    loginHtml=!!(h&&/(?:login|sign[ -]?in|connexion|iniciar sesi[oó]n)/i.test(C.strip(h).slice(0,4000))&&!/frame-block|"videos"\s*:/i.test(h));
    if(!cards.length&&!loginHtml&&typeof fetchCodeByWebView==='function'){
      try{rendered=fetchCodeByWebView(u,{headers:C.headers(C.base()+'/',true),blockRules:['.mp4','.m3u8','videopreview'],timeout:11000,checkJs:$.toString(function(){try{var a=document.querySelectorAll('div.frame-block');return a&&a.length?a.length:null;}catch(e){return null;}})});cards=C.parseVideoCards(rendered,u);}catch(e){}
    }
    return{url:u,cards:cards,error:!h?'账号列表请求没有返回内容':(loginHtml?'官网登录态未传递到原生请求':(!cards.length?'当前账号列表返回成功，但本页没有可解析视频':'')),session:C.authFingerprint(),htmlLength:h?h.length:0,apiCode:api.code,apiTotal:api.total,source:cards.length?(api.cards.length?'account-json':(rendered?'account-webview':'account-html')):''};
  };

  C.parseRenderedCommentsV7=function(html,url){
    var s=str(html),out=C.parseComments(s,url),seen={},a=C.allAnchors(s,url),i,j,ctx,user,text,nodes,cand,key,href,img,time,likes;
    if(out.length)return out;
    for(i=0;i<a.length&&out.length<120;i++){
      href=a[i].href;if(!/\/(?:profiles|channels|pornstars)\//i.test(pathOf(href)))continue;ctx=C.context(s,a[i].index,120,3600);if(!/(?:report|reply|comment|like|vote)/i.test(C.strip(ctx)))continue;
      user=trim(C.decode(a[i].text||a[i].title));if(!user||user.length>80)continue;text='';nodes=ctx.match(/<p\b[^>]*>[\s\S]*?<\/p>/ig)||[];
      for(j=0;j<nodes.length;j++){cand=C.strip(nodes[j]);if(cand.length>text.length&&cand.length>2&&cand.length<1800&&cand!==user&&!/^(?:report|reply|like|unlike|more|less)$/i.test(cand))text=cand;}
      if(!text){var tm=ctx.match(/<(?:div|span)[^>]+class=["'][^"']*(?:text|message|body)[^"']*["'][^>]*>([\s\S]*?)<\/(?:div|span)>/i);if(tm)text=C.strip(tm[1]);}
      if(!text)continue;key=user+'|'+text;if(seen[key])continue;seen[key]=1;img=C.imgFrom(ctx,url);var dm=ctx.match(/<(?:span|small|time)[^>]*>([^<]*(?:ago|前|hour|day|week|month|year)[^<]*)</i);time=dm?C.strip(dm[1]):'';var lm=ctx.match(/(?:like|vote)[\s\S]{0,120}?([\d,.]+\s*[KMB]?)/i);likes=lm?C.strip(lm[1]):'';out.push({user:user,text:C.decode(text),time:time,img:C.image(img,url),url:href,likes:likes});
    }
    return out;
  };

  C.renderedCommentHtmlV7=function(url){
    if(typeof fetchCodeByWebView!=='function')return'';var h=C.headers(url,C.authEnabled()),html='';
    try{html=str(fetchCodeByWebView(url+'#comments',{headers:h,blockRules:['.mp4','.m3u8','videopreview','videothumbs'],timeout:15000,checkJs:$.toString(function(){try{var b=document.querySelector('button.comments.tab-button,button.tab-button.comments,[data-tab*=comment],a[href="#comments"],a[href*="#comment"]');if(b&&!window.__hk_xv_c7){window.__hk_xv_c7=1;try{b.click();}catch(e){}}var a=document.querySelectorAll('[class*=comment], [id*=comment]');if(a&&a.length){for(var i=0;i<a.length;i++){var t=(a[i].innerText||'').trim();if(t.length>8&&!/^comments?\s*\d*$/i.test(t))return a.length;}}return null;}catch(e2){return null;}})}));}catch(e3){html='';}
    return html;
  };

  C.commentsForVideo=function(url,html){
    html=html||C.fetchText(url,{force:true,ttl:0,auth:C.authEnabled(),timeout:14000});var direct=C.parseComments(html,url);if(direct.length)return{comments:direct,candidates:[],videoId:C.videoNumericId?C.videoNumericId(html,url):'',source:'detail-html'};
    var rendered=C.renderedCommentHtmlV7(url),out=rendered?C.parseRenderedCommentsV7(rendered,url):[];if(out.length)return{comments:out.slice(0,120),candidates:[],videoId:C.videoNumericId?C.videoNumericId(html,url):'',source:'rendered-webview',renderedLength:rendered.length};
    var probe=C.commentCandidatesV6?C.commentCandidatesV6(html,url):{urls:[],id:''},i,body,merged=[],seen={};
    function add(list){for(var q=0;q<(list||[]).length;q++){var k=(list[q].user||'')+'|'+(list[q].text||'');if(k!=='|'&&!seen[k]){seen[k]=1;merged.push(list[q]);}}}
    for(i=0;i<probe.urls.length&&i<3&&!merged.length;i++){body=C.apiRequestV7(probe.urls[i],{method:'GET',ref:url,auth:C.authEnabled(),timeout:8000});add(C.parseComments(body,probe.urls[i]));if(!merged.length&&probe.id){body=C.apiRequestV7(probe.urls[i],{method:'POST',body:C.form({video_id:probe.id,id:probe.id}),ref:url,auth:C.authEnabled(),timeout:8000});add(C.parseComments(body,probe.urls[i]));}}
    return{comments:merged.slice(0,120),candidates:probe.urls||[],videoId:probe.id||'',source:merged.length?'ajax':'none',renderedLength:rendered.length};
  };
})();


/* module: apps/video/xvideos/releases/0.1.0-test.7/ui_protocol_patch.js */
/* XVideos UI Protocol Patch 0.1.0-test.7 */
(function(){
  if(typeof XVideosRemoteRuntime==='undefined'||typeof XVideosCore==='undefined')throw new Error('XVideos Test7 UI preflight failed');
  var R=XVideosRemoteRuntime,C=XVideosCore,A='';
  R.version='0.1.0-test.7';R.build=10107;

  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(C.decode(t));}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function divider(d){add(d,{col_type:'line'});}
  function btn(d,t,url,on){add(d,{title:(on?'● ':'')+t,col_type:'flex_button',url:url,extra:{lineVisible:false}});}
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在官网打开',desc:url,col_type:'text_center_1',url:'web://'+url,extra:{lineVisible:false}});}
  function videoCard(c){return{title:C.decode(c.title||'Video'),desc:C.decode(c.desc||''),pic_url:c.img||'',url:C.page('xvideosDetail',{u:c.url}),col_type:'movie_2',extra:{id:'xv7_video_'+C.hash(c.url),lineVisible:false}};}
  function videos(d,a){for(var i=0;i<(a||[]).length;i++)add(d,videoCard(a[i]));}
  function creatorCard(p,kind){
    var label=kind==='channels'?'频道':kind==='profiles'?'创作者':'演员',meta=[];
    if(p.videoCount)meta.push(p.videoCount+' 个视频');
    if(p.subscribers)meta.push(p.subscribers+' 订阅');
    if(!meta.length&&p.desc)meta.push(p.desc);
    if(!meta.length)meta.push(label);
    return{title:C.decode(p.title||label),desc:C.decode(meta.join(' · ')),pic_url:p.img||__xvIcon('account.svg'),url:C.page('xvideosProfile',{u:p.url,k:kind,seed:p.rawImg||''}),col_type:'movie_2',extra:{id:'xv7_creator_'+C.hash(p.url),lineVisible:false}};
  }
  function cleanStat(v,label){
    v=C.clean(C.decode(v||''));
    if(!v)return'';
    if(label==='年龄')v=v.replace(/^(?:年龄|age)\s*[:：]?\s*/i,'');
    if(label==='性别')v=v.replace(/^(?:性别|sex|gender)\s*[:：]?\s*/i,'');
    return v;
  }

  R.creators=function(){
    var kind=C.param('kind','pornstars'),q=C.clean(C.param('q','')),group=C.param('u',''),groupName=C.param('n',''),page=C.pageNo(),d=[],r,i;
    title(groupName||(kind==='channels'?'频道':kind==='profiles'?'创作者':'演员'));
    if(!group){
      btn(d,'演员',C.page('xvideosCreators',{kind:'pornstars'}),kind==='pornstars');
      btn(d,'频道',C.page('xvideosCreators',{kind:'channels'}),kind==='channels');
      btn(d,'创作者',C.page('xvideosCreators',{kind:'profiles'}),kind==='profiles');
      add(d,{title:'搜索'+(kind==='channels'?'频道':kind==='profiles'?'创作者':'演员'),desc:q||'输入名字',pic_url:__xvIcon('creators.svg'),col_type:'input',url:"(function(){var q=String(input||'').trim();return '"+C.page('xvideosCreators',{kind:kind})+"&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});
    }
    r=C.creatorList(kind,page,q,group||'');
    if(r.regions&&r.regions.length&&!group&&kind==='pornstars'){
      section(d,'地区筛选','只用于筛选演员 · 已合并官网同义地区标签');
      for(i=0;i<r.regions.length;i++)add(d,{title:r.regions[i].name,col_type:'flex_button',url:C.page('xvideosCreators',{kind:'pornstars',u:r.regions[i].url,n:r.regions[i].name}),extra:{lineVisible:false}});
    }
    section(d,group?(groupName||'结果'):(kind==='channels'?'频道':kind==='profiles'?'创作者':'演员'),r.profiles.length?('当前页 '+r.profiles.length+' 项 · 双列'+(kind==='channels'?' · 显示视频数':'')):'当前页未识别到实体');
    for(i=0;i<r.profiles.length;i++)add(d,creatorCard(r.profiles[i],kind));
    if(!r.profiles.length&&page===1)empty(d,'暂无可识别实体','当前只接受与页面类型匹配的真实账号路径。',r.url);
    setResult(d);
  };

  R.profile=function(){
    var u=C.param('u',''),kind=C.param('k',''),seed=C.param('seed',''),page=C.pageNo(),d=[],i;
    if(!u){empty(d,'缺少创作者地址','请重新进入。');setResult(d);return;}
    var x=C.profile(u,page,seed);title(x.name);
    add(d,{title:C.decode(x.name),desc:C.decode(x.desc||'XVideos 创作者'),pic_url:x.img||__xvIcon('account.svg'),col_type:'movie_1_left_pic',url:'web://'+u,extra:{lineVisible:false}});
    var stats=x.stats||[],m={};for(i=0;i<stats.length;i++)m[stats[i].name]=stats[i].value;
    add(d,{title:'视频：'+(m['视频']||String(x.totalVideos||x.videos.length||0)),col_type:'text_2',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'浏览：'+(m['浏览']||'—'),col_type:'text_2',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'订阅：'+(m['订阅']||'—'),col_type:'text_2',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'播放：'+(m['播放']||'—'),col_type:'text_2',url:'hiker://empty',extra:{lineVisible:false}});
    var sex=cleanStat(m['性别'],'性别'),age=cleanStat(m['年龄'],'年龄'),info=[];
    if(sex)info.push('性别 '+sex);if(age)info.push('年龄 '+age);
    if(info.length)section(d,'资料',info.join(' · '));
    if(x.desc){section(d,'简介','');add(d,{title:C.decode(x.desc),col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});}
    section(d,'视频',x.totalVideos?('共 '+x.totalVideos+' 个 · 当前页 '+x.videos.length+' 个'):('当前页 '+x.videos.length+' 个'));
    videos(d,x.videos);
    if(!x.videos.length)empty(d,'主页视频暂未恢复','Test7 已按官网 JSON 短字段 eid/u/t/tf/i/d 直接解析，并尝试当前 /videos/new 与 /videos/best 协议。',x.videoUrl||u);
    divider(d);add(d,{title:'官网主页',pic_url:__xvIcon('globe.svg'),col_type:'text_center_1',url:'web://'+u,extra:{lineVisible:false}});
    setResult(d);
  };

  R.comments=function(){
    var u=C.param('u',''),n=C.decode(C.param('n','视频评论'));title('评论');var d=[],h=C.fetchText(u,{force:true,ttl:0,auth:C.authEnabled(),timeout:14000}),r=C.commentsForVideo(u,h),a=r.comments||[],i,c;
    section(d,n,a.length?('已恢复 '+a.length+' 条原站评论'):'原站评论正文仍未恢复');
    for(i=0;i<a.length;i++){
      c=a[i];add(d,{title:C.decode(c.user)+(c.time?' · '+C.decode(c.time):''),desc:C.decode(c.text)+(c.likes?('\n赞 '+c.likes):''),pic_url:c.img||__xvIcon('account.svg'),col_type:'avatar',url:c.url?C.page('xvideosProfile',{u:c.url}):'hiker://empty',extra:{lineVisible:false}});
    }
    if(!a.length){
      add(d,{title:'动态评论仍未命中',desc:'Test7 已从“猜 AJAX 地址”改为优先加载当前视频的 WebView 动态 DOM，再解析真实评论节点；如果这里仍为空，说明当前设备返回的评论结构还需要下一轮针对实机 DOM 继续适配。',col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});
      add(d,{title:'官网评论',desc:'在当前 X5 会话中查看原站评论',pic_url:__xvIcon('comments.svg'),col_type:'text_center_1',url:'x5://'+u+'#comments',extra:{lineVisible:false}});
    }
    setResult(d);
  };

  R.accountList=function(){
    var kind=C.param('kind','history'),n=C.param('n','账号视频'),page=C.pageNo();title(n);var d=[];
    if(!C.accountReady()){empty(d,'需要登录','请先在 XVideos 官方账号页登录，再同步当前 X5 会话。',C.loginUrl());setResult(d);return;}
    if(page===1)section(d,n,(C.accountName()?C.accountName()+' · ':'')+'会话 '+C.authFingerprint());
    var r=C.accountVideos(kind,page);videos(d,r.cards);
    if(!r.cards.length&&page===1){
      section(d,'当前列表未恢复',r.error||'官网返回中没有可解析视频。');
      add(d,{title:'重新同步 X5 会话',desc:'官网已登录但原生列表为空时先重新同步一次',col_type:'text_1',url:$(C.loginUrl()).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/XVideos/main.js"));var XVideosCore=__m.core();var x=XVideosCore.syncWebCookie();return'toast://'+x.message;},C.bootstrap),extra:{lineVisible:false}});
      add(d,{title:'在官网打开',desc:r.url,col_type:'text_center_1',url:'x5://'+r.url,extra:{lineVisible:false}});
    }
    setResult(d);
  };
})();



(function(){
  if(typeof XVideosCore!=='object'||typeof XVideosRemoteRuntime!=='object')throw new Error('XVideos 本地核心未就绪');
  XVideosCore.version="0.2.0-test.1";
  XVideosCore.build=10202;
  XVideosCore.localCorePath="hiker://files/tiankong/XVideos/main.js";
  XVideosRemoteRuntime.version="0.2.0-test.1";
  XVideosRemoteRuntime.build=10202;
  XVideosRemoteRuntime.statusPage=function(){
    setPageTitle('XVideos · Tiankong 本地化诊断');
    setResult([
      {title:'XVideos '+"0.2.0-test.1",desc:'Build '+10202+' · Tiankong 完整本地闭包（15 模块 + 24 SVG 图标，零 GitHub 运行期依赖）\n目录：'+"hiker://files/tiankong/XVideos/main.js",col_type:'long_text',url:'hiker://empty'},
      {title:'本地程序安装 / 修复',desc:'重新安装或修复本地 main.js，完整保留收藏、历史与登录会话',col_type:'text_1',url:'hiker://page/ruleRepoUpdate?rule=&simple=true'}
    ]);
  };
})();


var __rt=XVideosRemoteRuntime.module();

return{version:"0.2.0-test.1",build:10202,corePath:"hiker://files/tiankong/XVideos/main.js",core:function(){return XVideosCore;},runtime:function(){return XVideosRemoteRuntime;},module:function(){return __rt;},home:function(){return __rt.home();},search:function(){return __rt.search();},route:function(){return __rt.route?__rt.route():__rt.home();},statusPage:function(){return XVideosRemoteRuntime.statusPage();}};

})()

// Lahat ng text nandito. Dito ka mag-edit, hindi sa ibang file.

const START = new Date(2020, 11, 15); // Dec 15, 2020

// cat: rides, dates, kulit, una
const PHOTOS = [
  ['senior-high','una','Senior high pa tayo dito bebe. Hindi ko pa alam na aabot tayo ng ganito katagal, pero buti na lang umabot.'],
  ['hearts-filter','una','Yung may mga puso sa ulo natin. Ang cute mo na talaga noon pa, ako lang yung nagbago haha.'],
  ['timezone-booth','una','Timezone days! Anim na shots, iba iba trip natin, pero ikaw pa din pinakamaganda sa lahat.'],
  ['instax-dinner','una','Isang instax lang to pero tinatago ko yung pakiramdam. Ang saya kumain basta ikaw kaharap.'],
  ['faceswap','una','Nagpalit tayo ng mukha baby hahaha. Kahit anong itsura, ikaw pa din pipiliin ko.'],
  ['halik-sa-ulo','una','Yung mga tahimik na moment na ganito, dito ako pinaka kampante.'],

  ['ride-peace','rides','Peace sign ka pa habang nakakurbada tayo haha. Masaya ako, nag enjoy ako, at nakakawala talaga ng stress pag kasama ka sa rides.'],
  ['ride-lean','rides','Kahit nakahiga na yung motor, ang higpit ng kapit mo. Thank you sa tiwala baby, iingatan kita lagi.'],
  ['ride-kurbada','rides','Paborito kong kalsada yung kahit saan basta nasa likod kita.'],
  ['roadside-ride','rides','Pahinga muna sa gilid ng daan. Pagod sa byahe pero hindi nakakapagod pag ikaw kasama.'],
  ['night-ride-selfie','rides','Night ride! Yakap mo yung pinaka masarap na pangontra sa lamig.'],
  ['tatlong-kuha','rides','Tatlong kuha, tatlong mood. Lahat yan mahal ko.'],
  ['tanaw-bundok','rides','Ang ganda ng view bebe, tapos may bundok pa sa likod.'],

  ['photostrip-cats','dates','Twinning na, may pa cat filter pa. Keepsake natin to ha, wag mo iwawala.'],
  ['photostrip-escalator','dates','Hawak mo yung pictures, hawak ko naman yung memory. Ang saya ng araw na to.'],
  ['spiderman-twinning','dates','Spider-Man at Spider-Woman. Sige na nga, ikaw na yung mas astig.'],
  ['prinsipe-prinsesa','dates','Prinsesa naman talaga kita, ngayon lang may costume.'],
  ['kain-tayo','dates','Basta may pagkain at ikaw, kumpleto na araw ko.'],
  ['dunkin-tambay','dates','Tambay lang sa Dunkin pero isa sa mga gusto kong gabi. Simple lang, basta magkasama.'],
  ['mirror-bulaklak','dates','Kapit ka pa sa braso ko. Proud na proud akong kasama kita.'],
  ['mirror-sapatos','dates','Mirror shot muna bago tumingin ng sapatos haha.'],
  ['palm-golden-hour','dates','Ang ganda ng araw dito pero mas maliwanag yung ngiti mo.'],
  ['gabi-lakad','dates','Lakad lakad sa gabi. Kahit walang plano, masaya.'],
  ['sa-tubig','dates','Chill sa tubig. Sana madami pa tayong ganitong pahinga.'],

  ['halik-golden-hour','kulit','Hindi ko mapigilan, ang lapit ng pisngi mo eh.'],
  ['kotse-smile','kulit','Yang ngiti mo sa passenger seat, yan yung dahilan bat ang sarap mag drive.'],
  ['kotse-dila','kulit','Ako nagpapa cute, ikaw nagpapa ganda. Ikaw panalo.'],
  ['kulit-yakap','kulit','Headlock daw to ng pagmamahal hahaha. Sorry na bebe.'],
  ['cruisin-kulit','kulit','Yung nakasimangot ka pero alam kong kinikilig ka.'],
  ['cruisin-sandal','kulit','Sandal ka lang dyan. Lagi akong may balikat para sayo.'],
];

const TIMELINE = [
  ['Year 1','2020','Dito nagsimula','senior-high','December 15, 2020. Sobrang happy ko na nakilala kita baby. Simula non iba na yung mga araw ko.'],
  ['Year 2','2021','Natututo pa','hearts-filter','Madami pa tayong hindi alam noon, madalas makulit, minsan may tampuhan. Pero pinili natin ulit yung isat isa.'],
  ['Year 3','2022','Mas kilala na kita','timezone-booth','Alam ko na kung kailan ka gutom at kung kailan ka lang gusto ng lambing. Minsan sabay pa haha.'],
  ['Year 4','2023','Kahit mahirap','instax-dinner','May mga pagkukulang ako, alam ko yon. Pero nandyan ka pa din, at hindi ko yon makakalimutan.'],
  ['Year 5','2024 to 2025','Byahe nang byahe','ride-kurbada','Rides, kain, tambay. Ang sarap ng buhay pag ikaw yung angkas ko.'],
  ['Year 6','2026','Anim na taon na','prinsipe-prinsesa','Anim na taon bebe. Ikaw pa din, at ikaw pa din sa mga susunod.'],
];

const LETTERS = [
  ['anniv','Para sa 6th anniversary natin',
`Baby love,

Anim na taon na tayo. Minsan hindi pa din ako makapaniwala.

Sobrang happy ko na nakilala kita. Kahit madami akong nagagawa na mali, kahit madami akong pagkukulang, nandyan ka pa din. Hindi mo ako sinukuan. Hindi ko alam kung paano ko masusuklian yon pero susubukan ko araw araw.

Alam ko hindi ako perfect. May mga araw na makulit ako, may mga araw na hindi ko agad nakukuha yung gusto mong sabihin. Sorry sa mga times na yon bebe. Gusto kong malaman mo na nakikita ko lahat ng effort mo, pati yung maliliit.

Thank you sa mga rides, sa mga kain, sa mga tawa, sa pagtitiis, at sa pagiging pahinga ko pag pagod na ako.

Hindi ko alam lahat ng mangyayari sa susunod, pero sigurado ako na gusto kong nandoon ka.

Happy anniversary. Mahal na mahal kita.`],
  ['miss','Pag miss mo ako',
`Hi bebe,

Kung binuksan mo to, ibig sabihin miss mo ako. Ako din, promise.

Tingnan mo muna yung mga picture natin sa taas, tapos chat o tawagan mo ako. Wag ka mahiya, hindi ka istorbo sakin kahit kailan.

Pag di agad ako nakasagot, babawi ako.`],
  ['pagod','Pag pagod ka o hindi okay araw mo',
`Baby,

Okay lang mapagod. Hindi mo kailangang maging malakas lagi.

Uminom ka ng tubig, kumain ka kahit konti, tapos humiga ka muna. Yung mga problema andyan pa din bukas, pero mas kaya mo na pag nakapahinga ka.

Proud ako sayo, kahit hindi mo ramdam ngayon. Kung gusto mo mag kwento, makikinig ako. Kung gusto mo tumahimik, sasamahan kita.`],
  ['smile','Pag gusto mong ngumiti',
`Bebe,

Alalahanin mo yung nagpalit tayo ng mukha sa filter. Ang panget nating dalawa don, aminin mo.

Tapos yung ako nakadila sa kotse habang ikaw todo project.

Oh diba, ngumiti ka na. Ang ganda mo pag ganyan.`],
];

const REASONS = [
  'Kasi nandyan ka pa din kahit madami akong pagkukulang.',
  'Kasi nawawala stress ko pag angkas kita.',
  'Kasi kahit nakasimangot ka, ang cute mo.',
  'Kasi ikaw yung una kong gustong kwentuhan.',
  'Kasi sinasakyan mo yung mga trip ko.',
  'Kasi masarap kumain pag ikaw kasama.',
  'Kasi yung tawa mo nakakahawa.',
  'Kasi pinapaalala mo na kaya ko.',
  'Kasi kahit tambay lang, hindi boring.',
  'Kasi ikaw yung pahinga ko.',
  'Kasi anim na taon na, kinikilig pa din ako.',
  'Kasi ikaw si baby love, yun na yon.',
];

const BUCKET = [
  'Mag long ride papunta sa lugar na hindi pa natin napupuntahan',
  'Manood ng sunrise sa bundok',
  'Mag beach ng ilang araw',
  'Makapag travel sa ibang bansa',
  'Mag photobooth ulit sa 7th anniversary',
  'Makaipon para sa sarili nating bahay',
];

// REAL Tayf Al-Diafa curated photography — merged, deduplicated & WebP-optimized across all 3 media repositories.
// Full provenance & Arabic alt text map: src/assets/photos/SOURCES.json
import staffMen from '../assets/photos/staff-men.webp';
import staffWomen from '../assets/photos/staff-women.webp';
import staffWomen2 from '../assets/photos/staff-women-2.webp';
import eventWedding from '../assets/photos/event-wedding.webp';
import eventMajlis from '../assets/photos/event-majlis.webp';
import eventCorporate from '../assets/photos/event-corporate.webp';
import eventTent from '../assets/photos/event-tent.webp';
import rukn from '../assets/photos/rukn.webp';
import coffee from '../assets/photos/coffee.webp';
import dates from '../assets/photos/dates.webp';
import teeb from '../assets/photos/teeb.webp';
import uniform from '../assets/photos/uniform.webp';
import equipJalsat from '../assets/photos/equip-jalsat.webp';
import equipLights from '../assets/photos/equip-lights.webp';
import equipTent from '../assets/photos/equip-tent.webp';
import equipChairs from '../assets/photos/equip-chairs.webp';
import equipTables from '../assets/photos/equip-tables.webp';
import equipCarpet from '../assets/photos/equip-carpet.webp';
import equipBarriers from '../assets/photos/equip-barriers.webp';
import equipHeater from '../assets/photos/equip-heater.webp';
import equipAudio from '../assets/photos/equip-audio.webp';
import tea from '../assets/photos/tea.webp';
import sahlab from '../assets/photos/sahlab.webp';
import mojito from '../assets/photos/mojito.webp';
import cappuccino from '../assets/photos/cappuccino.webp';
import uniVest from '../assets/photos/uni-vest.webp';
import uniBisht from '../assets/photos/uni-bisht.webp';
import uniWine from '../assets/photos/uni-wine.webp';

// Dedicated 1-to-1 unique photos for all 18 items on /mashroobat/
import drinkSaudiCoffee from '../assets/photos/drinks/saudi-coffee.webp';
import drinkTea from '../assets/photos/drinks/tea.webp';
import drinkMintTea from '../assets/photos/drinks/mint-tea.webp';
import drinkSahlab from '../assets/photos/drinks/sahlab.webp';
import drinkCappuccino from '../assets/photos/drinks/cappuccino.webp';
import drinkMojito from '../assets/photos/drinks/mojito.webp';
import drinkHotChocolate from '../assets/photos/drinks/hot-chocolate.webp';
import drinkGinger from '../assets/photos/drinks/ginger.webp';
import drinkKarak from '../assets/photos/drinks/karak.webp';
import drinkKarkadeh from '../assets/photos/drinks/karkadeh.webp';
import drinkAnise from '../assets/photos/drinks/anise.webp';
import drinkFennel from '../assets/photos/drinks/fennel.webp';
import drinkPineapple from '../assets/photos/drinks/pineapple.webp';
import drinkFreshJuices from '../assets/photos/drinks/fresh-juices.webp';
import drinkDates from '../assets/photos/drinks/dates.webp';
import drinkSweets from '../assets/photos/drinks/sweets.webp';
import drinkPastries from '../assets/photos/drinks/pastries.webp';
import drinkChocolate from '../assets/photos/drinks/chocolate.webp';

export const IMG = {
  'staff-men': staffMen,
  'staff-women': staffWomen,
  'staff-women-2': staffWomen2,
  'event-wedding': eventWedding,
  'event-majlis': eventMajlis,
  'event-corporate': eventCorporate,
  'event-tent': eventTent,
  rukn,
  coffee,
  dates,
  teeb,
  uniform,
  'equip-jalsat': equipJalsat,
  'equip-lights': equipLights,
  'equip-tent': equipTent,
  'equip-chairs': equipChairs,
  'equip-tables': equipTables,
  'equip-carpet': equipCarpet,
  'equip-barriers': equipBarriers,
  'equip-heater': equipHeater,
  'equip-audio': equipAudio,
  tea,
  sahlab,
  mojito,
  cappuccino,
  'uni-vest': uniVest,
  'uni-bisht': uniBisht,
  'uni-wine': uniWine,
} as const;

export const DRINK_IMG: Record<string, ImageMetadata> = {
  'القهوة السعودية': drinkSaudiCoffee,
  'الشاي': drinkTea,
  'الشاي بالنعناع': drinkMintTea,
  'سحلب': drinkSahlab,
  'كابتشينو': drinkCappuccino,
  'موهيتو': drinkMojito,
  'هوت شوكلت': drinkHotChocolate,
  'زنجبيل': drinkGinger,
  'كرك': drinkKarak,
  'كركديه': drinkKarkadeh,
  'يانسون': drinkAnise,
  'شمر': drinkFennel,
  'أناناس': drinkPineapple,
  'عصائر طازجة': drinkFreshJuices,
  'تمور': drinkDates,
  'حلا': drinkSweets,
  'معجنات': drinkPastries,
  'شوكولاتة': drinkChocolate,
};

export type ImgKey = keyof typeof IMG;

// REAL Tayf photography (r10) — copied from github.com/moain2028/tayf-aldiafa-media masters/ (catalog status «جاهز» only,
// none of the 8 renamed / under-review files). Slot → master file + Arabic alt: src/assets/photos/SOURCES.json
import staffMen from '../assets/photos/staff-men.jpg';
import staffWomen from '../assets/photos/staff-women.jpg';
import eventWedding from '../assets/photos/event-wedding.jpg';
import eventMajlis from '../assets/photos/event-majlis.jpg';
import eventCorporate from '../assets/photos/event-corporate.jpg';
import eventTent from '../assets/photos/event-tent.jpg';
import rukn from '../assets/photos/rukn.jpg';
import dates from '../assets/photos/dates.jpg';
import teeb from '../assets/photos/teeb.jpg';
import uniform from '../assets/photos/uniform.jpg';
import equipJalsat from '../assets/photos/equip-jalsat.jpg';
import equipLights from '../assets/photos/equip-lights.jpg';
import tea from '../assets/photos/tea.jpg';
import sahlab from '../assets/photos/sahlab.jpg';
import mojito from '../assets/photos/mojito.jpg';
import cappuccino from '../assets/photos/cappuccino.jpg';
import uniVest from '../assets/photos/uni-vest.jpg';
import uniBisht from '../assets/photos/uni-bisht.jpg';
import uniWine from '../assets/photos/uni-wine.jpg';
import staffWomen2 from '../assets/photos/staff-women-2.jpg';
import equipCarpet from '../assets/photos/equip-carpet.jpg';
import equipBarriers from '../assets/photos/equip-barriers.jpg';
import equipHeater from '../assets/photos/equip-heater.jpg';
import equipChairs from '../assets/photos/equip-chairs.jpg';

export const IMG = {
  'staff-men': staffMen,
  'staff-women': staffWomen,
  'staff-women-2': staffWomen2,
  'event-wedding': eventWedding,
  'event-majlis': eventMajlis,
  'event-corporate': eventCorporate,
  'event-tent': eventTent,
  rukn,
  dates,
  teeb,
  uniform,
  'equip-jalsat': equipJalsat,
  'equip-lights': equipLights,
  'equip-tent': eventMajlis,
  'equip-chairs': equipChairs,
  'equip-tables': equipLights,
  'equip-carpet': equipCarpet,
  'equip-barriers': equipBarriers,
  'equip-heater': equipHeater,
  tea,
  sahlab,
  mojito,
  cappuccino,
  'uni-vest': uniVest,
  'uni-bisht': uniBisht,
  'uni-wine': uniWine,
} as const;

export type ImgKey = keyof typeof IMG;

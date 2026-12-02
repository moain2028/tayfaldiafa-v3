// Placeholder photography (generated, no third-party marks). Replace with real Tayf photos before launch.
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

export const IMG = {
  'staff-men': staffMen,
  'staff-women': staffWomen,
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
  'equip-tent': eventTent,
  'equip-chairs': equipLights,
} as const;

export type ImgKey = keyof typeof IMG;

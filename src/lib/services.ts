// The six services: icon, and the words the problem finder looks for.
// Names and typical jobs live in the language files (src/i18n).
import type { IconName } from '../components/Icon.astro';
import type { ServiceWords } from './match';

export const services = [
  {
    id: 'plumber',
    icon: 'plumbing',
    words: ['leak', 'tap', 'pipe', 'drain', 'toilet', 'geyser', 'sink', 'water', 'nalka', 'نلکا', 'پائپ', 'پانی', 'گیزر'],
    names: ['plumb', 'پلمبر'],
  },
  {
    id: 'electrician',
    icon: 'bolt',
    words: ['electric', 'wiring', 'fan', 'light', 'switch', 'socket', 'power', 'bijli', 'بجلی', 'پنکھا', 'لائٹ', 'وائرنگ'],
    wholeWords: ['ups'],
    names: ['الیکٹریشن'],
  },
  {
    id: 'carpenter',
    icon: 'carpenter',
    words: ['wood', 'furniture', 'door', 'cabinet', 'bed', 'table', 'cupboard', 'almari', 'لکڑی', 'فرنیچر', 'دروازہ', 'الماری'],
    names: ['carpent', 'کارپینٹر'],
  },
  {
    id: 'painter',
    icon: 'format_paint',
    words: ['paint', 'wall', 'colour', 'color', 'rang', 'پینٹ', 'رنگ', 'دیوار'],
  },
  {
    id: 'ac',
    icon: 'ac_unit',
    words: ['aircon', 'cooling', 'split', 'کولنگ'],
    wholeWords: ['ac', 'اے سی'],
  },
  {
    id: 'cleaner',
    icon: 'cleaning_services',
    words: ['clean', 'dust', 'wash', 'sofa', 'carpet', 'safai', 'صفائی', 'صوفہ', 'قالین'],
    names: ['کلینر'],
  },
] as const satisfies readonly (ServiceWords & { icon: IconName })[];

export type ServiceId = (typeof services)[number]['id'];

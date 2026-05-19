import { navigationConfig } from '../config/navigation';

export const navigation = navigationConfig.filter((item) => ['main', 'secondary'].includes(item.group ?? 'main'));

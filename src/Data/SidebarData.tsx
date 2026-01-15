import { MenuItem } from '@/Type/SideBarType';
import { Home, Layers } from 'react-feather';

export const MENUITEMS: MenuItem[] = [
  {
    title: 'เมนูหลัก',
    menucontent: 'Dashboards',
    Items: [
      {
        title: 'หน้าหลัก', // Home
        icon: <Home />,
        type: 'link',
        active: false,
        path: '/dashboard',
      },
      {
        title: 'จัดการจุด PINGO',
        icon: <Layers />, // Using Layers as placeholder
        type: 'sub',
        active: false,
        children: [
          { path: '/dashboard/pingo', title: 'แสดงงาน PINGO', type: 'link' },
        ]
      }
    ],
  },
];

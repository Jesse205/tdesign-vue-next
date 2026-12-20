import type { Component } from 'vue';

import AvatarDemo from './demos/AvatarDemo.vue';
import CalendarDemo from './demos/CalendarDemo.vue';
import CheckboxDemo from './demos/CheckboxDemo.vue';
import CollapseDemo from './demos/CollapseDemo.vue';
import DropdownMenuDemo from './demos/DropdownMenuDemo.vue';
import FormDemo from './demos/FormDemo.vue';
import FormHookDemo from './demos/FormHookDemo.vue';
import GridDemo from './demos/GridDemo.vue';
import IndexesDemo from './demos/IndexesDemo.vue';
import InputDemo from './demos/InputDemo.vue';
import PickerDemo from './demos/PickerDemo.vue';
import RadioDemo from './demos/RadioDemo.vue';
import SideBarDemo from './demos/SideBarDemo.vue';
import StepsDemo from './demos/StepsDemo.vue';
import SwiperDemo from './demos/SwiperDemo.vue';
import TabBarDemo from './demos/TabBarDemo.vue';
import TabsDemo from './demos/TabsDemo.vue';
import TextareaDemo from './demos/TextareaDemo.vue';

export const demoMap: Record<string, Component> = {
  avatar: AvatarDemo,
  calendar: CalendarDemo,
  checkbox: CheckboxDemo,
  collapse: CollapseDemo,
  'dropdown-menu': DropdownMenuDemo,
  form: FormDemo,
  button: FormHookDemo,
  cell: FormHookDemo,
  link: FormHookDemo,
  rate: FormHookDemo,
  search: FormHookDemo,
  slider: FormHookDemo,
  stepper: FormHookDemo,
  switch: FormHookDemo,
  grid: GridDemo,
  indexes: IndexesDemo,
  input: InputDemo,
  picker: PickerDemo,
  radio: RadioDemo,
  'side-bar': SideBarDemo,
  steps: StepsDemo,
  swiper: SwiperDemo,
  'tab-bar': TabBarDemo,
  tabs: TabsDemo,
  textarea: TextareaDemo,
};
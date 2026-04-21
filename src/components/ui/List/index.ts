import { ListRoot, ListItem } from './List';

const List = Object.assign(ListRoot, {
  Item: ListItem,
});

export { List, ListItem };
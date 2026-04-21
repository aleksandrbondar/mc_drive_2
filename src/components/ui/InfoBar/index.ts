import { InfoBarIcon, InfoBarTitle, InfoBarRoot, InfoBarLink } from "./InfoBar";


const InfoBar = Object.assign(InfoBarRoot, {
  Root: InfoBarRoot,
  Icon: InfoBarIcon,
  Title: InfoBarTitle,
  Link: InfoBarLink,
});

export { InfoBar, InfoBarIcon, InfoBarTitle, InfoBarLink };
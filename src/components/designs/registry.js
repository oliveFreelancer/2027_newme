//  임포트 designed_a1
import DesignedA1Button from "./designed_a1/Button";
import {
  Card as DesignedA1Card,
  CardHeader as DesignedA1CardHeader,
  CardTitle as DesignedA1CardTitle,
  CardDescription as DesignedA1CardDescription,
  CardAction as DesignedA1CardAction,
  CardContent as DesignedA1CardContent,
  CardFooter as DesignedA1CardFooter,
} from "./designed_a1/Card";
import DesignedA1Accordion from "./designed_a1/Accordion";
import DesignedA1DropDownMenu from "./designed_a1/DropdownMenu";
import DesignedA1Carousel from "./designed_a1/Carousel";
import {
  Dialog as DesignedA1Dialog,
  DialogTrigger as DesignedA1DialogTrigger,
  DialogContent as DesignedA1DialogContent,
  DialogHeader as DesignedA1DialogHeader,
  DialogTitle as DesignedA1DialogTitle,
  DialogDescription as DesignedA1DialogDescription,
  DialogFooter as DesignedA1DialogFooter,
  DialogClose as DesignedA1DialogClose,
} from "./designed_a1/Dialog";
//  임포트 designed_a2
import DesignedA2Button from "./designed_a2/Button";
import {
  Card as DesignedA2Card,
  CardHeader as DesignedA2CardHeader,
  CardTitle as DesignedA2CardTitle,
  CardDescription as DesignedA2CardDescription,
  CardAction as DesignedA2CardAction,
  CardContent as DesignedA2CardContent,
  CardFooter as DesignedA2CardFooter,
} from "./designed_a2/Card";
import DesignedA2Accordion from "./designed_a2/Accordion";
import DesignedA2DropDownMenu from "./designed_a2/DropdownMenu";
import DesignedA2Carousel from "./designed_a2/Carousel";
import {
  Dialog as DesignedA2Dialog,
  DialogTrigger as DesignedA2DialogTrigger,
  DialogContent as DesignedA2DialogContent,
  DialogHeader as DesignedA2DialogHeader,
  DialogTitle as DesignedA2DialogTitle,
  DialogDescription as DesignedA2DialogDescription,
  DialogFooter as DesignedA2DialogFooter,
  DialogClose as DesignedA2DialogClose,
} from "./designed_a2/Dialog";
//  임포트 designed_a3
import DesignedA3Button from "./designed_a3/Button";
import {
  Card as DesignedA3Card,
  CardHeader as DesignedA3CardHeader,
  CardTitle as DesignedA3CardTitle,
  CardDescription as DesignedA3CardDescription,
  CardAction as DesignedA3CardAction,
  CardContent as DesignedA3CardContent,
  CardFooter as DesignedA3CardFooter,
} from "./designed_a3/Card";
import DesignedA3Accordion from "./designed_a3/Accordion";
import DesignedA3DropDownMenu from "./designed_a3/DropdownMenu";
import DesignedA3Carousel from "./designed_a3/Carousel";
import {
  Dialog as DesignedA3Dialog,
  DialogTrigger as DesignedA3DialogTrigger,
  DialogContent as DesignedA3DialogContent,
  DialogHeader as DesignedA3DialogHeader,
  DialogTitle as DesignedA3DialogTitle,
  DialogDescription as DesignedA3DialogDescription,
  DialogFooter as DesignedA3DialogFooter,
  DialogClose as DesignedA3DialogClose,
} from "./designed_a3/Dialog";

export const designRegistry = {
  DesignedA1: {
    label: "디자인a1",
    Button: DesignedA1Button,
    Card: DesignedA1Card,
    CardHeader: DesignedA1CardHeader,
    CardTitle: DesignedA1CardTitle,
    CardDescription: DesignedA1CardDescription,
    CardAction: DesignedA1CardAction,
    CardContent: DesignedA1CardContent,
    CardFooter: DesignedA1CardFooter,
    Accordion: DesignedA1Accordion,
    DropdownMenu: DesignedA1DropDownMenu,
    Carousel: DesignedA1Carousel,
    Dialog: DesignedA1Dialog,
    DialogTrigger: DesignedA1DialogTrigger,
    DialogContent: DesignedA1DialogContent,
    DialogHeader: DesignedA1DialogHeader,
    DialogTitle: DesignedA1DialogTitle,
    DialogDescription: DesignedA1DialogDescription,
    DialogFooter: DesignedA1DialogFooter,
    DialogClose: DesignedA1DialogClose,
  },
  DesignedA2: {
    label: "디자인a2",
    Button: DesignedA2Button,
    Card: DesignedA2Card,
    CardHeader: DesignedA2CardHeader,
    CardTitle: DesignedA2CardTitle,
    CardDescription: DesignedA2CardDescription,
    CardAction: DesignedA2CardAction,
    CardContent: DesignedA2CardContent,
    CardFooter: DesignedA2CardFooter,
    Accordion: DesignedA2Accordion,
    DropdownMenu: DesignedA2DropDownMenu,
    Carousel: DesignedA2Carousel,
    Dialog: DesignedA2Dialog,
    DialogTrigger: DesignedA2DialogTrigger,
    DialogContent: DesignedA2DialogContent,
    DialogHeader: DesignedA2DialogHeader,
    DialogTitle: DesignedA2DialogTitle,
    DialogDescription: DesignedA2DialogDescription,
    DialogFooter: DesignedA2DialogFooter,
    DialogClose: DesignedA2DialogClose,
  },
  DesignedA3: {
    label: "디자인a3 (iOS)",
    Button: DesignedA3Button,
    Card: DesignedA3Card,
    CardHeader: DesignedA3CardHeader,
    CardTitle: DesignedA3CardTitle,
    CardDescription: DesignedA3CardDescription,
    CardAction: DesignedA3CardAction,
    CardContent: DesignedA3CardContent,
    CardFooter: DesignedA3CardFooter,
    Accordion: DesignedA3Accordion,
    DropdownMenu: DesignedA3DropDownMenu,
    Carousel: DesignedA3Carousel,
    Dialog: DesignedA3Dialog,
    DialogTrigger: DesignedA3DialogTrigger,
    DialogContent: DesignedA3DialogContent,
    DialogHeader: DesignedA3DialogHeader,
    DialogTitle: DesignedA3DialogTitle,
    DialogDescription: DesignedA3DialogDescription,
    DialogFooter: DesignedA3DialogFooter,
    DialogClose: DesignedA3DialogClose,
  },
};

export const designNames = Object.keys(designRegistry);

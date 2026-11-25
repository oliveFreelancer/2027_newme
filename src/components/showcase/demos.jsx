"use client";
import { useDesign } from "@/components/design-system/DesignProvider";
import {
  accordionItems,
  dropdownTrigger,
  dropdownItems,
  carouselSlides,
} from "@/components/showcase/sampleData";

function ButtonDemo() {
  const { Button } = useDesign().components;
  return <Button>버튼</Button>;
}

function CardDemo() {
  const {
    Button,
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardAction,
    CardContent,
    CardFooter,
  } = useDesign().components;
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>카드 제목</CardTitle>
          <CardAction>
            <Button>더보기</Button>
          </CardAction>
        </div>
        <CardDescription>설명 텍스트</CardDescription>
      </CardHeader>
      <CardContent>본문 내용이 들어갑니다.</CardContent>
      <CardFooter>
        <Button>버튼</Button>
        <Button>버튼</Button>
      </CardFooter>
    </Card>
  );
}

function AccordionDemo() {
  const { Accordion } = useDesign().components;
  return (
    <Accordion
      items={accordionItems}
    />
  );
}

function DropdownMenuDemo() {
  const { DropdownMenu } = useDesign().components;
  return (
    <DropdownMenu
      trigger={dropdownTrigger}
      items={dropdownItems.map((label) => ({
        label,
        onSelect: () => console.log(label),
      }))}
    />
  );
}

function CarouselDemo() {
  const { Carousel } = useDesign().components;
  return (
    <Carousel
      slides={carouselSlides}
    />
  );
}

function DialogDemo() {
  const {
    Button,
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
  } = useDesign().components;
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>열기</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>제목</DialogTitle>
        </DialogHeader>
        <DialogDescription>본문 내용이 여기 들어갑니다</DialogDescription>
        <DialogFooter>
          <Button>닫기</Button>
          <Button>저장하기</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// slug → 데모 컴포넌트 (componentList.js 의 slug 와 맞춰주세요)
export const demos = {
  button: ButtonDemo,
  card: CardDemo,
  accordion: AccordionDemo,
  "dropdown-menu": DropdownMenuDemo,
  carousel: CarouselDemo,
  dialog: DialogDemo,
};

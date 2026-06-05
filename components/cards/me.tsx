import Image from "next/image";
import Card from "../ui/card";
import { laptopImg } from "@/data/index";
import { cn } from "@/lib/utils";

const tags: { text: string; rounded: string }[] = [
  {
    text: "Hello universe 👋",
    rounded: "rounded-2xl",
  },
  {
    text: "I`m PETROSKI MARTIN",
    rounded: "rounded-tr-2xl rounded-br-2xl rounded-bl-2xl",
  },
  {
    text: "Full stack developer",
    rounded: "rounded-2xl",
  },
  {
    text: "Professional service technician",
    rounded: "rounded-2xl",
  },
];

export default function MeCard() {
  return (
    <Card className="2xl:h-full">
      <div className="w-full h-[400px] sm:h-[500px] overflow-hidden">
        <Image
          src={laptopImg}
          alt="Petroski Martin"
          className="absolute top-0 left-0 bottom-0 right-0 h-full w-full object-cover"
        />
        <div className="absolute top-[65%] space-y-2">
          {tags.map(({ text, rounded }) => (
            <div
              key={text}
              className={cn("bg-black/[0.7] w-fit py-1.5 px-3", rounded)}
            >
              <p className="text-primary-foreground leading-[110%] font-bold">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

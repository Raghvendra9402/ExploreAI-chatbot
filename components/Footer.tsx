import instagram from "@/public/instagram.svg";
import x from "@/public/twitter-x-seeklogo-2.svg";
import fb from "@/public/facebook.svg";
import Image from "next/image";

export default function Footer() {
  return (
    <div className="border-t p-3">
      <div className="flex flex-row justify-center gap-x-4">
        <Image
          width={20}
          height={20}
          alt="instagram"
          src={instagram}
          className=" cursor-pointer"
        />
        <Image
          width={20}
          height={20}
          alt="instagram"
          src={x}
          className=" cursor-pointer"
        />
        <Image
          width={20}
          height={20}
          alt="instagram"
          src={fb}
          className=" cursor-pointer"
        />
      </div>
    </div>
  );
}

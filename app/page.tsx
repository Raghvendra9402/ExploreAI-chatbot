import Chat from "@/components/Chat";

import Header from "@/components/header";

export default function Home() {
  return (
    <>
      <Header />
      <div className="h-full flex items-center justify-center">
        <Chat />
      </div>
    </>
  );
}

'use client'
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [showAnotherPage, setShowAnotherPage] = useState(false);

  if (showAnotherPage) {
    return <AnotherPage />;
  }

  return (
    <div className="">
      {/* src/app/images/8069845.jpg */}
      {/* <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20"> */}
      {/* <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start"> */}
      <main className="">
        {/* <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        /> */}
        <div id='comoSolicitar' className="">
          teste 1
        </div>
        <div id='servicos' className="">
          teste 2
        </div>
      </main>
    </div>
  );
}

function AnotherPage() {
  return (
    <div>
      <h1>Another Page</h1>
      <p>This is another page in the Next.js application.</p>
    </div>
  );
}
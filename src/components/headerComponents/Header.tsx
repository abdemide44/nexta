"use client";
import React, { useState } from "react";
import Image from "next/image";
import UserInfo from "./UserInfo";
import Link from "next/link";
import Search from "./Search";
import { useMockSession } from "@/mock/mockSession";

function Header() {
  const [displayUserInfo, setDisplayUserInfo] = useState(false);
  const { data: session } = useMockSession();

  return (
    <header className="relative flex h-[72px] w-screen items-center justify-between gap-3 border-b border-[#e6eaef] bg-[#f8fafd] px-4 py-3 tablet:px-5">
      <div className="w-16 pl-1 duration-500 tablet:w-60">
        <Link href={"/drive/my-drive"} className="flex w-fit items-center space-x-2 p-1">
          <Image
            src="/logo.png"
            width={500}
            height={500}
            alt="logo"
            className="h-10 w-10 object-contain object-center"
            draggable={false}
          />
          <div className="hidden tablet:block">
            <h1 className="text-xl tracking-tight text-textC">Drive USTHB</h1>
            <p className="text-xs text-[#5f6368]">L2 Acad Informatique</p>
          </div>
        </Link>
      </div>
      {/* search */}
      <Search />
      <div
        onClick={() => setDisplayUserInfo((prev) => !prev)}
        className="ml-3 h-9 w-9 cursor-pointer overflow-hidden rounded-full border border-[#d2d8e0] bg-white"
      >
        <Image
          src={session.user.image}
          className="h-full w-full rounded-full object-center"
          height={500}
          width={500}
          draggable={false}
          alt="avatar"
        />
      </div>
      <div className="absolute right-5 top-16">
        {displayUserInfo && <UserInfo setDisplayUserInfo={setDisplayUserInfo} />}
      </div>
    </header>
  );
}

export default Header;

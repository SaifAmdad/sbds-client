import { auth } from "@/lib/auth";
import { CircleCheck } from "lucide-react";
import { headers } from "next/headers";
import Image from "next/image";
import React from "react";

const ProfilePage = async () => {
  const { session, user }: any = await auth.api.getSession({
    headers: await headers(),
  });
  // const user = {
  //   name: "Saif Amdad",
  //   role: "user",
  //   totalAmount: 23,
  //   email: "nam@kittam.com",
  //   phone: "0191828773",
  //   status: "active",
  //   image:
  //     "https://lh3.googleusercontent.com/a/ACg8ocJOkhSHldyCVbd2S_P5ojOsTU82BhHh5-xu7IkoGDIKc33wYjTk=s96-c",
  // };
  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-8 sm:py-12 ">
      <div className="mx-auto w-full max-w-xl">
        <article className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          {/* Cover */}
          <div className="flex justify-center items-center h-28 bg-[#183c2c] sm:h-36">
            <div>
              <p className="font-bold tracking-tight text-[#4d9b77]">
                Swapnabaaz
              </p>
              <p className="text-[10px] font-medium uppercase tracking-[2px] text-[#758778]">
                Development Society
              </p>
            </div>
          </div>

          <div className="px-5 pb-6 sm:px-8 sm:pb-8 relative">
            {/* Avatar */}
            <div className="-mt-12 sm:-mt-14 z-10">
              <Image
                src={user.image}
                alt={user.name}
                width={112}
                height={112}
                priority
                className="size-24 rounded-full object-cover ring-4 ring-white sm:size-28 dark:ring-neutral-900"
              />
            </div>

            {/* Name + role */}
            <div className="mt-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                  {user.name}
                </h1>
                <span className="absolute top-20 left-30 rounded-full px-2 py-0.5 text-xs font-medium  dark:bg-indigo-500/10 dark:text-indigo-300">
                  <CircleCheck size={20} color="white" />
                </span>
              </div>
            </div>

            {/* Total amount */}
            <div className="mt-6 rounded-2xl bg-neutral-50 p-5 dark:bg-neutral-800/50">
              <p className="text-xs font-medium tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
                Total amount
              </p>
              <p className="mt-1 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
                {user.totalAmount}
              </p>
            </div>

            {/* Details */}
            <h2 className="mt-8 text-sm font-semibold text-neutral-900 dark:text-white">
              Profile information
            </h2>

            <div className="mt-3 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
              <div className="flex items-center justify-between gap-4 p-4">
                <span className="text-sm text-neutral-500 dark:text-neutral-400">
                  Email
                </span>
                <a
                  href={`mailto:${user.email}`}
                  className="truncate text-sm font-medium text-neutral-900 hover:text-indigo-600 hover:underline dark:text-white dark:hover:text-indigo-400"
                >
                  {user.email}
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 p-4">
                <span className="text-sm text-neutral-500 dark:text-neutral-400">
                  Phone number
                </span>
                <a
                  href={`tel:${user.phone}`}
                  className="text-sm font-medium text-neutral-900 hover:text-indigo-600 hover:underline dark:text-white dark:hover:text-indigo-400"
                >
                  {user.phone}
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 p-4">
                <span className="text-sm text-neutral-500 dark:text-neutral-400">
                  Role
                </span>
                <span className="text-sm font-medium text-neutral-900 dark:text-white">
                  {user.role}
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
};

export default ProfilePage;

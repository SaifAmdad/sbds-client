import {
  LayoutDashboard,
  Users,
  FileText,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  MoreHorizontal,
  ArrowUpRight,
  LogOut,
  CreditCardCheck,
  UserGroup,
  BanknoteArrowUp,
  BangladeshiTaka,
} from "lucide-react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Users", icon: Users, href: "/users" },
  { name: "Transactions", icon: BanknoteArrowUp, href: "/transactions" },
  // { name: "Reports", icon: FileText },
  // { name: "Settings", icon: Settings },
];

const stats = [
  {
    title: "Total Users",
    value: "2,840",
    change: "+12.5%",
    positive: true,
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },

  {
    title: "Total Amount",
    value: `12,840`,
    change: "+8.2%",
    positive: true,
    icon: BangladeshiTaka,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Total Orders",
    value: "1,240",
    change: "-2.4%",
    positive: false,
    icon: ShoppingBag,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Growth Rate",
    value: "18.6%",
    change: "+4.3%",
    positive: true,
    icon: TrendingUp,
    color: "bg-orange-50 text-orange-600",
  },
];

const chartData = [
  { month: "Jan", value: 35 },
  { month: "Feb", value: 52 },
  { month: "Mar", value: 43 },
  { month: "Apr", value: 68 },
  { month: "May", value: 56 },
  { month: "Jun", value: 82 },
  { month: "Jul", value: 64 },
  { month: "Aug", value: 91 },
  { month: "Sep", value: 73 },
  { month: "Oct", value: 86 },
  { month: "Nov", value: 67 },
  { month: "Dec", value: 96 },
];

export const instant = false;

export default async function DashboardPage() {
  // const { data: session, error, isPending } = authClient.useSession();
  // const user = session?.user;

  // console.log(session);
  // console.log(isPending);

  const { session, user }: any = await auth.api.getSession({
    headers: await headers(),
  });

  const { token } = await auth.api.getToken({
    headers: await headers(),
  });

  const res = await fetch(`https://sdbs-server.onrender.com/users-admin`);
  const res1 = await fetch(`https://sdbs-server.onrender.com/all-transactions`);
  const { transactions } = await res1.json();
  const { users, pagination } = await res.json();
  let totalAmount = 0;
  const totalTransactions = transactions.length;

  transactions.map((t: any) => {
    totalAmount = totalAmount + t.amount;
    return t.amount;
  });

  console.log(totalTransactions);

  const { totalUser, totalPage, prevPage, nextPage, currentPage } = pagination;

  const state = [
    {
      title: "Total Members",
      value: totalUser,
      change: "+12.5%",
      positive: true,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Amount",
      value: totalAmount,
      change: "+8.2%",
      positive: true,
      icon: BangladeshiTaka,
      color: "bg-emerald-50 text-emerald-600",
    },

    {
      title: "Total Transactions",
      value: totalTransactions,
      change: "-2.4%",
      positive: false,
      icon: CreditCardCheck,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "Total Users",
      value: totalUser,
      change: "+12.5%",
      positive: true,
      icon: UserGroup,
      color: "bg-blue-50 text-blue-600",
    },
  ];

  return (
    <>
      {/* Summary cards */}
      <section
        className="grid grid-cols-1 gap-4 sm:grid-cols-2
            xl:grid-cols-4"
      >
        {state.map((stat) => {
          const Icon = stat.icon;
          const ChangeIcon = stat.positive ? TrendingUp : TrendingDown;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200
                    bg-white p-5 shadow-sm transition hover:-translate-y-1
                    hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>
                <button
                  aria-label={`More options for ${stat.title}`}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <MoreHorizontal size={22} />
                </button>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {stat.title}
              </p>
              <div
                className="mt-1 flex flex-wrap items-end
                    justify-between gap-2"
              >
                <h4 className="text-2xl font-bold tracking-tight">
                  {stat.value}
                </h4>
                {/* <span
                  className={`flex items-center gap-1 rounded-lg
                        px-2 py-1 text-xs font-semibold
                        ${
                          stat.positive
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-red-50 text-red-600"
                        }`}
                >
                  <ChangeIcon size={13} />
                  {stat.change}
                </span> */}
              </div>
              <p className="mt-2 text-xs text-slate-400">
                Click to see details
              </p>
            </div>
          );
        })}
      </section>

      {/* -------------------------------------------------------------------------- */}
    </>
  );
}

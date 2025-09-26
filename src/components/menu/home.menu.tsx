/* eslint-disable @next/next/no-img-element */
"use client";
import { clearUser } from "@/redux/authSlice";
import UserService from "@/services/api/auth.api";
import { ReduxState } from "@/store";
import { LogIn, LogOut } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import ReduxLayout from "../layout/redux.layout";

function Content() {
  const user = useSelector((state: ReduxState) => state.auth.user);
  useEffect(() => {}, []);
  const dispatch = useDispatch();

  const handleSignOut = async () => {
    await UserService.logOut();
    dispatch(clearUser());
  };
  return user ? (
    <div className="flex items-center space-x-3">
      <Link
        href={"./account"}
        className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
      >
        <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
          {user?.image ? (
            <img className="rounded-[50%]" src={user.image} alt="avatar" referrerPolicy="no-referrer" />
          ) : (
            user.username.charAt(0).toUpperCase()
          )}
        </div>
        <span>{user.username}</span>
      </Link>
      <button
        onClick={handleSignOut}
        className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
      >
        <LogOut className="h-4 w-4 mr-1" />
        Sign Out
      </button>
    </div>
  ) : (
    <div className="flex items-center space-x-3">
      <Link href={"./signin"} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
        <LogIn className="w-4 h-4 inline-block mr-2" />
        Sign in
      </Link>
      <Link href={"./signup"} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors">
        Sign Up
      </Link>
    </div>
  );
}

export default function HomeMenu() {
  return (
    <ReduxLayout>
      <Content />
    </ReduxLayout>
  );
}

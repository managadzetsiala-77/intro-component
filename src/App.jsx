import React from "react";
import Description from "./components/Description";
import SubscriptionForm from "./components/SubscriptionForm";
import Tryall from "./components/Tryall";

export default function App() {
  return (
    <>
      <div className="bg-[url('/images/cover.svg')] bg-cover bg-center h-screen flex flex-col items-center py-17 py-6 gap-17">
        <div>
        <Description />
        </div>
        <div className="flex flex-col gap-6 ">
          <Tryall />
          <SubscriptionForm />
        </div>
      </div>
    </>
  );
}

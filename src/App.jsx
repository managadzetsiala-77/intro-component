import React from "react";
import Description from "./components/Description";
import SubscriptionForm from "./components/SubscriptionForm";
import Tryall from "./components/Tryall";

export default function App() {
  return (
    <>
      <div className="bg-[url('/images/cover.svg')] bg-cover bg-center  flex flex-col lg:flex-row items-center lg:items-center py-17 px-6 gap-17 lg:gap-11 lg:py-30 lg:px-41 lg:justify-center">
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

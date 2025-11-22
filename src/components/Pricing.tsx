import { useState } from "react";

import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Modal } from "@/components/Modal";
import { PurchaseForm } from "@/components/PurchaseForm";

export function Pricing() {
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);

  return (
    <section
      id="pricing"
      aria-label="Pricing"
      className="relative overflow-hidden bg-slate-950 py-20 sm:py-32"
    >
      {/* soft brand wash in the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
      >
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-sky-600 blur-3xl" />
        <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-indigo-600 blur-3xl" />
      </div>

      <Container>
        <div className="md:text-center">
          <h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl">
            One simple price, lifetime access.
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Pay once, own it forever. Includes{" "}
            <span className="text-white">6 months of free support</span> for bug
            fixes and maintenance.
          </p>
        </div>

        {/* Card */}
        <div className="mx-auto mt-16 max-w-2xl">
          {/* gradient border ring */}
          <div className="rounded-[28px] bg-gradient-to-r from-sky-600 to-indigo-600 p-[1px]">
            <div className="rounded-[26px] bg-slate-900/80 p-6 sm:p-12 lg:py-16">
              <div className="text-center">
                <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-sm font-medium text-slate-300 ring-1 ring-white/10">
                  Lifetime License
                </p>
                <p className="mt-6 font-display text-5xl font-light tracking-tight text-white">
                  £20,000
                </p>
                <p className="mt-2 text-lg text-slate-300">One-time payment</p>
              </div>

              {/* <ul
                role="list"
                className="mt-10 flex flex-col gap-y-4 text-sm text-slate-200"
              >
                <li className="flex items-center">
                  <CheckIcon className="text-sky-300" />
                  <span className="ml-4">
                    Lifetime access to Wyecare software
                  </span>
                </li>
                <li className="flex items-center">
                  <CheckIcon className="text-sky-300" />
                  <span className="ml-4">All core features included</span>
                </li>
                <li className="flex items-center">
                  <CheckIcon className="text-sky-300" />
                  <span className="ml-4">
                    Free bug fixes & maintenance for first 6 months
                  </span>
                </li>
                <li className="flex items-center">
                  <CheckIcon className="text-sky-300" />
                  <span className="ml-4">
                    Optional support extensions available
                  </span>
                </li>
              </ul> */}

              <div className="mt-10 text-center">
                <Button
                  onClick={() => setIsPurchaseModalOpen(true)}
                  variant="solid"
                  className="w-full bg-gradient-to-r from-sky-600 to-indigo-600 text-white hover:from-sky-500 hover:to-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
                  aria-label="Purchase Wyecare for £20,000"
                >
                  Purchase now
                </Button>
                <p className="mt-4 text-xs text-slate-400">
                  All prices exclude applicable taxes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <Modal
        isOpen={isPurchaseModalOpen}
        onClose={() => setIsPurchaseModalOpen(false)}
        maxWidth="2xl"
      >
        <PurchaseForm
          plan="Lifetime License"
          price="£20,000"
          onClose={() => setIsPurchaseModalOpen(false)}
        />
      </Modal>
    </section>
  );
}

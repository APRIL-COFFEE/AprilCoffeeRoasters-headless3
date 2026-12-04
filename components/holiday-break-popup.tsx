"use client";

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { TriFergSvg } from "components/store/logo/landing-logos";
import { useEffect, useState } from "react";

const STORAGE_KEY = "april-holiday-break-2026";

const closeBtnClass =
  "btn-brand absolute right-0 top-0 z-10 flex h-5 w-[50px]! cursor-pointer items-center justify-center whitespace-nowrap border-[2pt] border-r-0 border-t-0 px-4 text-center text-sm font-bold uppercase max-md:my-0 max-md:h-8 max-md:px-2 max-md:py-1 max-md:text-base";

export default function HolidayBreakPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // localStorage unavailable — still show the popup
    }
    setOpen(true);
  }, []);

  function dismiss() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore write failures
    }
    setOpen(false);
  }

  return (
    <Dialog open={open} onClose={() => {}} className="relative z-50">
      <DialogBackdrop className="fixed inset-0 bg-white/75" />

      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 max-md:p-2">
          <DialogPanel className="relative w-full max-w-[720px] border-2 border-standard-grey bg-white px-8 py-10 text-standard-grey max-md:px-5 max-md:py-8">
            <button
              type="button"
              onClick={dismiss}
              aria-label="close-modal-button"
              className={closeBtnClass}
            >
              Close
            </button>

            <div className="grid gap-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-10">
              <DialogTitle className="font-header m-0 text-[22px] leading-[1.15] font-extrabold tracking-brand text-active uppercase max-md:pr-14 md:text-[28px] md:leading-[1.1]">
                Winter is here, and we are approaching our annual holiday
                break. Here are a few important dates to keep in mind.
              </DialogTitle>

              <div className="space-y-5 text-[13px] leading-[18px] max-md:text-[12px] max-md:leading-[17px]">
                <section>
                  <h3 className="type-h2 m-0 mb-1.5 text-[13px] uppercase">
                    Roastery
                  </h3>
                  <p className="m-0">
                    Place your order by December 13th for our final shipments
                    on December 17th. Production resumes on January 5th.
                  </p>
                </section>

                <section>
                  <h3 className="type-h2 m-0 mb-1.5 text-[13px] uppercase">
                    Store &amp; Shop
                  </h3>
                  <p className="m-0">
                    The April Store and SP Shop remain open through December
                    20th and reopen on January 2nd.
                  </p>
                </section>

                <p className="m-0">
                  Thank you for your continued support. We look forward to
                  sharing a few more weeks of coffee with you before resting,
                  recharging and preparing for 2027.
                </p>
              </div>
            </div>

            <div
              className="mt-10 flex items-end justify-center gap-1 md:mt-12"
              aria-hidden
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <TriFergSvg
                  key={index}
                  logo="blue"
                  className="block h-auto w-[17%] max-w-[100px]"
                />
              ))}
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}

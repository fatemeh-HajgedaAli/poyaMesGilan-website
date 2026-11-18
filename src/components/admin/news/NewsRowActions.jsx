"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  MoreHorizontal,
  Pencil,
  Eye,
  Trash2,
  X,
  AlertTriangle,
} from "lucide-react";

export default function NewsRowActions({ newsId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [menuPosition, setMenuPosition] = useState(null);

  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    function updatePosition() {
      const rect = buttonRef.current?.getBoundingClientRect();
      if (!rect) return;

      const menuHeight = 125;
      const menuWidth = 176;
      const gap = 10;

      const spaceBelow = window.innerHeight - rect.bottom;
      const openUpward = spaceBelow < menuHeight + gap;

      setMenuPosition({
        top: openUpward
          ? Math.max(8, rect.top - menuHeight - gap)
          : rect.bottom + gap,
        left: Math.max(
          10,
          Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 10),
        ),
      });
    }
    function handleOutsideClick(event) {
      if (
        buttonRef.current?.contains(event.target) ||
        menuRef.current?.contains(event.target)
      ) {
        return;
      }

      setIsOpen(false);
    }

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  return (
    <div className="flex items-center">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        aria-label="عملیات خبر"
        aria-expanded={isOpen}
        className="flex size-9 items-center justify-center rounded-lg text-[#888] transition hover:bg-[#f5f4f1] hover:text-[#8f7650]"
      >
        <MoreHorizontal size={20} />
      </button>

      {isOpen &&
        menuPosition &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: "fixed",
              top: menuPosition.top,
              left: menuPosition.left,
              zIndex: 100,
            }}
            className="w-44 overflow-hidden rounded-xl border border-[#eae7e0] bg-white p-1.5 shadow-xl"
          >
            <Link
              href={`/admin/news/${newsId}/edit`}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-[#555] transition hover:bg-[#f8f7f4]"
            >
              <Pencil size={15} />
              ویرایش خبر
            </Link>

            <button
              type="button"
              disabled
              title="صفحه مشاهده خبر هنوز ساخته نشده است"
              className="flex w-full cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-[#aaa]"
            >
              <Eye size={15} />
              مشاهده خبر
            </button>

            <div className="my-1 border-t border-[#f0ede7]" />

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setShowDeleteConfirm(true);
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={15} />
              حذف خبر
            </button>
          </div>,
          document.body,
        )}

      {showDeleteConfirm &&
        createPortal(
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 p-4">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`delete-news-title-${newsId}`}
              className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <AlertTriangle size={22} />
                </div>

                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(false)}
                  aria-label="بستن"
                  className="text-[#999] transition hover:text-[#333]"
                >
                  <X size={19} />
                </button>
              </div>

              <h3
                id={`delete-news-title-${newsId}`}
                className="mt-5 text-base font-bold text-[#292929]"
              >
                حذف این خبر؟
              </h3>

              <p className="mt-2 text-sm leading-7 text-[#888]">
                این خبر در حال حاضر از داده‌های آزمایشی استفاده می‌کند. حذف
                دائمی پس از اتصال دیتابیس فعال خواهد شد.
              </p>

              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="mt-6 h-11 w-full rounded-xl bg-[#3b3f43] text-sm font-medium text-white transition hover:bg-[#202124]"
              >
                متوجه شدم
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

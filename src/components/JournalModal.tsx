import { useEffect } from 'react';
import { X } from 'lucide-react';
import { JournalPost } from '../types';

interface JournalModalProps {
  post: JournalPost | null;
  onClose: () => void;
  onBookNow: () => void;
}

export function JournalModal({ post, onClose, onBookNow }: JournalModalProps) {
  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      onClick={onClose}
    >
      <article
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#131822] p-6 md:p-10 text-[#F9FAFB]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F9FAFB] hover:bg-[#F97316] hover:border-[#F97316] transition-colors"
          aria-label="Close article"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
          <span className="text-[#FB923C]">{post.topic}</span>
          <span aria-hidden="true">·</span>
          <span>{post.date}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>

        <h2 className="mt-3 pr-10 font-serif text-3xl font-semibold leading-tight tracking-tight text-white">
          {post.title}
        </h2>

        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#D1D5DB]">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-white/10 bg-[#0B0E14] p-5">
          <p className="text-xs font-semibold text-[#FB923C]">Studio Tip</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#E5E7EB]">{post.takeaway}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <p className="text-xs text-[#9CA3AF]">Written by Misheck Justin Mukabe · Makeni Villa</p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookNow();
            }}
            className="rounded-lg bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C] transition-colors"
          >
            Inquire About a Session
          </button>
        </div>
      </article>
    </div>
  );
}

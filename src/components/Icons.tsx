const p = { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, 'aria-hidden': true } as const;

export const SidebarIcon = () => (
  <svg {...p}>
    <rect x="1.5" y="2.5" width="13" height="11" rx="2" />
    <path d="M6 2.5v11" />
  </svg>
);
export const BellIcon = () => (
  <svg {...p}>
    <path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3z" />
    <path d="M6.5 14h3" />
  </svg>
);
export const FolderIcon = () => (
  <svg {...p} fill="currentColor" stroke="none">
    <path d="M1.5 4a1.5 1.5 0 0 1 1.5-1.5h3l1.5 1.5H13A1.5 1.5 0 0 1 14.5 5.5v6A1.5 1.5 0 0 1 13 13H3a1.5 1.5 0 0 1-1.5-1.5z" />
  </svg>
);
export const TermIcon = () => (
  <svg {...p}>
    <rect x="1.5" y="2.5" width="13" height="11" rx="1.5" />
    <path d="M4 6l2 2-2 2M8 10h4" />
  </svg>
);
export const BranchIcon = () => (
  <svg {...p} width={12} height={12}>
    <circle cx="4" cy="3.5" r="1.5" />
    <circle cx="4" cy="12.5" r="1.5" />
    <circle cx="12" cy="5.5" r="1.5" />
    <path d="M4 5v6M12 7c0 3-8 2-8 4" />
  </svg>
);
export const PlusIcon = () => (
  <svg {...p}>
    <path d="M8 3v10M3 8h10" />
  </svg>
);
export const BackIcon = () => (
  <svg {...p}>
    <path d="M10 3L5 8l5 5" />
  </svg>
);
export const ForwardIcon = () => (
  <svg {...p}>
    <path d="M6 3l5 5-5 5" />
  </svg>
);
export const SplitRightIcon = () => (
  <svg {...p} width={14} height={14}>
    <rect x="1.5" y="2.5" width="13" height="11" rx="1.5" />
    <path d="M8 2.5v11" />
  </svg>
);
export const SplitDownIcon = () => (
  <svg {...p} width={14} height={14}>
    <rect x="1.5" y="2.5" width="13" height="11" rx="1.5" />
    <path d="M1.5 8h13" />
  </svg>
);
export const CloseIcon = () => (
  <svg {...p} width={11} height={11} strokeWidth={1.6}>
    <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
  </svg>
);

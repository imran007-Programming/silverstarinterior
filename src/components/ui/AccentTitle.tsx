interface AccentTitleProps {
  text: string;
  accentClassName?: string;
}

export function AccentTitle({
  text,
  accentClassName = "text-secondary",
}: AccentTitleProps) {
  const words = text.trim().split(/\s+/);
  if (words.length <= 1) {
    return <>{text}</>;
  }

  let start = 1;
  let end = 2;

  if (words.length === 2 || words.length === 3) {
    start = 1;
    end = 2;
  } else if (words.length === 4) {
    start = 1;
    end = 3;
  } else {
    start = Math.floor((words.length - 2) / 2);
    end = start + 2;
  }

  const before = words.slice(0, start).join(" ");
  const middle = words.slice(start, end).join(" ");
  const after = words.slice(end).join(" ");

  return (
    <>
      {before && <>{before} </>}
      <span className={accentClassName}>{middle}</span>
      {after && <> {after}</>}
    </>
  );
}

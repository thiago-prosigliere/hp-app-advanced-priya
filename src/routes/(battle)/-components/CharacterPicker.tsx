import { Character } from "@lib/constants/characters";

type CharacterPickerProps = {
  characters: Character[];
  selected: Character | null;
  onSelect: (character: Character | null) => void;
  excludeId?: string;
  label: string;
};

export const CharacterPicker = ({
  characters,
  selected,
  onSelect,
  excludeId,
  label,
}: CharacterPickerProps) => {
  const options = characters.filter((c) => c.id !== excludeId && c.image);

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <label className="text-sm font-medium tracking-widest text-amber-200 uppercase">
        {label}
      </label>

      <div className="relative h-64 w-48 overflow-hidden rounded-2xl bg-amber-950/20 shadow-lg shadow-zinc-950 ring-1 ring-amber-200/10">
        {selected?.image ? (
          <>
            <img
              src={selected.image}
              alt={selected.name ?? "Selected character"}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-stone-900/20" />
            <span className="absolute right-0 bottom-4 left-0 z-10 text-center text-lg font-light tracking-wide text-amber-50">
              {selected.name}
            </span>
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-amber-200/40">
            No character selected
          </div>
        )}
      </div>

      <select
        aria-label={label}
        value={selected?.id ?? ""}
        onChange={(e) => {
          const next = options.find((c) => c.id === e.target.value) ?? null;
          onSelect(next);
        }}
        className="h-10 w-48 rounded-xl border border-amber-200/10 bg-amber-950/30 px-3 text-sm text-amber-50 focus:border-amber-200/30 focus:outline-none"
      >
        <option value="">Choose a character...</option>
        {options.map((character) => (
          <option key={character.id} value={character.id}>
            {character.name}
            {character.house ? ` — ${character.house}` : ""}
          </option>
        ))}
      </select>
    </div>
  );
};

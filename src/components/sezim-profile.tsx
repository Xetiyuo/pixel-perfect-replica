import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getProfile, saveProfile } from "@/lib/profile.functions";
import { useSezimAuth } from "./sezim-auth";
import { text, type Lang, type Words } from "@/lib/sezim";
export function ProfilePanel({ lang, onSignOut }: { lang: Lang; onSignOut: () => Promise<void> }) {
  const { user } = useSezimAuth();
  const t = (w: Words) => text(lang, w);
  const get = useServerFn(getProfile);
  const save = useServerFn(saveProfile);
  const cache = useQueryClient();
  const profile = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: () => get(),
    enabled: !!user,
    retry: false,
  });
  const [name, setName] = useState<string | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [logoutError, setLogoutError] = useState(false);
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => cache.invalidateQueries({ queryKey: ["profile", user?.id] }),
  });
  const currentName = name ?? profile.data?.display_name ?? "";
  const currentAvatar = avatar ?? profile.data?.avatar ?? "cyan";
  return (
    <div className="profile-panel">
      <div className={"profile-avatar avatar-" + currentAvatar}>
        {currentName.trim().slice(0, 2).toUpperCase() || "S"}
      </div>
      <p>{user?.email}</p>
      {profile.isPending ? (
        <p role="status">{t(["Профиль жүктелуде…", "Загрузка профиля…", "Loading profile…"])}</p>
      ) : profile.isError ? (
        <p role="alert">
          {t([
            "Профиль жүктелмеді.",
            "Не удалось загрузить профиль.",
            "Profile could not be loaded.",
          ])}
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            mutation.mutate({ data: { display_name: currentName, avatar: currentAvatar } });
          }}
        >
          <label>
            {t(["Аты-жөніңіз", "Ваше имя", "Display name"])}
            <input
              required
              maxLength={80}
              value={currentName}
              onChange={(e) => {
                setName(e.target.value);
                mutation.reset();
              }}
            />
          </label>
          <fieldset>
            <legend>{t(["Аватар түсі", "Цвет аватара", "Avatar color"])}</legend>
            <div className="avatar-choices">
              {(
                [
                  ["cyan", ["Көгілдір", "Голубой", "Cyan"]],
                  ["blue", ["Көк", "Синий", "Blue"]],
                  ["purple", ["Күлгін", "Фиолетовый", "Purple"]],
                  ["green", ["Жасыл", "Зелёный", "Green"]],
                ] as const
              ).map(([color, label]) => (
                <button
                  type="button"
                  key={color}
                  aria-label={t(label)}
                  aria-pressed={currentAvatar === color}
                  className={"avatar-choice avatar-" + color}
                  onClick={() => {
                    setAvatar(color);
                    mutation.reset();
                  }}
                >
                  {currentAvatar === color ? "✓" : "S"}
                </button>
              ))}
            </div>
          </fieldset>
          <button className="button" disabled={mutation.isPending || !currentName.trim()}>
            {t(["Профильді сақтау", "Сохранить профиль", "Save profile"])}
          </button>
          {mutation.isSuccess && (
            <p role="status">{t(["Профиль сақталды", "Профиль сохранён", "Profile saved"])}</p>
          )}
          {mutation.isError && (
            <p role="alert">
              {t([
                "Сақтау аяқталмады. Қайталаңыз.",
                "Не удалось сохранить. Повторите.",
                "Save failed. Try again.",
              ])}
            </p>
          )}
        </form>
      )}
      <button
        className="button secondary"
        disabled={leaving}
        onClick={async () => {
          setLeaving(true);
          setLogoutError(false);
          try {
            await onSignOut();
          } catch {
            setLogoutError(true);
          } finally {
            setLeaving(false);
          }
        }}
      >
        {t(["Шығу", "Выйти", "Sign out"])}
      </button>
      {logoutError && (
        <p role="alert">{t(["Шығу аяқталмады.", "Не удалось выйти.", "Sign-out failed."])}</p>
      )}
    </div>
  );
}

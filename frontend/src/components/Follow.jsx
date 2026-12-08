import React, { useEffect, useState } from "react";
import { Check } from "lucide-react";

const Follow = ({
  authorid,
  followLabel = "Follow",
  variant = "default",
  onFollowChange,
  initialStatus,
}) => {
  const [isfollowing, setisfollowing] = useState(initialStatus ?? false);
  const [loading, setloading] = useState(initialStatus === undefined);
  const [isSubmitting, setisSubmitting] = useState(false);
  const base_url = import.meta.env.VITE_API_BASE;

  useEffect(() => {
    if (initialStatus !== undefined) {
      setisfollowing(initialStatus);
      setloading(false);
      return;
    }

    let active = true;

    const checkfollow = async () => {
      try {
        const res = await fetch(`${base_url}/checkfollow/${authorid}`, {
          method: "GET",
          credentials: "include",
        });
        if (!res.ok) {
          throw new Error("Could not check follow status.");
        }

        const result = await res.json();
        if (active) {
          setisfollowing(result.isfollow);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (active) {
          setloading(false);
        }
      }
    };

    checkfollow();
    return () => {
      active = false;
    };
  }, [authorid, base_url, initialStatus]);

  const toggleFollow = async () => {
    setisSubmitting(true);
    try {
      const res = await fetch(`${base_url}/follow/${authorid}`, {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error("Could not update follow status.");
      }

      const result = await res.json();
      setisfollowing(result.isfollow);
      onFollowChange?.(result.isfollow === 1);
    } catch (err) {
      console.error(err);
    } finally {
      setisSubmitting(false);
    }
  };

  if (isfollowing === -1) {
    return null;
  }

  const cardVariant = variant === "card";

  return (
    <button
      type="button"
      onClick={toggleFollow}
      disabled={loading || isSubmitting}
      aria-pressed={isfollowing === 1}
      className={
        cardVariant
          ? `inline-flex min-w-24 items-center justify-center gap-1 rounded-full border px-4 py-1 text-xs font-medium transition-colors disabled:cursor-wait disabled:opacity-60 ${
              isfollowing === 1
                ? "border-secondary bg-surface text-text hover:bg-highlight"
                : "border-secondary bg-secondary text-text hover:brightness-95"
            }`
          : `rounded-button border border-border bg-secondary px-3 py-1 text-xs font-bold text-text transition-colors hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 ${
              isSubmitting ? "cursor-not-allowed opacity-50" : ""
            }`
      }
    >
      {isfollowing === 1 ? (
        <>
          {cardVariant && <Check size={14} aria-hidden="true" />}
          Following
        </>
      ) : (
        followLabel
      )}
    </button>
  );
};

export default Follow;

import React, { useEffect, useState } from "react";
import { Heart, UserRoundMinus, UserRoundPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Follow from "./Follow";

const formatDate = (date) =>
  new Date(date).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

const SingleNotification = ({
  receiptid,
  receiptname,
  receiptavatar,
  notification,
  type,
  postid,
}) => {
  const [thought, setthought] = useState("");
  const base_url = import.meta.env.VITE_API_BASE;
  const navigate = useNavigate();
  const [loading, setloading] = useState(Boolean(postid));

  useEffect(() => {
    if (!postid) {
      return;
    }

    const getThought = async () => {
      try {
        const res = await fetch(`${base_url}/getThought/${postid}`, {
          method: "GET",
          credentials: "include",
        });

        if (!res.ok) {
          throw new Error("could not load the thought");
        }

        const result = await res.json();
        setthought(result.thought || "");
      } catch (err) {
        console.log(err);
      } finally {
        setloading(false);
      }
    };

    getThought();
  }, [base_url, postid]);

  const openProfile = () => {
    navigate(`/profile/${receiptid}`);
  };
  const isLike = type === "like";
  const isFollow = type === "follow";
  const isUnread = notification.isRead === false;
  const displayName = receiptname || "User";
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="flex min-w-0 items-center gap-3 rounded-card border border-feed-border bg-surface/75 px-3 py-3 sm:px-4">
      <div className="relative h-12 w-12 shrink-0">
        {receiptavatar ? (
          <img
            src={receiptavatar}
            alt=""
            className="h-full w-full rounded-full bg-secondary object-cover"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center rounded-full bg-secondary text-sm font-semibold text-text">
            {initials}
          </span>
        )}
        <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-surface bg-surface text-like">
          {isLike ? (
            <Heart size={13} strokeWidth={1.8} />
          ) : isFollow ? (
            <UserRoundPlus size={13} strokeWidth={1.8} />
          ) : (
            <UserRoundMinus size={13} strokeWidth={1.8} />
          )}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm leading-snug text-text sm:text-base">
          <button
            type="button"
            onClick={openProfile}
            className="font-semibold hover:underline"
          >
            {displayName}
          </button>{" "}
          {isLike
            ? "liked your thought"
            : isFollow
              ? "followed you"
              : "unfollowed you"}
        </p>

        {isLike && (
          <div className="mt-1.5">
            {loading ? (
              <span className="text-xs text-muted">Loading thought...</span>
            ) : thought ? (
              <p className="inline-block max-w-full rounded-lg bg-emotion-sadness px-3 py-1 text-sm text-text">
                {thought}
              </p>
            ) : null}
          </div>
        )}

        <time
          dateTime={notification.createdAt}
          className="mt-1 block text-xs text-muted sm:text-sm"
        >
          {formatDate(notification.createdAt)}
        </time>
      </div>

      {isFollow && (
        <div className="shrink-0">
          <Follow authorid={receiptid} followLabel="Follow back" />
        </div>
      )}

      {isUnread && (
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full bg-error"
          aria-label="Unread notification"
        />
      )}
    </article>
  );
};

export default SingleNotification;

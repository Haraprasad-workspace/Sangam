import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NotFoundPage from "./NotFoundPage";
import SangamHero from "../components/SangamHero";
import SingleNotification from "../components/SingleNotification";

const filters = [
  { label: "All", value: "all" },
  { label: "Likes", value: "like" },
  { label: "Follows", value: "follow" },
];

const getDateKey = (date) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);

const NotificationList = () => {
  const base_url = import.meta.env.VITE_API_BASE;
  const [noti, setnoti] = useState([]);
  const [loading, setloading] = useState(true);
  const [isloggedin, setisloggedin] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const checklogin = async () => {
    try {
      const res = await fetch(`${base_url}/checkUser`, {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();
      setisloggedin(data.loggedIn);
    } catch (err) {
      console.log(err);
      setisloggedin(false);
    }
  };

  const notifications = async () => {
    try {
      const res = await fetch(`${base_url}/getnotifications`, {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("some problem encountered");
      }

      const result = await res.json();
      setnoti(result.notifications || []);
    } catch (err) {
      console.log(err);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    checklogin();
    notifications();
  }, []);

  const visibleNotifications = useMemo(() => {
    if (activeFilter === "all") {
      return noti;
    }

    return noti.filter((notification) =>
      activeFilter === "follow"
        ? notification.type === "follow" || notification.type === "unfollow"
        : notification.type === activeFilter,
    );
  }, [activeFilter, noti]);

  const todayKey = getDateKey(new Date());
  const todayNotifications = visibleNotifications.filter(
    (notification) => getDateKey(new Date(notification.createdAt)) === todayKey,
  );
  const earlierNotifications = visibleNotifications.filter(
    (notification) => getDateKey(new Date(notification.createdAt)) !== todayKey,
  );

  if (loading) {
    return <SangamHero />;
  }

  if (!isloggedin) {
    return <NotFoundPage />;
  }

  const renderNotifications = (items) =>
    items.map((notification) => (
      <SingleNotification
        key={notification._id}
        receiptid={notification.sender._id}
        receiptname={notification.sender.name}
        receiptavatar={notification.sender.avatarurl}
        notification={notification}
        type={notification.type}
        postid={notification.post || null}
      />
    ));

  return (
    <div className="min-h-screen w-full font-sans">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-3 pb-20 pt-6 sm:px-6 md:py-8">
        <section className="rounded-card border border-feed-border bg-surface/80 p-4 shadow-card backdrop-blur-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="sangam-page-title">Notifications</h1>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter notifications">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                aria-pressed={activeFilter === filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  activeFilter === filter.value
                    ? "border-highlight bg-highlight text-text"
                    : "border-feed-border bg-surface/70 text-text hover:bg-highlight/60"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {visibleNotifications.length === 0 ? (
            <div className="sangam-empty-state mt-5">
              {noti.length === 0
                ? "No notifications yet."
                : `No ${activeFilter === "like" ? "likes" : "follow"} notifications yet.`}
            </div>
          ) : (
            <div className="mt-5 space-y-5">
              {todayNotifications.length > 0 && (
                <section aria-labelledby="today-notifications">
                  <h2
                    id="today-notifications"
                    className="mb-2 text-sm font-medium text-muted"
                  >
                    Today
                  </h2>
                  <div className="space-y-2">{renderNotifications(todayNotifications)}</div>
                </section>
              )}

              {earlierNotifications.length > 0 && (
                <section aria-labelledby="earlier-notifications">
                  <h2
                    id="earlier-notifications"
                    className="mb-2 text-sm font-medium text-muted"
                  >
                    Earlier
                  </h2>
                  <div className="space-y-2">{renderNotifications(earlierNotifications)}</div>
                </section>
              )}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NotificationList;

//all imports 

import { Heart } from "lucide-react";
import React, {useState , useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";


const Like = ({ postid, initialStatus }) => {

  const base_url = import.meta.env.VITE_API_BASE;
  const navigate = useNavigate();
  const [checklike, setchecklike] = useState(initialStatus?.likedbyuser ?? null);
  const [likecount, setlikecount] = useState(initialStatus?.likecount ?? null);
  const [loading, setloading] = useState(!initialStatus);
  const [isSubmitting, setisSubmitting] = useState(false);

  const likethought = async () => {
    const previousLike = Boolean(checklike);
    const previousCount = likecount ?? 0;
    const nextLike = !previousLike;

    setchecklike(nextLike);
    setlikecount(previousCount + (nextLike ? 1 : -1));
    setisSubmitting(true);

    try {
      const res = await fetch(`${base_url}/likeThought/${postid}`, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("could not able to like this post");
      }
      const result = await res.json();
      const savedLike = Boolean(result.islike);
      setchecklike(savedLike);
      setlikecount(previousCount + (savedLike ? 1 : -1));
    } catch (err) {
      setchecklike(previousLike);
      setlikecount(previousCount);
      Swal.fire({
        title: "Unable to like",
        text: `${err}`,
        icon: "error",
        showCloseButton: true,
      });
      console.error(err);
    } finally {
      setisSubmitting(false);
    }
  };

  const likeusers = () => {
    navigate(`/getLikes/${postid}`);
  };

  useEffect(() => {
    if (initialStatus) {
      setchecklike(initialStatus.likedbyuser);
      setlikecount(initialStatus.likecount);
      setloading(false);
      return;
    }

    let active = true;

    const checklikestatus = async () => {
      try {
        const res = await fetch(`${base_url}/likestatus/${postid}`, {
          method: "GET",
          credentials: "include",
        });

        if (!res.ok) {
          throw new Error("some error caught in the request");
        }
        const data = await res.json();
        if (active) {
          setchecklike(data.likedbyuser);
          setlikecount(data.likecount);
        }
      } catch (err) {
        if (active) {
          Swal.fire({
            title: "Unable to fetch like status",
            text: `${err}`,
            icon: "error",
            showCloseButton: true,
          });
          console.error(err);
        }
      } finally {
        if (active) {
          setloading(false);
        }
      }
    };

    checklikestatus();
    return () => {
      active = false;
    };
  }, [base_url, initialStatus, postid]);

  if(loading){
    return (
      <p className="text-muted text-sm">Loading..</p>
    )
  }
  return (

    <div className="mt-2 flex items-center gap-2">
      <button
        type="button"
        aria-label={checklike ? "Unlike thought" : "Like thought"}
        aria-pressed={Boolean(checklike)}
        onClick={likethought}
        disabled={isSubmitting}
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
          checklike ? "text-like" : "text-muted hover:text-like"
        }`}
      >
        <Heart
          className="h-5 w-5 md:h-6 md:w-6"
          fill={checklike ? "currentColor" : "none"}
          strokeWidth={2}
        />
      </button>
      <button
        type="button"
        onClick={likeusers}
        className="flex items-center gap-1 text-xs text-muted hover:text-text md:text-sm"
      >
        <span>{checklike ? "Liked" : "Like"}</span>
        <span>{likecount}</span>
      </button>
    </div>


  );
};

export default Like;

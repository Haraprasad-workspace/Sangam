//all imports 

import { Heart } from "lucide-react";
import React, {useState , useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";


const Like = ({ postid }) => {

  const base_url = import.meta.env.VITE_API_BASE;
  const navigate = useNavigate();
  const [checklike, setchecklike] = useState(null);
  const [likecount, setlikecount] = useState(null);
  const [checkcount, setcheckcount] = useState(0);
  const [loading, setloading] = useState(true);
   const [isSubmitting, setisSubmitting] = useState(false);

  const likethought = async () => {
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
      if(checkcount==0){
        setcheckcount(1);
      }else{
        setcheckcount(0);
      }
      console.log(result);

    } 
    catch (err) {

      Swal.fire({
        title:"Unable to like",
        text:`${err}`,
        icon:"error",
        showCloseButton:true
      })
      console.log(err);
    }finally{
      setisSubmitting(false);
    }
  };

  const likeusers=()=>{
    navigate(`/getLikes/${postid}`);
  }

  const checklikestatus=async () => {
      
    try{
      const res =  await fetch(`${base_url}/likestatus/${postid}`, {
        method:"GET",
        credentials:"include"
      })

      if(!res.ok){
        throw new Error("some error caught in the request");
      }
      let data = await res.json();
      setchecklike(data.likedbyuser);
      setlikecount(data.likecount);
    }
    catch(err){
      Swal.fire({
        title:"Unable to fetch like status",
        text:`${err}`,
        icon:"error",
        showCloseButton:true
      })
      console.log(err);
    }finally{
      setloading(false);
    }
  }

  // useEffect(() => {
  //   checklikestatus();
  // },[] ) 


  useEffect(() => {
    checklikestatus();
  },[checkcount] )   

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

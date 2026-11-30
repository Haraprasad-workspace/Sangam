import React, { useEffect , useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2"


const ThoughtForm = ({suggestion}) => {
  const base_url = import.meta.env.VITE_API_BASE;
  const Navigate = useNavigate();
  const ai_url = import.meta.env.VITE_AI_API ;
  const [submitting, setsubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors } , setValue } = useForm();
  const token = import.meta.env.VITE_TOKEN
  const onsubmit = async (data) => {
    setsubmitting(true);
    try {
      const aiRes = await fetch(`${ai_url}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
           "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ thought: data.thought })
      });

      if (aiRes.ok) {
        const aiResult = await aiRes.json();

        // attach AI response to data
        data.emotion = aiResult.emotion;
        data.confidence = aiResult.confidence;
      }
      const res = await fetch(`${base_url}/writeThought`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body:JSON.stringify(data)
      });


      if (!res.ok) {
        throw new Error("could not write your post ");
      }else {
        await Swal.fire({
          title:"Posted!!",
          text:"Your thought has been posted successfully",
          icon:'success',
          timer:1200,
          showCloseButton:false
        })

        Navigate('/home');

      }
    } catch (err) {


      console.log(err);

      Swal.fire({
        title:"error",
        text:`${err}`,
        icon:"error",
        showCloseButton:true
      })

    }finally{
      setsubmitting(false);
    }
  };

  useEffect(() => {
    if(suggestion){
      setValue("thought",suggestion);
    }
  }, [suggestion , setValue])
  
  if(submitting){
    return(
      <div className="mt-4 p-2 flex flex-col items-center font-oswald">
          Evaluating the Emotion from Ai Engine...
      </div>
    )
  }
  return (
    <form
      onSubmit={handleSubmit(onsubmit)}
      className="mt-4 p-2 flex flex-col items-center font-oswald"
    >
      <textarea
        {...register("thought", {
          required: "Thought cannot be empty ",
          maxLength: { value: 100, message: "maximum length is 100" },
        })}
        className="w-[90%] md:w-[300px] h-40 md:h-[200px] border border-border bg-surface px-3 py-3 md:px-4 md:py-4 rounded-button text-text placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
        placeholder="share your thought in maximum 100 words"
      ></textarea>
      {errors.thought && (
        <p className="text-error">{errors.thought.message}</p>
      )}

      <button
        type="submit"
        className="mt-5 mb-3 w-32 md:w-fit px-5 py-2 rounded-button border border-primary bg-primary text-text text-sm md:text-base hover:bg-primary-hover transition-colors"
      >
        Post
      </button>
    </form>
  );
};

export default ThoughtForm;

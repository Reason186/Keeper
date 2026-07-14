import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Fab } from "@mui/material";
import { Zoom } from "@mui/material";

function CreateArea(props) {

  function handleInput(event) {
    const {name, value} = event.target;

    setNote((prev) => {
      return {
        ...prev,
        [name] : value
      }
    })
  };

  const [note, setNote] = useState({
    title: "",
    content: ""
  });

  function addNote(elem) {
    props.onAdd((prev) => {
      return [
        ...prev,
        elem
      ]
    })

    props.storeNotes();
    
    setNote({
      title: "",
      content: ""
    })
  };

  const [isExpanded, setExpanded] = useState(false);

  return (
    <div>
      <form className="create-note">
        {isExpanded && (<input onChange={handleInput} value={note.title} name="title" placeholder="Title" />)}
        <textarea onChange={handleInput} onClick={() => {
          setExpanded(true)
        }} value={note.content} name="content" placeholder="Take a note..." rows={isExpanded ? "3" : "1"} />
        <Zoom in={isExpanded}>
          <Fab type="button" onClick={() => {
            addNote(note);
            }}>
            <AddIcon />
          </Fab>
        </Zoom>
      </form>
    </div>
  );
}

export default CreateArea;

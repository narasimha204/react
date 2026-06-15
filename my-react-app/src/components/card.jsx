import React from "react";
function Card(props) {
    return (
        <div className="card">
            <h2>Id:{props.title}</h2>
            <p>Student Name:{props.name}</p>
            <p>Student study Topic.:{props.description}</p>
            <button>{props.buttonText}</button>
        </div>
    );
}

export default Card;
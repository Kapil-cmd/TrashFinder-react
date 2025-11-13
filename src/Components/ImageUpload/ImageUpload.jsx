import React,{useState,useRef} from "react";
function ImageUpload(){
    return(
        <div>
            <input type="file" accept="image/*" />
        </div>
    );
}
export default ImageUpload
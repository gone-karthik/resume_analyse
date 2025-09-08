import React, { useState } from "react";
import api from "../api";

export default function UploadCard({ onUploaded }) {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);

    function onFileChange(e) {
        setFile(e.target.files[0]);
    }

    async function upload() {
        if (!file) {
            alert("Please select a PDF file first.");
            return;
        }
        const fd = new FormData();
        fd.append("resume", file);

        try {
            setLoading(true);
            setProgress(10);
            const res = await api.post("/resumes/upload", fd, {
                headers: { "Content-Type": "multipart/form-data" },
                onUploadProgress: (ev) => {
                    if (ev.total) {
                        const p = Math.round((ev.loaded / ev.total) * 90) + 10;
                        setProgress(p);
                    }
                },
            });
            setProgress(100);
            setTimeout(() => setProgress(0), 500);
            setFile(null);

            // backend returns saved row (with id)
            if (res.data && res.data.id) {
                onUploaded(res.data.id);
                alert("Upload successful");
            } else {
                onUploaded(null);
                alert("Uploaded but no response id");
            }
        } catch (err) {
            console.error(err);
            alert("Upload failed. Is backend running?");
        } finally {
            setLoading(false);
        }
    }

    return ( <
        div className = "card" >
        <
        h3 style = {
            { margin: 0 } } > Upload Resume < /h3> <
        p className = "small" > PDF only.Max 8 MB. < /p>

        <
        div className = "upload-area"
        style = {
            { marginTop: 12 } } >
        <
        label className = "file-button" > { file ? file.name : "Choose PDF file" } <
        input type = "file"
        accept = "application/pdf"
        onChange = { onFileChange }
        style = {
            { display: "none" } }
        /> <
        /label>

        <
        button className = "btn"
        onClick = { upload }
        disabled = { loading } > { loading ? "Uploading..." : "Upload & Analyse" } <
        /button> <
        /div>

        <
        div className = "progress" > < i style = {
            { width: `${progress}%` } } > < /i></div >
        <
        div className = "small"
        style = {
            { marginTop: 10 } } > Tip: try a one - page PDF
        for faster parsing. < /div> <
        /div>
    );
}
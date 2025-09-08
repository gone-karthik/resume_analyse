import React, { useEffect, useState } from "react";
import api from "../api";

export default function HistoryGrid({ onSelect }) {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(false);

    async function fetchList() {
        try {
            setLoading(true);
            const res = await api.get("/resumes");
            setList(res.data || []);
        } catch (err) {
            console.error(err);
            alert("Failed to load history. Is backend running?");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchList();
        // eslint-disable-next-line
    }, []);

    return ( <
        div className = "card" >
        <
        div style = {
            { display: "flex", justifyContent: "space-between", alignItems: "center" } } >
        <
        h3 style = {
            { margin: 0 } } > Past Resumes < /h3> <
        div className = "small" > Total: { list.length } < /div> <
        /div>

        {
            list.length === 0 ? ( <
                div className = "small"
                style = {
                    { marginTop: 12 } } > No resumes uploaded yet < /div>
            ) : ( <
                div className = "history-grid"
                style = {
                    { marginTop: 12 } } > {
                    list.map((r) => ( <
                        div key = { r.id }
                        className = "resume-card"
                        onClick = {
                            () => onSelect && onSelect(r.id) } >
                        <
                        div className = "resume-title" > { r.name || r.file_name || "Unnamed" } < /div> <
                        div className = "resume-meta" > { r.file_name } < /div>

                        <
                        div style = {
                            { marginTop: 10, display: "flex", justifyContent: "space-between" } } >
                        <
                        div className = "badge" > Score: { r.resume_rating != null ? r.resume_rating : "-" } < /div> <
                        div className = "small" > { new Date(r.uploaded_at).toLocaleString() } < /div> <
                        /div> <
                        /div>
                    ))
                } <
                /div>
            )
        }

        <
        div style = {
            { marginTop: 12, display: "flex", gap: 8 } } >
        <
        button className = "btn"
        onClick = { fetchList }
        disabled = { loading } > { loading ? "Refreshing..." : "Refresh" } < /button> <
        /div> <
        /div>
    );
}
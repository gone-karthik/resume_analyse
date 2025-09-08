import React, { useEffect, useState } from "react";
import api from "../api";

export default function DetailsPanel({ resumeId }) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!resumeId) {
            setData(null);
            return;
        }
        (async() => {
            try {
                setLoading(true);
                const res = await api.get(`/resumes/${resumeId}`);
                setData(res.data);
            } catch (err) {
                console.error(err);
                alert("Failed to load resume details");
                setData(null);
            } finally {
                setLoading(false);
            }
        })();
    }, [resumeId]);

    if (!resumeId) {
        return ( <
            div className = "card details-panel" >
            <
            h3 style = {
                { margin: 0 } } > Details < /h3> <
            div className = "small"
            style = {
                { marginTop: 12 } } > Select a resume to see full analysis. < /div> <
            /div>
        );
    }

    if (loading) {
        return ( <
            div className = "card details-panel" >
            <
            h3 style = {
                { margin: 0 } } > Loading details… < /h3> <
            /div>
        );
    }

    if (!data) {
        return ( <
            div className = "card details-panel" >
            <
            h3 style = {
                { margin: 0 } } > Details < /h3> <
            div className = "small"
            style = {
                { marginTop: 12 } } > No details available. < /div> <
            /div>
        );
    }

    // helper for parsing fields that may be stored as JSON strings
    const parseJSON = (v) => {
        if (!v) return [];
        if (Array.isArray(v)) return v;
        try {
            return JSON.parse(v);
        } catch {
            return [v];
        }
    };

    const tech = parseJSON(data.technical_skills);
    const work = parseJSON(data.work_experience);
    const education = parseJSON(data.education);
    const upskill = parseJSON(data.upskill_suggestions);

    return ( <
        div className = "card details-panel" >
        <
        h3 style = {
            { margin: 0 } } > { data.name || data.file_name } < /h3> <
        div className = "small"
        style = {
            { marginTop: 6 } } > { data.email || "" }• { data.phone || "" } < /div>

        <
        div style = {
            { marginTop: 12 } } >
        <
        strong > Rating: < /strong> <span className="badge">{data.resume_rating != null ? data.resume_rating : "-"}/
        10 < /span> <
        /div>

        <
        div style = {
            { marginTop: 12 } } >
        <
        strong > Summary < /strong> <
        div style = {
            { whiteSpace: "pre-wrap", marginTop: 6 } } > { data.summary || (data.raw_text ? data.raw_text.slice(0, 300) : "-") } < /div> <
        /div>

        <
        div style = {
            { marginTop: 12 } } >
        <
        strong > Technical Skills < /strong> <
        div style = {
            { marginTop: 6 } } > { tech.length ? tech.join(", ") : "-" } < /div> <
        /div>

        <
        div style = {
            { marginTop: 12 } } >
        <
        strong > Work Experience < /strong> {
            work.length ? ( <
                    ul > {
                        work.map((w, i) => ( <
                            li key = { i } > { w.role ? `${w.role} @ ${w.company || ""} (${w.duration || ""})` : JSON.stringify(w) } < /li>
                        ))
                    } <
                    /ul>
                ) : < div style = {
                    { marginTop: 6 } } > - < /div>} <
                /div>

            <
            div style = {
                    { marginTop: 12 } } >
                <
                strong > Upskill Suggestions < /strong> <
                div style = {
                    { marginTop: 6 } } > { upskill.length ? upskill.join(", ") : "-" } < /div> <
                /div> <
                /div>
        );
    }
import React from 'react';
import { BeginDateTime } from "./BeginDateTime";
import { EndDateTime } from "./EndDateTime";
import { KeywordText } from "./KeywordText";
import { TimeZone } from "./TimeZone";
import { searchAndOpen } from "../src/lib";
import moment from "moment-timezone";
import { HistoryList } from './History';
import { useReducerWithLocalStorage } from "../src/state";
import { Usage } from './Usage';

export const Main: React.FC = () => {
    const timeZone = "Asia/Tokyo";
    const now = moment().tz(timeZone).toISOString();
    const oneHourLater = moment(now).tz(timeZone).add(1, "hour").toISOString();
    const [state, dispatch] = useReducerWithLocalStorage({
        histories: [], keyword: "", begin: now, end: oneHourLater, timeZone: timeZone
    });

    const onKeywordChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "setKeyword", payload: { keyword: ev.target.value }});
    };

    const onBeginChange = (date: string | null) => {
        if (date === null) {
            date = moment().tz("Asia/Tokyo").toISOString();
        }
        dispatch({ type: "setBegin", payload: { begin: date }});

        const oneHourLater = moment(date).add(1, "hour");
        dispatch({ type: "setEnd", payload: { end: oneHourLater.toISOString() }});
    };

    const onEndChange = (date: string | null) => {
        if (date === null) {
            date = moment().tz("Asia/Tokyo").toISOString();
        }
        dispatch({ type: "setEnd", payload: { end: date }});
    };

    const onTimeZoneChange = (ev: React.ChangeEvent<HTMLSelectElement>) => {
        dispatch({ type: "setTimeZone", payload: { timeZone: ev.target.value }});
    };

    const handleSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
        search();
        ev.preventDefault();
    };

    const search = () => {
        if (typeof window !== 'undefined') {
            dispatch({ type: "appendHistory", payload: {
                history: { keyword: state.keyword, begin: state.begin, end: state.end, timeZone: state.timeZone } } });
        }
        searchAndOpen(state.keyword, state.begin, state.end, state.timeZone);
    };

    return (
        <div style={{
            maxWidth: 720,
            margin: "0 auto",
            padding: "24px 16px",
            color: "#222",
            fontFamily: "Roboto, sans-serif",
            width: "100%",
            overflowX: "hidden",
        }}>
            <h1 style={{ margin: 0 }}>
                <a href="/" style={{ color: "inherit", textDecoration: "none" }}>Twitter Time Search</a>
            </h1>
            <Usage/>
            <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16, background: "#fff", width: "100%", overflowX: "hidden" }}>
                <form method={"post"} onSubmit={handleSubmit}>
                    <div style={{ display: "grid", gap: 12 }}>
                        <KeywordText value={state.keyword} onChange={onKeywordChange} />
                        <div
                            style={{
                                display: "grid",
                                gap: 12,
                                width: "100%",
                                gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
                            }}
                        >
                            <BeginDateTime value={state.begin} timeZone={state.timeZone} onChange={onBeginChange} />
                            <EndDateTime value={state.end} timeZone={state.timeZone} onChange={onEndChange} />
                            <TimeZone value={state.timeZone} onChange={onTimeZoneChange} />
                        </div>
                        <button type={"submit"} style={{ width: 120, minHeight: 40 }}>検索</button>
                        <HistoryList histories={state.histories} dispatch={dispatch} />
                    </div>
                </form>
            </div>
        </div>
    );
};

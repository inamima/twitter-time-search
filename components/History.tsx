import React from "react";
import { Actions } from "../src/state"
import { datetimeToText, searchAndOpen } from "../src/lib";


type history = {
    keyword: string;
    begin: string;
    end: string;
    timeZone: string;
};


interface Props {
    histories: Array<history>;
    dispatch: (h: Actions) => void;
}


const _HistoryList: React.FC<Props> = ({ histories, dispatch }) => {

    const useHistory = (h: history): void => {
        dispatch({ type: "setKeyword", payload: { keyword: h.keyword }});
        dispatch({ type: "setBegin", payload: { begin: h.begin }});
        dispatch({ type: "setEnd", payload: { end: h.end }});
    };

    const searchHistory = (h: history): void => {
        searchAndOpen(h.keyword, h.begin, h.end, h.timeZone);
    };

    const deleteHistory = (index: number): void => {
        dispatch({ type: "deleteHistory", payload: { index: index }});
    };

    const items = histories.map((h, index) => {
        return (
            <li key={index} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: "1px solid #ddd" }}>
                <button type="button" style={{ flex: 1, textAlign: "left", background: "transparent", border: "none", cursor: "pointer", padding: 0 }} onClick={() => useHistory(h)}>
                    <div style={{ fontWeight: 600 }}>{h.keyword || "(キーワードなし)"}</div>
                    <div style={{ color: "#666", fontSize: 13 }}>{datetimeToText(h.begin)} - {datetimeToText(h.end)}</div>
                </button>
                <button type="button" onClick={() => searchHistory(h)} aria-label="履歴を検索">検索</button>
                <button type="button" onClick={() => deleteHistory(index)} aria-label="履歴を削除">削除</button>
            </li>
        );
    });

    if (items.length === 0) {
        return <></>;
    } else {
        return (
            <>
                <h2 style={{ textAlign: "left", marginTop: 24, marginBottom: 8 }}>検索履歴</h2>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>{items}</ul>
            </>
        );
    }
};
export const HistoryList = _HistoryList;

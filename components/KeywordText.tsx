import * as React from 'react';
type Props = {
    onChange: (ev: React.ChangeEvent<HTMLInputElement>) => void;
    value: string;
};

export const KeywordText: React.FC<Props> = ({ onChange, value }: Props) => {
    return (
        <label style={{ display: "block", textAlign: "left", width: "100%", minWidth: 0 }}>
            <span style={{ display: "block", marginBottom: 6 }}>検索ワード</span>
            <input
                id="keyword-input"
                type="text"
                className="ios-shrink-control"
                style={{ display: "block", width: "100%", maxWidth: "100%", inlineSize: "100%", maxInlineSize: "100%", minWidth: 0, minHeight: 36, boxSizing: "border-box", padding: "8px 10px" }}
                value={value}
                onChange={onChange}
            />
        </label>
    );
};

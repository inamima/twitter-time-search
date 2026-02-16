import * as React from 'react';
type Props = {
    onChange: (ev: React.ChangeEvent<HTMLInputElement>) => void;
    value: string;
};

export const KeywordText: React.FC<Props> = ({ onChange, value }: Props) => {
    return (
        <label style={{ display: "block", textAlign: "left" }}>
            <span style={{ display: "block", marginBottom: 6 }}>検索ワード</span>
            <input
                id="keyword-input"
                type="text"
                style={{ width: "100%", minHeight: 36, boxSizing: "border-box", padding: "8px 10px" }}
                value={value}
                onChange={onChange}
            />
        </label>
    );
};

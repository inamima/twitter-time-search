import * as React from 'react';
import moment from "moment-timezone";

const zoneList = moment.tz.names();


type Props = {
    onChange: (ev: React.ChangeEvent<HTMLSelectElement>) => void;
    value: string;
};

export const TimeZone: React.FC<Props> = ({ onChange, value }: Props) => {
    return (
        <label style={{ display: "block", textAlign: "left", width: "100%", minWidth: 0 }}>
            <span style={{ display: "block", marginBottom: 6 }}>タイムゾーン</span>
            <select
                className="ios-shrink-control"
                onChange={onChange}
                style={{ display: "block", width: "100%", maxWidth: "100%", inlineSize: "100%", maxInlineSize: "100%", minWidth: 0, minHeight: 36, boxSizing: "border-box", padding: "8px 10px" }}
                value={value}
                id="timezone-input"
            >
                {zoneList.map(name => {
                    return <option key={name} value={name}>{name}</option>
                })}
            </select>
        </label>
    );
};

import * as React from 'react';
import moment from "moment-timezone";

const zoneList = moment.tz.names();


type Props = {
    onChange: (ev: React.ChangeEvent<HTMLSelectElement>) => void;
    value: string;
};

export const TimeZone: React.FC<Props> = ({ onChange, value }: Props) => {
    return (
        <label style={{ display: "block", textAlign: "left" }}>
            <span style={{ display: "block", marginBottom: 6 }}>タイムゾーン</span>
            <select
                onChange={onChange}
                style={{ width: "100%", minHeight: 36, boxSizing: "border-box", padding: "8px 10px" }}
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

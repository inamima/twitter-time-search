import * as React from 'react';
import moment from "moment-timezone";

type Props = {
    onChange: (date: string | null) => void;
    value: string;
    timeZone: string;
};

export const BeginDateTime: React.FC<Props> = ({ onChange, value, timeZone }: Props) => {
    const localValue = moment(value).tz(timeZone).format("YYYY-MM-DDTHH:mm");

    const onInputChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
        if (!ev.target.value) {
            onChange(null);
            return;
        }
        onChange(moment.tz(ev.target.value, "YYYY-MM-DDTHH:mm", timeZone).toISOString());
    };

    return (
        <label style={{ display: "block", textAlign: "left", width: "100%", minWidth: 0 }}>
            <span style={{ display: "block", marginBottom: 6 }}>次の時間以降</span>
            <input
                type="datetime-local"
                className="ios-shrink-control"
                style={{ display: "block", width: "100%", maxWidth: "100%", inlineSize: "100%", maxInlineSize: "100%", minWidth: 0, minHeight: 36, boxSizing: "border-box", padding: "8px 10px" }}
                value={localValue}
                onChange={onInputChange}
            />
        </label>
    );
};

"use client";
import { useState } from "react";
export default function MediaSize() {
  const [rate, setRate] = useState(44100),
    [seconds, setSeconds] = useState(60),
    [channels, setChannels] = useState(2);
  return (
    <div className="note-practice" style={{ marginTop: 18 }}>
      <h3>Audio lab · Predict the file size</h3>
      <p>
        Try switching from stereo to mono. How does the size of 16-bit
        uncompressed PCM change?
      </p>
      <div className="note-reader-actions">
        <label>
          Sample rate{" "}
          <select value={rate} onChange={(e) => setRate(+e.target.value)}>
            {[8000, 22050, 44100, 48000].map((n) => (
              <option key={n} value={n}>
                {n} Hz
              </option>
            ))}
          </select>
        </label>
        <label>
          Channels{" "}
          <select
            value={channels}
            onChange={(e) => setChannels(+e.target.value)}
          >
            <option value={1}>Mono</option>
            <option value={2}>Stereo</option>
          </select>
        </label>
        <label>
          Duration · {seconds} s{" "}
          <input
            type="range"
            min="1"
            max="180"
            value={seconds}
            onChange={(e) => setSeconds(+e.target.value)}
          />
        </label>
      </div>
      <output>
        {rate} × 16 × {channels} × {seconds} ÷ 8 ={" "}
        <strong>
          {((rate * 2 * channels * seconds) / 1000000).toFixed(3)} MB
        </strong>{" "}
        before headers
      </output>
    </div>
  );
}

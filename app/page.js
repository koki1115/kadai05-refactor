"use client";
import { useEffect, useState } from "react";

// 都市の一覧（緯度・経度）。天気データは Open-Meteo（APIキー不要）から取得する
const CITIES = [
  { name: "東京", lat: 35.6895, lon: 139.6917 },
  { name: "横浜", lat: 35.4437, lon: 139.638 },
  { name: "大阪", lat: 34.6937, lon: 135.5023 },
  { name: "名古屋", lat: 35.1815, lon: 136.9066 },
  { name: "札幌", lat: 43.0618, lon: 141.3545 },
  { name: "福岡", lat: 33.5904, lon: 130.4017 },
  { name: "那覇", lat: 26.2124, lon: 127.6809 },
];

// 天気コード（WMO）を日本語に直す
function weatherText(code) {
  if (code === 0) return "☀️ 快晴";
  if (code <= 3) return "⛅ 晴れ・くもり";
  if (code <= 48) return "🌫️ 霧";
  if (code <= 57) return "🌦️ 霧雨";
  if (code <= 67) return "🌧️ 雨";
  if (code <= 77) return "❄️ 雪";
  if (code <= 82) return "🌧️ にわか雨";
  if (code <= 86) return "❄️ にわか雪";
  return "⛈️ 雷雨";
}

export default function Home() {
  const [cityIndex, setCityIndex] = useState(0);
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("読み込み中…");
  const [isError, setIsError] = useState(false);
  const [reloadCount, setReloadCount] = useState(0);

  // 都市を変えた時・「更新」を押した時に天気を取り直す
  useEffect(() => {
    const c = CITIES[cityIndex];
    let cancelled = false;
    setStatus("読み込み中…");
    setIsError(false);
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=" + c.lat + "&longitude=" + c.lon +
      "&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min" +
      "&timezone=Asia%2FTokyo&forecast_days=4";
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then((d) => {
        if (cancelled) return;
        setData(d);
        setStatus(c.name + "の天気（" + new Date().toLocaleTimeString("ja-JP") + " 更新）");
      })
      .catch(() => {
        if (cancelled) return;
        setIsError(true);
        setStatus("天気を取得できませんでした。通信を確認して「更新」を押してください。");
      });
    return () => { cancelled = true; };
  }, [cityIndex, reloadCount]);

  return (
    <main>
      <h1>お天気アプリ</h1>
      <div className="controls">
        <select value={cityIndex} onChange={(e) => setCityIndex(Number(e.target.value))} aria-label="都市">
          {CITIES.map((c, i) => <option key={c.name} value={i}>{c.name}</option>)}
        </select>
        <button onClick={() => setReloadCount((n) => n + 1)}>更新</button>
      </div>
      <p id="status" className={isError ? "error" : ""}>{status}</p>
      {data && (
        <>
          <section id="now">
            <div className="temp">{Math.round(data.current.temperature_2m)}℃</div>
            <div>{weatherText(data.current.weather_code)}</div>
            <div>風速 {Math.round(data.current.wind_speed_10m)} km/h</div>
          </section>
          <ul id="forecast">
            {[1, 2, 3].map((i) => (
              <li key={data.daily.time[i]}>
                <span>{data.daily.time[i].slice(5).replace("-", "/")} {weatherText(data.daily.weather_code[i])}</span>
                <span>{Math.round(data.daily.temperature_2m_max[i])}℃ / {Math.round(data.daily.temperature_2m_min[i])}℃</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}

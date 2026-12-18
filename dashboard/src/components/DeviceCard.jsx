import { useState, useEffect } from "react";
import socket from "../services/socket";

function DeviceCard({ device }) {
    
    const [screen, setScreen] = useState(null);

    const [webcam, setWebcam] = useState(null);

    useEffect(() => {

        socket.on("screen-update", (data) => {

            if (data.deviceId === device.deviceId) {
                setScreen(data.image);
            }

        });

        socket.on("webcam-image", (data) => {

            if (data.deviceId === device.deviceId) {
                setWebcam(data.image);
            }

        });

        return () => {
            socket.off("screen-update");
            socket.off("webcam-image");
        };

    }, [device.deviceId]);

    const refreshScreen = () => {
        socket.emit("request-screenshot", device.deviceId);
    };

    const requestWebcam = () => {
        socket.emit("request-webcam", device.deviceId);
    };

    const shutdown = () => {
        socket.emit("shutdown", device.deviceId);
    };

    const restart = () => {
        socket.emit("restart", device.deviceId);
    };

    const lock = () => {
        socket.emit("lock", device.deviceId);
    };

    const metrics = [
        { label: "CPU", value: device.cpu, color: "violet" },
        { label: "Memory", value: device.ram, color: "cyan" },
        { label: "Storage", value: device.disk, color: "amber" }
    ];

    return (

        <div className="device-card">

            <div className="device-header">
                <div className="device-title">
                    <div className="device-avatar" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
                    </div>
                    <div>
                        <h2>{device.name}</h2>
                        <p>{device.os} {device.release}</p>
                    </div>
                </div>
                <span className="online"><span></span>Online</span>
            </div>

            <div className="metrics-grid">
                {metrics.map((metric) => (
                    <article className="metric-card" key={metric.label}>
                        <div className="metric-heading">
                            <span>{metric.label}</span>
                            <strong>{metric.value ?? 0}%</strong>
                        </div>
                        <div className="metric-track">
                            <div
                                className={`metric-fill ${metric.color}`}
                                style={{ width: `${Math.min(Number(metric.value) || 0, 100)}%` }}
                            ></div>
                        </div>
                    </article>
                ))}
            </div>

            <div className="device-details">
                <div>
                    <span>Battery</span>
                    <strong>{device.battery ?? "N/A"}{device.battery != null ? "%" : ""}</strong>
                </div>
                <div>
                    <span>Local address</span>
                    <strong>{device.local_ip || "Unknown"}</strong>
                </div>
                <div>
                    <span>Last update</span>
                    <strong>{device.time || "Just now"}</strong>
                </div>
            </div>

            {(screen || webcam) && (
                <div className="preview-grid">
                {
                    screen && (
                        <div className="preview">
                            <div className="preview-label">Screen</div>
                            <img
                                src={`data:image/jpeg;base64,${screen}`}
                                className="screen"
                                alt="Live Screen"
                            />
                        </div>
                    )
                }

                {
                    webcam && (
                        <div className="preview">
                            <div className="preview-label">Webcam</div>
                            <img
                                src={`data:image/jpeg;base64,${webcam}`}
                                className="screen"
                                alt="Webcam"
                            />
                        </div>
                    )
                }
                </div>
            )}

            <div className="buttons">
                <button onClick={refreshScreen}>
                    <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
                    Screen
                </button>
                <button onClick={requestWebcam}>
                    <svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/></svg>
                    Webcam
                </button>
                <button className="shutdown" onClick={shutdown}>
                    <svg viewBox="0 0 24 24"><path d="M12 2v10M5.6 5.6a9 9 0 1 0 12.8 0"/></svg>
                    Shutdown
                </button>
                <button className="restart" onClick={restart}>
                    <svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 6M20 4v7h-7"/></svg>
                    Restart
                </button>
                <button className="lock" onClick={lock}>
                    <svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
                    Lock
                </button>
            </div>

        </div>

    );

}

export default DeviceCard;
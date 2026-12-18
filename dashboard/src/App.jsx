import { useEffect, useState } from "react";
import socket from "./services/socket";
import DeviceCard from "./components/DeviceCard";
import "./styles/style.css";

function App() {

    const [devices, setDevices] = useState([]);
    const [connected, setConnected] = useState(socket.connected);

    useEffect(() => {

        socket.emit("get-devices");

        socket.on("device-list", (list) => {
            setDevices(list);
        });

        socket.on("connect", () => setConnected(true));
        socket.on("disconnect", () => setConnected(false));

        return () => {
            socket.off("device-list");
            socket.off("connect");
            socket.off("disconnect");
        };

    }, []);

    const average = (field) => {
        if (!devices.length) return 0;
        const total = devices.reduce((sum, device) => sum + (Number(device[field]) || 0), 0);
        return Math.round(total / devices.length);
    };

    return (

        <main className="app-shell">
            <header className="topbar">
                <div className="brand">
                    <div className="brand-mark" aria-hidden="true">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    <div>
                        <p className="brand-name">ControlHub</p>
                        <p className="brand-label">Device command center</p>
                    </div>
                </div>

                <div className={`connection-pill ${connected ? "is-online" : "is-offline"}`}>
                    <span className="connection-dot"></span>
                    {connected ? "Server connected" : "Server offline"}
                </div>
            </header>

            <section className="overview">
                <div>
                    <p className="eyebrow">Workspace overview</p>
                    <h1>Device Fleet</h1>
                </div>

                <div className="summary-grid">
                    <article className="summary-card">
                        <span>Devices online</span>
                        <strong>{devices.length}</strong>
                    </article>
                    <article className="summary-card">
                        <span>Average CPU</span>
                        <strong>{average("cpu")}<small>%</small></strong>
                    </article>
                    <article className="summary-card">
                        <span>Average RAM</span>
                        <strong>{average("ram")}<small>%</small></strong>
                    </article>
                </div>
            </section>

            {devices.length === 0 ? (
                <section className="empty-state">
                    <div className="empty-radar">
                        <span></span>
                    </div>
                    <h2>No devices connected</h2>
                    <p>Connected agents will appear here automatically.</p>
                </section>
            ) : (
                <section className="device-grid">
                    {devices.map(device => (
                        <DeviceCard
                            key={device.deviceId}
                            device={device}
                        />
                    ))}
                </section>
            )}
        </main>

    );

}

export default App;
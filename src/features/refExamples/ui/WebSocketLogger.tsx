import { useEffect, useRef } from "react";
import styles from "./RefExamples.module.css";

const WS_URL = "wss://ws.postman-echo.com/raw";

export const WebSocketLogger = () => {
    const socketRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        const socket = new WebSocket(WS_URL);
        socketRef.current = socket;

        socket.onopen = () => {
            console.log("WebSocket соединение установлено");
        };

        socket.onmessage = (event: MessageEvent) => {
            console.log("Входящее сообщение WebSocket:", event.data);
        };

        socket.onerror = (error) => {
            console.error("Ошибка WebSocket:", error);
        };

        socket.onclose = () => {
            console.log("WebSocket соединение закрыто");
        };

        return () => {
            socketRef.current?.close();
            socketRef.current = null;
        };
    }, []);

    const handleSendTestMessage = () => {
        if (socketRef.current?.readyState === WebSocket.OPEN) {
            socketRef.current.send(`Тестовое сообщение (${new Date().toLocaleTimeString()})`);
        } else {
            console.warn("Соединение еще не открыто или уже закрыто");
        }
    };

    return (
        <div className={styles.container}>
            <p className={styles.text}>
                Статус и логи входящих сообщений отображаются в консоли браузера.
            </p>
            <button
                type="button"
                className={styles.button}
                onClick={handleSendTestMessage}
            >
                Отправить тестовое сообщение
            </button>
        </div>
    );
};
// frontend/utils/socket.js
import { io } from "socket.io-client";
import { getUserId } from "./auth";

let socket = null;

export function initSocket() {
  if (!socket) {
    socket = io("http://localhost:4000");
    socket.emit("register", getUserId());
  }
  return socket;
}

export function getSocket() {
  return socket;
}

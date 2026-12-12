# -*- coding: utf-8 -*-
"""
Windows 98 模拟器 —— Flask 后端
--------------------------------
页面和交互都在前端（static/），Flask 只做三件事：
1. 把 templates/index.html 渲染出来
2. /api/system   给"系统属性"和 Internet Explorer 提供信息
3. /api/notes    记事本的读写（存到 data/notes.txt）

运行：
    python app.py            # 默认 http://127.0.0.1:5000
    python app.py 8080       # 换端口
"""

import os
import sys
from datetime import datetime
from importlib.metadata import version as pkg_version

from flask import Flask, jsonify, render_template, request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
NOTES_FILE = os.path.join(DATA_DIR, "notes.txt")
os.makedirs(DATA_DIR, exist_ok=True)

APP_NAME = "Windows 98 模拟器"
APP_VERSION = "1.0 (样品)"
BUILD_DATE = "2026-12-11"

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

app = Flask(__name__, static_folder="static", template_folder="templates")
app.config["JSON_AS_ASCII"] = False


def flask_version() -> str:
    try:
        return pkg_version("flask")
    except Exception:
        return "unknown"


@app.route("/")
def index():
    return render_template("index.html", version=APP_VERSION)


@app.get("/api/system")
def api_system():
    """给"系统属性"窗口和 IE 首页用的信息。"""
    return jsonify(
        {
            "app": APP_NAME,
            "version": APP_VERSION,
            "build": BUILD_DATE,
            "python": sys.version.split()[0],
            "flask": flask_version(),
            "server_time": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "host": request.host,
            "platform": os.name,
            "memory": "16.0 MB",  # 玩个梗，Win98 时代标配
            "user": "admin",
        }
    )


@app.get("/api/notes")
def get_notes():
    if not os.path.exists(NOTES_FILE):
        return jsonify({"text": "", "saved_at": None, "bytes": 0})
    with open(NOTES_FILE, "r", encoding="utf-8") as f:
        text = f.read()
    saved_at = datetime.fromtimestamp(os.path.getmtime(NOTES_FILE)).strftime(
        "%Y-%m-%d %H:%M:%S"
    )
    return jsonify({"text": text, "saved_at": saved_at, "bytes": len(text.encode("utf-8"))})


@app.post("/api/notes")
def save_notes():
    payload = request.get_json(silent=True) or {}
    text = payload.get("text", "")
    if not isinstance(text, str):
        return jsonify({"ok": False, "error": "text 必须是字符串"}), 400
    with open(NOTES_FILE, "w", encoding="utf-8") as f:
        f.write(text)
    return jsonify(
        {
            "ok": True,
            "bytes": len(text.encode("utf-8")),
            "saved_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        }
    )


def main() -> None:
    port = 5000
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print("端口必须是数字，已回退到 5000")
    print(f"{APP_NAME} {APP_VERSION} 已启动: http://127.0.0.1:{port}")
    print("按 Ctrl+C 停止服务")
    app.run(host="0.0.0.0", port=port, debug=False, use_reloader=False)


if __name__ == "__main__":
    main()
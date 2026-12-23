from app import create_app, socketio

app = create_app()

if __name__ == '__main__':
    # Run through Flask-SocketIO so Socket.IO background tasks and events
    # (start_stream/video_frame) are served by the correct runtime.
    # Disable the Werkzeug reloader: it can create a second CameraManager
    # and attempt to open the same physical RealSense device twice.
    socketio.run(
        app,
        host='0.0.0.0',
        port=5000,
        debug=False,
        allow_unsafe_werkzeug=True
    )

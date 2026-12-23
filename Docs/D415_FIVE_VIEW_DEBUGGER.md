# D415 Five-View Debugger

This feature adds five synchronized views from one RealSense pipeline:

1. RGB color image.
2. Infrared stream 1 (left imager).
3. Infrared stream 2 (right imager).
4. Raw Z16 depth preview (grayscale visualization).
5. Colorized depth preview.

## Frame payload

The Socket.IO `video_frame` event retains the existing fields and adds:

- `ir_left`: JPEG/base64 infrared stream 1.
- `ir_right`: JPEG/base64 infrared stream 2.
- `depth_raw`: PNG/base64 grayscale preview generated from the raw Z16 values.
- `depth_stats`: valid pixel count/ratio and min, max, mean and standard deviation in millimeters.

Important: `depth_raw` is a display preview, not the original measurement array. The server calculates statistics from the original Z16 frame and uses the device's depth scale. Do not use the preview pixel values for metrology.

## Hardware and bandwidth notes

The two IR streams are enabled at the configured depth resolution and frame rate. D415 stream combinations depend on firmware, USB bandwidth, and supported profiles. If pipeline startup fails, first test a supported depth/IR profile and USB 3 connection. RGB and depth/IR can have different resolutions.

## Validation checklist

- Connect an Intel RealSense D415 over USB 3.
- Confirm RGB, IR1, IR2, and depth profiles are supported together.
- Confirm all five panels update from the same frameset.
- Compare the displayed depth mean/std with a known stationary ROI before using the metrics for acceptance.
- Test disconnect/reconnect and configuration changes.

The repository CI/build and hardware streaming tests still need to be run on a machine with the camera attached.

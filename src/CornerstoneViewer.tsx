import React, { useRef, useEffect, useState } from "react";

// Cornerstone core
import * as cornerstone from "cornerstone-core";
import * as cornerstoneWADOImageLoader from "cornerstone-wado-image-loader";
import * as dicomParser from "dicom-parser";

// Cornerstone Tools (v2)
import * as cornerstoneTools from "cornerstone-tools";

// REQUIRED for cornerstone-tools v2
import * as cornerstoneMath from "cornerstone-math";
import Hammer from "hammerjs";

// ------------------------------------------------------
// Cornerstone Initialization (correct order)
// ------------------------------------------------------
cornerstoneWADOImageLoader.external.cornerstone = cornerstone;
cornerstoneWADOImageLoader.external.dicomParser = dicomParser;

cornerstoneTools.external.cornerstone = cornerstone;
cornerstoneTools.external.cornerstoneMath = cornerstoneMath;
cornerstoneTools.external.Hammer = Hammer;
cornerstoneTools.external.cornerstoneWADOImageLoader = cornerstoneWADOImageLoader;

cornerstoneTools.init({
  mouseEnabled: true,
  touchEnabled: true,
  showSVGCursors: true,
  globalToolSyncEnabled: true,
});

const CornerstoneViewer = () => {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const [imageId, setImageId] = useState<string | null>(null);

  // -----------------------------------------
  // File Loader
  // -----------------------------------------
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const blobUrl = URL.createObjectURL(file);
    setImageId(`wadouri:${blobUrl}`);
  };

  // -----------------------------------------
  // Setup cornerstone after file selected
  // -----------------------------------------
  useEffect(() => {
    if (!imageId || !elementRef.current) return;

    const element = elementRef.current;

    cornerstone.enable(element);

    // Add Tools
    cornerstoneTools.addTool(cornerstoneTools.WwwcTool);
    cornerstoneTools.addTool(cornerstoneTools.PanTool);
    cornerstoneTools.addTool(cornerstoneTools.ZoomTool);
    cornerstoneTools.addTool(cornerstoneTools.ZoomMouseWheelTool);

    // Activate tools
    cornerstoneTools.setToolActive("Wwwc", { mouseButtonMask: 1 });
    cornerstoneTools.setToolActive("Pan", { mouseButtonMask: 2 });
    cornerstoneTools.setToolActive("Zoom", { mouseButtonMask: 4 });
    cornerstoneTools.setToolActive("ZoomMouseWheel", {});

    // Load & display
    cornerstone.loadImage(imageId).then((image: any) => {
      cornerstone.displayImage(element, image);
    });

    return () => cornerstone.disable(element);
  }, [imageId]);

  // -----------------------------------------
  // Toolbar actions
  // -----------------------------------------
  const handleTool = (tool: string) => {
    console.log("tool-->",tool)
    cornerstoneTools.setToolActive(tool, { mouseButtonMask: 1 });
  };

  const handleReset = () => {
    if (!elementRef.current) return;
    cornerstone.reset(elementRef.current);
  };

  const handleFlipH = () => {
    const viewport: any = cornerstone.getViewport(elementRef.current!);
    viewport.hflip = !viewport.hflip;
    cornerstone.setViewport(elementRef.current!, viewport);
  };

  const handleFlipV = () => {
    const viewport: any = cornerstone.getViewport(elementRef.current!);
    viewport.vflip = !viewport.vflip;
    cornerstone.setViewport(elementRef.current!, viewport);
  };

  const handleInvert = () => {
    const viewport: any = cornerstone.getViewport(elementRef.current!);
    viewport.invert = !viewport.invert;
    cornerstone.setViewport(elementRef.current!, viewport);
  };

  // -----------------------------------------
  return (
    <div style={{ display: "flex", height: "100vh", background: "#1a1a1a" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "180px",
          background: "#222",
          color: "white",
          padding: "15px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <h3 style={{ marginBottom: "10px" }}>Tools</h3>

        <input type="file" accept=".dcm" onChange={handleFileSelect} />

        <button onClick={() => handleTool("Wwwc")}>Window / Level</button>
        <button onClick={() => handleTool("Pan")}>Pan</button>
        <button onClick={() => handleTool("Zoom")}>Zoom</button>

        <hr />

        <button onClick={handleReset}>Reset View</button>
        <button onClick={handleFlipH}>Flip Horizontal</button>
        <button onClick={handleFlipV}>Flip Vertical</button>
        <button onClick={handleInvert}>Invert Image</button>
      </div>

      {/* Viewer */}
      <div
        ref={elementRef}
        style={{ width: 512, height: 512, background: "black" }}
      />
    </div>
  );
};

export default CornerstoneViewer;


import { useCallback } from "react";

import { useDropzone } from "react-dropzone";

const UploadDropzone = ({ onDrop, loading }) => {
  const handleDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        onDrop(acceptedFiles[0]);
      }
    },
    [onDrop],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleDrop,
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      className={`
        cursor-pointer rounded-[2rem] border-2 border-dashed p-8 text-center transition sm:p-16
        ${
          isDragActive
            ? "border-cyan-300 bg-cyan-300/10 shadow-2xl shadow-cyan-950/30"
            : "border-white/10 bg-slate-900/90 hover:border-cyan-300/50"
        }
      `}
    >
      <input {...getInputProps()} />

      {loading ? (
        <div>
          <div className="mx-auto mb-5 h-14 w-14 animate-spin rounded-full border-4 border-cyan-300/20 border-t-cyan-300" />

          <div className="mb-3 text-2xl font-semibold">AI Processing...</div>

          <p className="text-slate-400">
            Extracting travel dates, route, and stay details
          </p>
        </div>
      ) : (
        <div>
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-amber-300 text-3xl font-black text-slate-950">
            AI
          </div>

          <h2 className="mb-2 text-2xl font-semibold">
            Drag & Drop Travel Documents
          </h2>

          <p className="text-slate-400">PDF, JPG, PNG supported</p>
        </div>
      )}
    </div>
  );
};

export default UploadDropzone;

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import JsBarcode from 'jsbarcode';

export default function App() {
  const [cedula, setCedula] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const barcodeRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (submitted && cedula.trim() && barcodeRef.current) {
      try {
        JsBarcode(barcodeRef.current, cedula.trim(), {
          format: 'CODE128',
          lineColor: '#000000',
          background: '#ffffff',
          width: 2,
          height: 100,
          displayValue: true,
          fontSize: 16,
          margin: 10
        });
      } catch (e) {
        console.error(e);
      }
    }
  }, [submitted, cedula]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cedula.trim()) return;
    setSubmitted(true);
  };

  const handleDownload = () => {
    if (!barcodeRef.current) return;
    const svgElement = barcodeRef.current;
    const svgString = new XMLSerializer().serializeToString(svgElement);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width || 300;
      canvas.height = img.height || 150;
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        const pngUrl = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = pngUrl;
        downloadLink.download = `cedula_${cedula.trim()}.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      }
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgString)));
  };

  const handleReset = () => {
    setCedula('');
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-emerald-600 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border-4 border-emerald-700">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center">
              <h1 className="text-xl font-bold text-emerald-800 uppercase tracking-wide">
                DIGITE SU NUMERO DE CEDULA
              </h1>
            </div>
            <div>
              <input
                type="text"
                value={cedula}
                onChange={(e) => setCedula(e.target.value)}
                placeholder="Número de cédula"
                required
                autoFocus
                className="w-full px-4 py-3 border-2 border-emerald-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 text-center text-lg font-semibold tracking-wider text-gray-800"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 uppercase tracking-wider shadow-md"
            >
              SIGUIENTE
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center space-y-6">
            <div className="text-center">
              <h2 className="text-lg font-bold text-emerald-800 uppercase tracking-wide mb-2">
                CÉDULA: {cedula}
              </h2>
            </div>
            <div className="p-4 bg-white border-2 border-gray-200 rounded-lg flex justify-center items-center shadow-inner">
              <svg ref={barcodeRef}></svg>
            </div>
            <div className="flex gap-4 w-full">
              <button
                onClick={handleDownload}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 uppercase tracking-wider shadow-md text-center"
              >
                DESCARGAR PNG
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-4 rounded-lg transition duration-200 uppercase tracking-wider"
              >
                VOLVER
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

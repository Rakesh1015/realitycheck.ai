import { useState } from 'react';
import { Upload, File, X } from 'lucide-react';
import { extractTextFromDocument } from '../../services/documentProcessor';

export default function FileUpload({ onFileProcessed, onFileError }) {
    const [file, setFile] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState(null);

    const handleFileChange = async (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        // Validate file type
        const allowedTypes = [
            'application/pdf',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'text/plain',
            'application/vnd.openxmlformats-officedocument.presentationml.presentation'
        ];

        if (!allowedTypes.includes(selectedFile.type)) {
            const msg = 'Please upload PDF, DOCX, TXT, or PPTX files only';
            setError(msg);
            if (onFileError) onFileError(msg);
            return;
        }

        // Validate file size (10MB max)
        if (selectedFile.size > 10 * 1024 * 1024) {
            const msg = 'File size must be less than 10MB';
            setError(msg);
            if (onFileError) onFileError(msg);
            return;
        }

        setFile(selectedFile);
        setError(null);
        await processDocument(selectedFile);
    };

    const processDocument = async (file) => {
        setProcessing(true);
        try {
            // Convert file to base64
            const base64 = await fileToBase64(file);

            // Send to Claude API for processing
            const extractedText = await extractTextFromDocument(base64, file.type);

            onFileProcessed(extractedText);
        } catch (err) {
            const msg = 'Failed to process document. Please try again.';
            setError(msg);
            if (onFileError) onFileError(msg);
        } finally {
            setProcessing(false);
        }
    };

    const fileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result.split(',')[1]);
            reader.onerror = error => reject(error);
        });
    };

    return (
        <div className="space-y-4 w-full">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#6366F1] transition-colors cursor-pointer relative bg-white/50 backdrop-blur-sm">
                <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.docx,.txt,.pptx"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    id="file-upload"
                    disabled={processing}
                />
                <div className="pointer-events-none">
                    <Upload className="mx-auto h-12 w-12 text-[#64748B] mb-4" />
                    <p className="text-sm text-[#1E293B] font-medium">
                        Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-[#64748B] mt-2">
                        PDF, DOCX, TXT, PPTX (Max 10MB)
                    </p>
                </div>
            </div>

            {file && (
                <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center space-x-4 overflow-hidden">
                        <div className="p-2 bg-indigo-50 rounded-lg shrink-0">
                            <File className="h-6 w-6 text-[#6366F1]" />
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-[#1E293B] truncate">{file.name}</p>
                            <p className="text-xs text-[#64748B]">
                                {(file.size / 1024).toFixed(2)} KB
                            </p>
                        </div>
                    </div>
                    {processing ? (
                        <div className="animate-spin h-5 w-5 border-2 border-[#6366F1] border-t-transparent rounded-full shrink-0 ml-4" />
                    ) : (
                        <button
                            onClick={() => { setFile(null); setError(null); }}
                            className="p-1 hover:bg-gray-100 rounded-md transition-colors shrink-0 ml-4"
                            type="button"
                        >
                            <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                        </button>
                    )}
                </div>
            )}

            {error && (
                <p className="text-sm text-red-600 animate-fade-in">{error}</p>
            )}
        </div>
    );
}

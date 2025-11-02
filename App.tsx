
import React, { useState, useCallback, useRef } from 'react';
import { CameraIcon, UploadIcon, WebcamIcon } from './components/icons';
import OptionGroup from './components/OptionGroup';
import CheckboxOption from './components/CheckboxOption';
import WebcamCapture from './components/WebcamCapture';
import { generateIdPhoto } from './services/geminiService';
import { 
    GENDERS, EXPRESSIONS, OUTFITS, BEAUTIFY_OPTIONS, 
    ACCESSORIES, HAIRSTYLES, BACKGROUNDS, PRINT_SIZES 
} from './constants';
import type { CustomizationState } from './types';

const App: React.FC = () => {
    const [image, setImage] = useState<{url: string, mimeType: string} | null>(null);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isWebcamOpen, setIsWebcamOpen] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const [customizations, setCustomizations] = useState<CustomizationState>({
        gender: 'female',
        expression: 'serious',
        keepFace: true,
        cropToStandard: true,
        outfit: 'original-outfit',
        beautify: {
            'remove-acne': false,
            'smoothen-skin': true,
            'brighten-skin': false,
            'remove-dark-circles': false,
        },
        accessories: 'original-accessories',
        hairstyle: 'neat',
        background: 'blue',
        printSize: '3x4',
    });

    const handleCustomizationChange = <K extends keyof CustomizationState>(key: K, value: CustomizationState[K]) => {
        setCustomizations(prev => {
            const newState = { ...prev, [key]: value };
            if (key === 'keepFace' && value === true) {
                newState.expression = 'original';
            }
            return newState;
        });
    };

    const handleBeautifyChange = (id: string, checked: boolean) => {
        setCustomizations(prev => ({
            ...prev,
            beautify: { ...prev.beautify, [id]: checked }
        }));
    };

    const handleFileChange = (file: File) => {
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage({url: reader.result as string, mimeType: file.type});
                setGeneratedImage(null);
                setError(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const onDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        if (event.dataTransfer.files && event.dataTransfer.files[0]) {
            handleFileChange(event.dataTransfer.files[0]);
        }
    }, []);

    const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
    };

    const onFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            handleFileChange(event.target.files[0]);
        }
    };
    
    const onWebcamCapture = (dataUrl: string) => {
        const mimeType = 'image/jpeg';
        setImage({url: dataUrl, mimeType});
        setGeneratedImage(null);
        setError(null);
        setIsWebcamOpen(false);
    };

    const handleGenerate = async () => {
        if (!image) {
            setError("Vui lòng tải lên hoặc chụp một bức ảnh trước.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);
        try {
            const base64Image = image.url.split(',')[1];
            const resultBase64 = await generateIdPhoto(base64Image, image.mimeType, customizations);
            setGeneratedImage(`data:image/png;base64,${resultBase64}`);
        } catch (e) {
            console.error(e);
            setError("Đã xảy ra lỗi khi tạo ảnh. Vui lòng thử lại.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 p-4 sm:p-8">
            <div className="max-w-6xl mx-auto">
                <header className="text-center mb-8">
                    <div className="flex items-center justify-center gap-4 mb-2">
                        <CameraIcon className="w-10 h-10 text-sky-400" />
                        <h1 className="text-3xl sm:text-4xl font-bold tracking-wider">TẠO ẢNH THẺ THẦY ĐẠT KA</h1>
                    </div>
                    <p className="text-slate-400">Tạo ảnh thẻ chuyên nghiệp từ bất kỳ bức ảnh nào.</p>
                </header>

                <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-6">
                        <h2 className="text-lg font-semibold">Tải ảnh của bạn</h2>
                        <div 
                            className="relative flex-grow bg-slate-800 border-2 border-dashed border-slate-600 rounded-xl p-4 flex flex-col items-center justify-center min-h-[300px] sm:min-h-[400px] transition-colors duration-200"
                            onDrop={onDrop}
                            onDragOver={onDragOver}
                        >
                            {isWebcamOpen && <WebcamCapture onCapture={onWebcamCapture} onClose={() => setIsWebcamOpen(false)} />}
                            {isLoading && (
                                <div className="absolute inset-0 bg-slate-800 bg-opacity-75 flex flex-col items-center justify-center z-10 rounded-xl">
                                    <svg className="animate-spin h-10 w-10 text-white mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <p className="text-lg">Đang xử lý, vui lòng chờ...</p>
                                </div>
                            )}
                            
                            {(image || generatedImage) ? (
                                <img src={generatedImage || image?.url} alt="Preview" className="max-h-full max-w-full object-contain rounded-lg"/>
                            ) : (
                                <div className="text-center text-slate-400">
                                    <UploadIcon className="w-16 h-16 mx-auto mb-4" />
                                    <p className="font-semibold text-lg">Thả ảnh vào đây</p>
                                    <p>hoặc <button onClick={() => fileInputRef.current?.click()} className="text-sky-400 hover:text-sky-300 font-semibold">nhấp để tải lên</button></p>
                                    <input type="file" accept="image/*" ref={fileInputRef} onChange={onFileInputChange} className="hidden" />
                                </div>
                            )}
                        </div>
                        <div className="relative flex items-center justify-center">
                          <span className="absolute inset-x-0 h-px bg-slate-700"></span>
                          <span className="relative bg-slate-900 px-4 text-sm text-slate-400">hoặc</span>
                        </div>
                        <button onClick={() => setIsWebcamOpen(true)} className="w-full bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200">
                            <WebcamIcon className="w-5 h-5" />
                            Sử dụng Webcam
                        </button>
                        {error && <p className="text-red-400 text-center">{error}</p>}
                    </div>

                    <div className="bg-slate-800 p-6 rounded-xl">
                        <h2 className="text-lg font-semibold mb-6">Tuỳ chỉnh ảnh thẻ của bạn</h2>
                        <OptionGroup title="Giới tính" options={GENDERS} selectedValue={customizations.gender} onSelect={(val) => handleCustomizationChange('gender', val)} />
                        <OptionGroup title="Biểu cảm" options={EXPRESSIONS} selectedValue={customizations.expression} onSelect={(val) => handleCustomizationChange('expression', val)} gridCols={3} disabled={customizations.keepFace} />
                        
                        <div className="mb-6 space-y-2">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-medium text-slate-300">Giữ nguyên khuôn mặt</h3>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" checked={customizations.keepFace} onChange={(e) => handleCustomizationChange('keepFace', e.target.checked)} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-slate-600 rounded-full peer peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-sky-500 peer-focus:ring-offset-2 peer-focus:ring-offset-slate-800 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-600"></div>
                                </label>
                            </div>
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-medium text-slate-300">Crop chuẩn hình thẻ</h3>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" checked={customizations.cropToStandard} onChange={(e) => handleCustomizationChange('cropToStandard', e.target.checked)} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-slate-600 rounded-full peer peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-sky-500 peer-focus:ring-offset-2 peer-focus:ring-offset-slate-800 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-600"></div>
                                </label>
                            </div>
                        </div>

                        <OptionGroup title="Trang phục" options={OUTFITS} selectedValue={customizations.outfit} onSelect={(val) => handleCustomizationChange('outfit', val)} />
                        
                        <div className="mb-6">
                            <h3 className="text-sm font-medium text-slate-300 mb-2">Làm đẹp</h3>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                                {BEAUTIFY_OPTIONS.map(opt => (
                                    <CheckboxOption key={opt.id} option={opt} isChecked={!!customizations.beautify[opt.id]} onChange={handleBeautifyChange} />
                                ))}
                            </div>
                        </div>

                        <OptionGroup title="Phụ kiện" options={ACCESSORIES} selectedValue={customizations.accessories} onSelect={(val) => handleCustomizationChange('accessories', val)} />
                        <OptionGroup title="Kiểu tóc" options={HAIRSTYLES} selectedValue={customizations.hairstyle} onSelect={(val) => handleCustomizationChange('hairstyle', val)} />
                        <OptionGroup title="Nền" options={BACKGROUNDS} selectedValue={customizations.background} onSelect={(val) => handleCustomizationChange('background', val)} gridCols={3} />
                        <OptionGroup title="Kích thước in (cm)" options={PRINT_SIZES} selectedValue={customizations.printSize} onSelect={(val) => handleCustomizationChange('printSize', val)} />
                        
                        <button 
                            onClick={handleGenerate} 
                            disabled={isLoading || !image}
                            className="w-full mt-4 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
                        >
                            {isLoading ? 'Đang tạo...' : 'Tạo ảnh'}
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
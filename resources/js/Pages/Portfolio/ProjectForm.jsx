import { Head, Link, useForm } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const MAX_CROP_WIDTH = 1280;

function ProjectImageCropper({ source, file, accent, onCancel, onApply }) {
    const stageRef = useRef(null);
    const imageRef = useRef(null);
    const dragRef = useRef(null);
    const initializedPositionRef = useRef(false);
    const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
    const [imageSize, setImageSize] = useState(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return undefined;

        const measure = () => setStageSize({ width: stage.clientWidth, height: stage.clientHeight });
        const observer = new ResizeObserver(measure);
        observer.observe(stage);
        measure();

        return () => observer.disconnect();
    }, []);

    const baseScale = imageSize && stageSize.width && stageSize.height
        ? Math.max(stageSize.width / imageSize.width, stageSize.height / imageSize.height)
        : 0;
    const imageWidth = imageSize ? imageSize.width * baseScale * zoom : 0;
    const imageHeight = imageSize ? imageSize.height * baseScale * zoom : 0;
    const maxOffsetX = Math.max(0, (imageWidth - stageSize.width) / 2);
    const maxOffsetY = Math.max(0, (imageHeight - stageSize.height) / 2);

    useEffect(() => {
        if (initializedPositionRef.current || !imageSize || !stageSize.width || !stageSize.height) return;

        initializedPositionRef.current = true;
        if (imageSize.width / imageSize.height < stageSize.width / stageSize.height) {
            setOffset({ x: 0, y: maxOffsetY * 0.55 });
        }
    }, [imageSize, maxOffsetY, stageSize.height, stageSize.width]);

    const handlePointerDown = (event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            startOffset: offset,
        };
    };

    const handlePointerMove = (event) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;

        setOffset({
            x: Math.max(-maxOffsetX, Math.min(maxOffsetX, drag.startOffset.x + event.clientX - drag.startX)),
            y: Math.max(-maxOffsetY, Math.min(maxOffsetY, drag.startOffset.y + event.clientY - drag.startY)),
        });
    };

    const handleZoomChange = (event) => {
        const nextZoom = Number(event.target.value);
        const nextWidth = imageSize ? imageSize.width * baseScale * nextZoom : 0;
        const nextHeight = imageSize ? imageSize.height * baseScale * nextZoom : 0;
        setZoom(nextZoom);
        setOffset((current) => ({
            x: Math.max(-(nextWidth - stageSize.width) / 2, Math.min((nextWidth - stageSize.width) / 2, current.x)),
            y: Math.max(-(nextHeight - stageSize.height) / 2, Math.min((nextHeight - stageSize.height) / 2, current.y)),
        }));
    };

    const setPosition = (axis, value) => {
        const limit = axis === 'x' ? maxOffsetX : maxOffsetY;
        setOffset((current) => ({ ...current, [axis]: (Number(value) / 100) * limit }));
    };

    const positionValue = (axis, limit) => limit > 0
        ? Math.round((offset[axis] / limit) * 100)
        : 0;

    const createCroppedFile = async () => {
        if (!imageSize || !stageSize.width || !stageSize.height || !baseScale) {
            throw new Error('The image is still loading. Please wait and try again.');
        }

        const scale = baseScale * zoom;
        const cropWidth = stageSize.width / scale;
        const cropHeight = stageSize.height / scale;
        const cropX = (imageSize.width - cropWidth) / 2 - offset.x / scale;
        const cropY = (imageSize.height - cropHeight) / 2 - offset.y / scale;
        let outputWidth = Math.max(1, Math.min(MAX_CROP_WIDTH, Math.floor(cropWidth)));
        let outputHeight = Math.max(1, Math.round(outputWidth * stageSize.height / stageSize.width));
        const outputType = ['image/png', 'image/webp'].includes(file.type) ? file.type : 'image/jpeg';
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        if (!context) throw new Error('Your browser could not prepare the cropped image.');

        let blob = null;

        for (let attempt = 0; attempt < 6; attempt += 1) {
            canvas.width = outputWidth;
            canvas.height = outputHeight;
            context.imageSmoothingQuality = 'high';
            context.clearRect(0, 0, outputWidth, outputHeight);
            context.drawImage(
                imageRef.current,
                cropX,
                cropY,
                cropWidth,
                cropHeight,
                0,
                0,
                outputWidth,
                outputHeight,
            );
            blob = await new Promise((resolve, reject) => {
                canvas.toBlob(
                    (result) => result ? resolve(result) : reject(new Error('Your browser could not crop this image.')),
                    outputType,
                    0.9,
                );
            });

            if (blob.size <= MAX_IMAGE_BYTES) break;
            outputWidth = Math.floor(outputWidth * 0.8);
            outputHeight = Math.max(1, Math.round(outputWidth * stageSize.height / stageSize.width));
        }

        if (!blob || blob.size > MAX_IMAGE_BYTES) {
            throw new Error('The cropped image is still larger than 2 MB. Try a tighter crop or a smaller image.');
        }

        const extension = outputType === 'image/png' ? 'png' : outputType === 'image/webp' ? 'webp' : 'jpg';
        const name = file.name.replace(/\.[^.]+$/, '') || 'project-image';
        return new File([blob], `${name}-cropped.${extension}`, { type: outputType, lastModified: Date.now() });
    };

    const applyCrop = async () => {
        setProcessing(true);
        setError(null);
        try {
            onApply(await createCroppedFile());
        } catch (cropError) {
            setError(cropError instanceof Error ? cropError.message : 'The image could not be cropped.');
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="project-image-cropper">
            <p className="project-editor-label">Adjust image crop</p>
            <div
                ref={stageRef}
                className="project-image-crop-stage"
                style={{ borderColor: accent }}
                role="group"
                aria-label="Image crop preview"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={() => { dragRef.current = null; }}
                onPointerCancel={() => { dragRef.current = null; }}
                onLostPointerCapture={() => { dragRef.current = null; }}
            >
                <img
                        ref={imageRef}
                    src={source}
                    alt=""
                    draggable="false"
                    onLoad={(event) => setImageSize({
                        width: event.currentTarget.naturalWidth,
                        height: event.currentTarget.naturalHeight,
                    })}
                    className="project-image-crop-source"
                    style={{
                        width: imageWidth,
                        height: imageHeight,
                        left: '50%',
                        top: '50%',
                        transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
                    }}
                />
            </div>
            <p className="project-editor-hint">Drag the image to frame it, or use the controls below.</p>
            <label className="project-image-crop-control">
                <span>Zoom</span>
                <input
                    type="range"
                    min="1"
                    max="3"
                    step="0.01"
                    value={zoom}
                    onChange={handleZoomChange}
                    style={{ accentColor: accent }}
                />
            </label>
            <label className="project-image-crop-control">
                <span>Horizontal position</span>
                <input
                    type="range"
                    min="-100"
                    max="100"
                    value={positionValue('x', maxOffsetX)}
                    onChange={(event) => setPosition('x', event.target.value)}
                    style={{ accentColor: accent }}
                />
            </label>
            <label className="project-image-crop-control">
                <span>Vertical position</span>
                <input
                    type="range"
                    min="-100"
                    max="100"
                    value={positionValue('y', maxOffsetY)}
                    onChange={(event) => setPosition('y', event.target.value)}
                    style={{ accentColor: accent }}
                />
            </label>
            {error && <p role="alert" className="project-editor-error">{error}</p>}
            <div className="project-image-crop-actions">
                <button
                    type="button"
                    onClick={() => { setZoom(1); setOffset({ x: 0, y: 0 }); }}
                    disabled={processing}
                    className="project-editor-cancel"
                >
                    Reset crop
                </button>
                <div className="flex gap-2">
                    <button type="button" onClick={onCancel} disabled={processing} className="project-editor-cancel">
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={applyCrop}
                        disabled={processing || !imageSize}
                        className="project-editor-submit"
                    >
                        {processing ? 'Preparing...' : 'Use cropped image'}
                    </button>
                </div>
            </div>
        </div>
    );
}

function Field({ id, label, error, required = false, hint, children }) {
    return (
        <div className="project-editor-field">
            <label htmlFor={id} className="project-editor-label">
                {label}{required && <span aria-hidden="true"> *</span>}
            </label>
            {children}
            {hint && !error && <p className="project-editor-hint">{hint}</p>}
            {error && <p id={`${id}-error`} role="alert" className="project-editor-error">{error}</p>}
        </div>
    );
}

export default function ProjectForm({ owner, ownerName, project }) {
    const form = useForm({
        title: project?.title ?? '',
        description: project?.description ?? '',
        tech_stack: project?.tech_stack ?? '',
        date_completed: project?.date_completed ?? '',
        project_url: project?.project_url ?? '',
        image: null,
    });
    const [imagePreview, setImagePreview] = useState(project?.image_url ?? null);
    const [cropSource, setCropSource] = useState(null);
    const [loadingCurrentImage, setLoadingCurrentImage] = useState(false);
    const imageInputRef = useRef(null);
    const isGundran = owner === 'gundran';

    useEffect(() => {
        if (!cropSource) return undefined;
        return () => URL.revokeObjectURL(cropSource.url);
    }, [cropSource]);

    useEffect(() => {
        if (!(form.data.image instanceof File)) {
            setImagePreview(project?.image_url ?? null);
            return undefined;
        }

        const previewUrl = URL.createObjectURL(form.data.image);
        setImagePreview(previewUrl);
        return () => URL.revokeObjectURL(previewUrl);
    }, [form.data.image, project?.image_url]);

    const selectImage = (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        form.clearErrors('image');
        setCropSource({ file, url: URL.createObjectURL(file) });
    };

    const cropCurrentImage = async () => {
        setLoadingCurrentImage(true);
        form.clearErrors('image');

        try {
            let file = form.data.image instanceof File ? form.data.image : null;

            if (!file) {
                const imageUrl = project?.image_url;
                if (!imageUrl) throw new Error('There is no current image to adjust.');

                const response = await fetch(imageUrl, { credentials: 'same-origin' });
                if (!response.ok) throw new Error('Could not load the current image. Choose a replacement image instead.');

                const blob = await response.blob();
                const extension = new URL(imageUrl, window.location.href).pathname.split('.').pop()?.toLowerCase();
                const typeByExtension = {
                    jpg: 'image/jpeg',
                    jpeg: 'image/jpeg',
                    png: 'image/png',
                    webp: 'image/webp',
                };
                const type = ['image/jpeg', 'image/png', 'image/webp'].includes(blob.type)
                    ? blob.type
                    : typeByExtension[extension];
                if (!['image/jpeg', 'image/png', 'image/webp'].includes(type)) {
                    throw new Error('The current image format cannot be adjusted here. Choose a JPG, PNG, or WEBP replacement.');
                }

                file = new File([blob], `project-image.${type === 'image/jpeg' ? 'jpg' : type.split('/')[1]}`, { type });
            }

            setCropSource({ file, url: URL.createObjectURL(file) });
        } catch (imageError) {
            form.setError('image', imageError instanceof Error ? imageError.message : 'Could not load this image for editing.');
        } finally {
            setLoadingCurrentImage(false);
        }
    };

    const cancelCrop = () => {
        setCropSource(null);
        if (imageInputRef.current) imageInputRef.current.value = '';
    };

    const bind = (name) => {
        const id = `project-${name}`;
        return {
            id,
            name,
            value: form.data[name] ?? '',
            onChange: (event) => form.setData(name, event.target.value),
            'aria-invalid': form.errors[name] ? 'true' : 'false',
            'aria-describedby': form.errors[name] ? `${id}-error` : undefined,
            className: 'project-editor-input',
        };
    };

    const submit = (event) => {
        event.preventDefault();
        if (cropSource) {
            form.setError('image', 'Finish cropping the selected image or cancel it before saving.');
            return;
        }
        if (!project && !form.data.image) {
            form.setError('image', 'Choose and crop an image for this project.');
            return;
        }

        if (project) {
            form.transform((data) => ({ ...data, _method: 'put' }));
            form.post(`/projects/${owner}/${project.id}`, { forceFormData: true });
            return;
        }

        form.post(`/projects/${owner}`, { forceFormData: true });
    };

    const deleteProject = () => {
        if (!project || !window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
        form.delete(`/projects/${owner}/${project.id}`);
    };

    return (
        <div className={`project-editor theme-${isGundran ? 'cg' : 'rg'}`}>
            <Head title={`${project ? 'Edit' : 'Add'} Project | ${ownerName}`} />
            <header className="project-editor-header">
                <Link href={`/${owner}#projects`} className="project-editor-back">
                    <span aria-hidden="true">←</span> Back to {ownerName} portfolio
                </Link>
            </header>

            <main className="project-editor-main">
                <div className="project-editor-heading">
                    <p className="project-editor-eyebrow">{ownerName} · Portfolio project</p>
                    <h1>{project ? 'Edit project' : 'Add a project'}</h1>
                    <p>Share the image, tools, and completion date for this project.</p>
                </div>

                <form onSubmit={submit} noValidate className="project-editor-card">
                    <Field
                        id="project-image"
                        label="Project image"
                        required={!project}
                        hint={form.data.image instanceof File
                            ? 'Cropped image ready. Save the project to use it.'
                            : project
                                ? 'Select a JPG, PNG, or WEBP to crop or adjust before replacing the current image.'
                                : 'Select a JPG, PNG, or WEBP, then crop or adjust it. The cropped image must be 2 MB or smaller.'}
                        error={form.errors.image}
                    >
                        <div className="project-editor-image">
                            {imagePreview && <img src={imagePreview} alt="Project image preview" />}
                            {imagePreview && !cropSource && (
                                <button
                                    type="button"
                                    onClick={cropCurrentImage}
                                    disabled={loadingCurrentImage}
                                    className="project-editor-cancel w-fit"
                                >
                                    {loadingCurrentImage ? 'Loading image...' : 'Crop / adjust current image'}
                                </button>
                            )}
                            <input
                                ref={imageInputRef}
                                id="project-image"
                                name="image"
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                required={!project}
                                aria-invalid={form.errors.image ? 'true' : 'false'}
                                aria-describedby={form.errors.image ? 'project-image-error' : undefined}
                                onChange={selectImage}
                                className="project-editor-input"
                            />
                            {cropSource && (
                                <ProjectImageCropper
                                    source={cropSource.url}
                                    file={cropSource.file}
                                    accent={isGundran ? 'var(--color-cg-primary)' : 'var(--color-rg-accent)'}
                                    onCancel={cancelCrop}
                                    onApply={(croppedFile) => {
                                        form.setData('image', croppedFile);
                                        form.clearErrors('image');
                                        setCropSource(null);
                                    }}
                                />
                            )}
                        </div>
                    </Field>

                    <Field id="project-title" label="Project name" required error={form.errors.title}>
                        <input type="text" maxLength={100} required {...bind('title')} />
                    </Field>

                    <Field
                        id="project-description"
                        label="Details"
                        required
                        hint="Briefly describe what the project is about."
                        error={form.errors.description}
                    >
                        <textarea
                            maxLength={2000}
                            rows={4}
                            required
                            placeholder="Describe your project..."
                            {...bind('description')}
                            className="project-editor-input min-h-28 resize-y"
                        />
                    </Field>

                    <Field id="project-tech_stack" label="Project tools used" required hint="Separate tools with commas." error={form.errors.tech_stack}>
                        <input type="text" maxLength={150} required placeholder="HTML, CSS, JavaScript" {...bind('tech_stack')} />
                    </Field>

                    <Field id="project-date_completed" label="Date completed" required error={form.errors.date_completed}>
                        <input type="date" required {...bind('date_completed')} />
                    </Field>

                    <Field id="project-project_url" label="Project link (optional)" error={form.errors.project_url}>
                        <input type="url" maxLength={255} placeholder="https://example.com" {...bind('project_url')} />
                    </Field>

                    <div className="project-editor-actions">
                        {project && (
                            <button
                                type="button"
                                onClick={deleteProject}
                                disabled={form.processing}
                                className="project-editor-delete mr-auto"
                            >
                                {form.processing ? 'Deleting...' : 'Delete project'}
                            </button>
                        )}
                        <Link href={`/${owner}#projects`} className="project-editor-cancel">Cancel</Link>
                        <button type="submit" disabled={form.processing} className="project-editor-submit">
                            {form.processing ? 'Saving...' : project ? 'Save changes' : 'Add project'}
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
}

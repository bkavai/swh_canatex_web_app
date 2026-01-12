'use client';
import React from 'react';
import { FileItem } from '@/types/file';
import { DocumentArrowDownIcon, TrashIcon } from '@heroicons/react/24/outline';
import { formatDateUS } from '@/utils/formatDateUS';
import { formatFileSize } from '@/utils/formatFileSize';

interface FileRowProps {
  file: FileItem;
  onDownload: (key: string) => void;
  onDelete: (key: string) => void;
}

const FileRow: React.FC<FileRowProps> = ({ file, onDownload, onDelete }) => (
  <li className="border-b border-gray-200 py-2 px-2 text-sm flex items-center justify-between">
    {/* File info */}
    <div className="file-name">
      {file.key}
    </div>

    <div className="file-size">
      {formatFileSize(file.size)}
    </div>

    <div className="file-date">
      {formatDateUS(file.lastModified)}
    </div>

    {/* Action buttons */}
    <div className="file-action">
      {/* Download button */}
      <button
        onClick={() => onDownload(file.key)}
        className="p-2 rounded hover:bg-gray-100 bg-transparent transition"
        title="Download"
      >
        <DocumentArrowDownIcon className="w-5 h-5 text-gray-600" />
      </button>

      {/* Delete button */}
      <button
        onClick={() => onDelete(file.key)}
        className="p-2 rounded hover:bg-red-100 bg-transparent transition"
        title="Delete"
      >
        <TrashIcon className="w-5 h-5 text-red-600" />
      </button>
    </div>
  </li>
);

export default FileRow;
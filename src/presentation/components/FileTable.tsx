'use client';
import React from 'react';
import { FileItem } from '@/types/file';
import FileRow from './FileRow';
import SortIcon from './SortIcon';

interface FileTableProps {
  files: FileItem[];
  sortBy: 'name' | 'date' | 'size';
  sortOrder: 'asc' | 'desc';
  toggleSort: (field: 'name' | 'date' | 'size') => void;
  downloadFile: (key: string) => void;
  deleteFile: (key: string) => void;
}

const FileTable: React.FC<FileTableProps> = ({ files, sortBy, sortOrder, toggleSort, downloadFile, deleteFile }) => {
  return (
    <div className="file-table-container">
      <div className="file-header">
        <div className="file-name clickable" onClick={() => toggleSort('name')}>
          File Name <SortIcon active={sortBy === 'name'} asc={sortOrder === 'asc'} />
        </div>
        <div className="file-size clickable" onClick={() => toggleSort('size')}>
          Size <SortIcon active={sortBy === 'size'} asc={sortOrder === 'asc'} />
        </div>
        <div className="file-date clickable" onClick={() => toggleSort('date')}>
          Modified Date <SortIcon active={sortBy === 'date'} asc={sortOrder === 'asc'} />
        </div>
        <div className="file-action">Actions</div>
      </div>

      <ul>
        {files.map(file => (
          <FileRow key={file.key} file={file} onDownload={downloadFile} onDelete={deleteFile} />
        ))}
      </ul>
    </div>
  );
};

export default FileTable;

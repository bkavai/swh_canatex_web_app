'use client';
import React, { useState } from 'react';
import { FileItem } from '@/types/file';
import { useFiles } from '@/application/hooks/useFiles';
import SearchBar from '../components/SearchBar';
import FileTable from '../components/FileTable';
import Pagination from '../components/Pagination';
import VersionFooter from '../components/VersionFooter';
import { API_ENDPOINTS } from '@/application/services/apiEndpoints';
import ConfirmModal from '../components/ConfirmModal';
import { deleteFileAPI } from '@/application/hooks/deleteFile';
import useDebounce from '@/application/hooks/useDebounce';

const FileList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'size'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [showConfirm, setShowConfirm] = useState(false);
  const [fileToDelete, setFileToDelete] = useState<string | null>(null);

  // const [debouncedSearch] = useDebounce(searchTerm, 300); // 300ms debounce
  const { files, totalCount, itemsPerPage, refetch } = useFiles(currentPage, sortBy, sortOrder, searchTerm);

  const toggleSort = (field: 'name' | 'date' | 'size') => {
    if (sortBy === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  // React.useEffect(() => {
  //   refetch();
  // }, [sortBy, sortOrder, currentPage]);

  // const filteredFiles = files.filter(file =>
  //   file.key.toLowerCase().includes(searchTerm.toLowerCase())
  // );

  // const sortedFiles: FileItem[] = [...filteredFiles].sort((a, b) => {
  //   let comparison = 0;

  //   if (sortBy === 'name') {
  //     comparison = a.key.toLowerCase().localeCompare(b.key.toLowerCase());
  //   } else if (sortBy === 'date') {
  //     comparison = new Date(a.lastModified).getTime() - new Date(b.lastModified).getTime();
  //   } else if (sortBy === 'size') {
  //     comparison = a.size - b.size;
  //   }

  //   return sortOrder === 'asc' ? comparison : -comparison;
  // });

  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const downloadFile = (fileKey: string) => {
    window.open(`${API_ENDPOINTS.DOWNLOAD_FILE}?key=${encodeURIComponent(fileKey)}`, '_blank');
  };

  const deleteFile = (fileKey: string) => {
    setFileToDelete(fileKey);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    if (!fileToDelete) return;

    // Call API to delete
    deleteFileAPI(fileToDelete);
    console.log("Deleting:", fileToDelete);

    setShowConfirm(false);
    setFileToDelete(null);

    setTimeout(() => {
      refetch(); // Fetch file list after 0.5–1 second
    }, 500);
  };

  return (
    <>
      <div className="file-list p-6 pb-10">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="m-0 text-xl font-semibold">Canatex Web Console</h1>
          <p className="mt-1 text-sm font-medium text-gray-500">Log Files</p>
        </div>

        {/* Search Bar */}
        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        {/* File Table */}
        <FileTable
          files={files}
          sortBy={sortBy}
          sortOrder={sortOrder}
          toggleSort={toggleSort}
          downloadFile={downloadFile}
          deleteFile={deleteFile}
        />

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />

        {/* Footer */}
        <VersionFooter />
      </div>

      <ConfirmModal
        isOpen={showConfirm}
        title="Delete File"
        message={`Are you sure you want to delete "${fileToDelete}"?`}
        onCancel={() => setShowConfirm(false)}
        onConfirm={confirmDelete}
      />
    </>
  );
};

export default FileList;

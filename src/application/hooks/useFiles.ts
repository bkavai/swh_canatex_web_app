import { useEffect, useState, useCallback } from 'react';
import { API_ENDPOINTS } from '@/application/services/apiEndpoints';
import { FileItem } from '@/types/file';

const ITEMS_PER_PAGE = 10;

export const useFiles = (
  currentPage: number,
  sortBy: 'name' | 'size' | 'date' = 'date',
  sortOrder: 'asc' | 'desc' = 'desc',
  searchTerm: string = ''
) => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);

  const fetchFiles = useCallback(() => {
    const sortParam = sortBy === 'date' ? 'lastModified' : sortBy;
    const searchParam = encodeURIComponent(searchTerm);

    fetch(`${API_ENDPOINTS.LIST_FILES}?page=${currentPage}&limit=${ITEMS_PER_PAGE}&sortBy=${sortParam}&sortOrder=${sortOrder}&search=${searchParam}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          const formattedFiles: FileItem[] = data.files.map((f: any) => ({
            ...f,
            lastModified: new Date(f.lastModified),
          }));
          setFiles(formattedFiles);
          setTotalCount(data.total);
        }
      })
      .catch(err => console.error('Error loading files:', err));
  }, [currentPage, sortBy, sortOrder, searchTerm]);

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  return { files, totalCount, itemsPerPage: ITEMS_PER_PAGE, refetch: fetchFiles };
};

import { useState, useMemo } from 'react';

interface UsePaginationProps {
  initialPage?: number;
  itemsPerPage: number;
}

export const usePagination = ({
  initialPage = 1,
  itemsPerPage,
}: UsePaginationProps) => {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [totalItems, setTotalItems] = useState(0);

  const totalPages = useMemo(
    () => Math.ceil(totalItems / itemsPerPage),
    [totalItems, itemsPerPage]
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const resetToFirstPage = () => {
    setCurrentPage(1);
  };

  return {
    currentPage,
    totalPages,
    totalItems,
    setTotalItems,
    handlePageChange,
    resetToFirstPage,
  };
};

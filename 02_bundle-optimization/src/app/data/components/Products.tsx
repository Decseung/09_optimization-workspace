"use client";

import { useState } from "react";
import orderBy from "lodash/orderBy";
import chunk from "lodash/chunk";
import { Product } from "../types";
import DataFilter from "./DataFilter";
import DataTable from "./DataTable";
import Pagination from "./Pagination";

export default function Products({
  products,
  categories,
  stats,
}: {
  products: Product[];
  categories: Record<string, Record<string, string[]>>;
  stats: {
    totalItems: number;
    totalValue: number;
    avgPrice: number;
    maxPrice: number | undefined;
    minPrice: number | undefined;
    categories: Record<string, number>;
  };
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("전자기기");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const filteredData = products.filter((item) => {
    const matchesCategory =
      selectedCategory === "전체" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedData = orderBy(filteredData, ["price"], ["desc"]);

  const paginatedData = chunk(sortedData, itemsPerPage); // Product[][] 이차원 배열

  const currentPageData = paginatedData[currentPage - 1] || [];

  return (
    <>
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        {/* 필터 영역 */}
        <DataFilter
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          categories={categories}
        />
        <div className="mt-4 flex gap-2 flex-wrap">
          {Object.entries(stats.categories).map(([cat, count]) => (
            <span
              key={cat}
              className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
            >
              {cat}: {count}개
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          상품 목록 ({filteredData.length}개)
        </h2>

        {/* 상품 목록 테이블 */}
        <DataTable currentPageData={currentPageData} />

        {/* 페이지네이션 */}
        <Pagination
          totalPageCount={paginatedData.length}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </>
  );
}

"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const LineChart = dynamic(() => import("./LineChart"), {
  loading: () => <ChartLoadingUI />,
  ssr: false,
});

const PieChart = dynamic(() => import("./PieChart"), {
  loading: () => <ChartLoadingUI />,
  ssr: false,
});

const BarChart = dynamic(() => import("./BarChart"), {
  loading: () => <ChartLoadingUI />,
  ssr: false,
});

// ❌ 문제점 1: lodash 전체를 import (트리쉐이킹 X)

// ❌ 문제점 2: 무거운 moment 라이브러리 사용

// ❌ 문제점 3: Chart.js와 react-chartjs-2(Chart.js 래핑 라이브러리)를 직접 import (코드 스플리팅 X)
// Chart.js는 약 150KB의 무거운 시각화 라이브러리입니다.
// 직접 import시 해당 페이지를 방문하지 않아도 전체 번들에 포함되어 초기 로딩 속도가 저하될 수 있습니다.

// Chart.js가 그려지기 위해 필요한 컴포넌트들을 등록

function ChartLoadingUI() {
  return (
    <div className="flex items-center justify-center h-96 bg-gray-100 rounded">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-600">로딩중...</p>
      </div>
    </div>
  );
}
export default function Charts({
  salesData,
}: {
  salesData: {
    month: string;
    sales: number;
    profit: number;
    expenses: number;
  }[];
}) {
  const [selectedChart, setSelectedChart] = useState<"line" | "bar" | "pie">(
    "line"
  );

  return (
    <>
      <div className="mb-6 flex gap-4">
        <button
          onClick={() => setSelectedChart("line")}
          className={`px-4 py-2 rounded ${
            selectedChart === "line"
              ? "bg-blue-500 text-white"
              : "bg-white text-gray-700 border"
          }`}
        >
          라인 차트
        </button>
        <button
          onClick={() => setSelectedChart("bar")}
          className={`px-4 py-2 rounded ${
            selectedChart === "bar"
              ? "bg-blue-500 text-white"
              : "bg-white text-gray-700 border"
          }`}
        >
          바 차트
        </button>
        <button
          onClick={() => setSelectedChart("pie")}
          className={`px-4 py-2 rounded ${
            selectedChart === "pie"
              ? "bg-blue-500 text-white"
              : "bg-white text-gray-700 border"
          }`}
        >
          파이 차트
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="h-96">
          {selectedChart === "line" && <LineChart salesData={salesData} />}
          {selectedChart === "bar" && <BarChart salesData={salesData} />}
          {selectedChart === "pie" && <PieChart salesData={salesData} />}
        </div>
      </div>
    </>
  );
}

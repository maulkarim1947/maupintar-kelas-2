import React from 'react';
import type { QuestionTable } from '../types.ts';

interface QuestionVisualsProps {
  prompt: string;
  table?: QuestionTable;
  compact?: boolean;
}

function renderCellContent(cell: string) {
  if (cell.includes('???')) {
    return (
      <span className="inline-block bg-[#FEF3C7] border border-[#D97706] text-[#92400E] px-1.5 py-0.5 font-extrabold">
        {cell}
      </span>
    );
  }
  return cell;
}

export const QuestionVisuals: React.FC<QuestionVisualsProps> = ({
  prompt,
  table,
  compact = false,
}) => {
  if (table && table.headers.length > 0 && table.rows.length > 0) {
    return (
      <div
        className={`${
          compact ? 'my-2.5 p-2.5 border-2' : 'my-4 p-3.5 border-3'
        } overflow-x-auto border-[#2D332B] bg-[#FAF7F0] shadow-sm`}
      >
        <div className="flex items-center gap-2 mb-2 pb-1.5 border-b-2 border-[#D6D2C8]">
          <span className="w-3 h-3 bg-[#1F9D55] inline-block border border-[#14532D] shrink-0" />
          <p className="font-pixel text-xs text-[#14532D] uppercase tracking-wider">
            {table.title}
          </p>
        </div>
        <table
          className={`w-full text-left border-collapse ${
            compact ? 'text-xs' : 'text-xs sm:text-sm'
          }`}
        >
          <thead>
            <tr className="bg-[#3B4239] text-white">
              {table.headers.map((header, idx) => (
                <th key={idx} className="p-2 border border-[#2D332B] font-extrabold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DEC9]">
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#FAF7F0]'}>
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`p-2 border border-[#D6D2C8] ${
                      cIdx === 0 ? 'font-bold text-[#1E241E]' : 'text-[#2D332B]'
                    }`}
                  >
                    {renderCellContent(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  const lower = prompt.toLowerCase();
  if (lower.includes('grafik batang')) {
    const items = [
      { label: 'Jeruk', count: 12, color: 'bg-[#F59E0B] border-[#B45309]' },
      { label: 'Apel', count: 8, color: 'bg-[#EF4444] border-[#991B1B]' },
      { label: 'Pisang', count: 5, color: 'bg-[#EAB308] border-[#854D0E]' },
    ];
    return (
      <div
        className={`${
          compact ? 'my-2.5 p-2.5 border-2' : 'my-4 p-3.5 border-3'
        } border-[#2D332B] bg-[#FAF7F0] shadow-sm`}
      >
        <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-[#D6D2C8]">
          <span className="w-3 h-3 bg-[#0284C7] inline-block border border-[#074366]" />
          <p className="font-pixel text-xs text-[#074366] uppercase tracking-wider">
            Ilustrasi Grafik Batang Tegak: Buah Kesukaan Siswa
          </p>
        </div>
        <div className="bg-white border-2 border-[#D6D2C8] p-4">
          <div className="flex items-end justify-around gap-4 h-36 border-b-2 border-l-2 border-[#2D332B] px-4 pt-3 pb-0">
            {items.map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-1 h-full justify-end w-20">
                <span className="text-xs font-mono-num font-extrabold text-[#1E241E]">{item.count}</span>
                <div
                  className={`w-10 sm:w-12 border-2 ${item.color}`}
                  style={{ height: `${Math.round((item.count / 14) * 100)}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-around gap-4 px-4 pt-2">
            {items.map((item) => (
              <span key={item.label} className="w-20 text-center text-xs font-bold text-[#1E241E]">
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (lower.includes('daftar belanjaan')) {
    return (
      <div
        className={`${
          compact ? 'my-2.5 p-2.5 border-2' : 'my-4 p-3 border-3'
        } border-[#2D332B] bg-[#FAF7F0] shadow-sm`}
      >
        <div className="flex items-center gap-2 mb-2 pb-2 border-b-2 border-[#D6D2C8]">
          <span className="w-3 h-3 bg-[#0284C7] inline-block border border-[#074366]" />
          <p className="font-pixel text-xs text-[#074366] uppercase tracking-wider">
            Catatan Daftar Belanjaan Ibu
          </p>
        </div>
        <div className="bg-white border-2 border-[#D6D2C8] p-3 text-xs sm:text-sm text-[#1E241E] font-semibold">
          1. Gula pasir &nbsp;&nbsp; 2. Tepung terigu &nbsp;&nbsp; 3. Minyak goreng
        </div>
      </div>
    );
  }

  return null;
};

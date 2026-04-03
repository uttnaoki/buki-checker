import { ReactNode } from 'react';

interface HeaderProps {
  checkedCount: number;
  totalCount: number;
  children?: ReactNode;
}

export const Header = ({ checkedCount, totalCount, children }: HeaderProps) => {
  const progressPercentage =
    totalCount > 0 ? (checkedCount / totalCount) * 100 : 0;

  return (
    <header className="sticky top-0 z-10 bg-white shadow-sm">
      <div className="max-w-md mx-auto p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-wide">
              サーモンラン
            </h1>
            <p className="text-xs text-gray-600 tracking-wider">
              ブキチェッカー
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-green-600">
              {checkedCount}/{totalCount}
            </div>
            <div className="text-xs text-gray-500">支給済み</div>
          </div>
        </div>

        {/* プログレスバー */}
        <div className={children ? 'mb-4' : ''}>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-green-600 h-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="text-xs text-gray-500 text-right mt-1">
            {progressPercentage.toFixed(1)}% COMPLETED
          </div>
        </div>

        {children}
      </div>
    </header>
  );
};

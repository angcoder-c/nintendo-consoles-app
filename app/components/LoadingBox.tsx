export default function LoadingBox() {
  return (
    <div className="w-full h-64 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-lg flex items-center justify-center">
      <div className="animate-pulse">
        <div className="w-20 h-24 bg-gray-400 dark:bg-gray-600 rounded-md mx-auto"></div>
        <div className="mt-2 w-24 h-2 bg-gray-400 dark:bg-gray-600 rounded-md mx-auto"></div>
      </div>
    </div>
  );
}

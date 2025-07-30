import React from 'react';
import { Loader } from 'lucide-react';

export const LoadingState: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-16 text-gray-500">
    <div className="animate-spin mb-4">
      <Loader className="w-8 h-8 text-blue-600" />
    </div>
    <p className="text-lg font-medium">Loading users...</p>
    <p className="text-sm">Please wait while we fetch the data</p>
  </div>
);

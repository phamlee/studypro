import React from "react";
import { AlertCircle } from "lucide-react";

interface CancelQuizModalProps {
  setShowCancelModal: (show: boolean) => void;
  confirmCancelTest: () => void;
}
export default function CancelQuizModal({ setShowCancelModal, confirmCancelTest }: CancelQuizModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Cancel Practice Test?</h3>
          <p className="text-gray-600">Are you sure you want to cancel this practice test? Your progress will be lost.</p>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={() => setShowCancelModal(false)}
            className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            Continue Test
          </button>
          <button
            onClick={confirmCancelTest}
            className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Yes, Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

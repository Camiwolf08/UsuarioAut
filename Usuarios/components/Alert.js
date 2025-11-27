function Alert({ type, message, onClose }) {
  try {
    const bgColor = type === 'success' ? 'bg-green-50' : 'bg-red-50';
    const textColor = type === 'success' ? 'text-green-800' : 'text-red-800';
    const borderColor = type === 'success' ? 'border-green-200' : 'border-red-200';
    const icon = type === 'success' ? 'check-circle' : 'alert-circle';

    return (
      <div 
        className={`fixed top-4 right-4 ${bgColor} ${textColor} border ${borderColor} rounded-lg p-4 shadow-lg z-50 max-w-md`}
        data-name="alert" 
        data-file="components/Alert.js"
      >
        <div className="flex items-center gap-3">
          <div className={`icon-${icon} text-xl`}></div>
          <p className="flex-1 font-medium">{message}</p>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <div className="icon-x text-lg"></div>
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Alert component error:', error);
    return null;
  }
}
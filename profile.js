import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const [profileImage, setProfileImage] = useState(localStorage.getItem("profileImage") || "");
  const [user, setUser] = useState(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [stream, setStream] = useState(null);
  const [loginHistory, setLoginHistory] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("all");
  const videoRef = useRef(null);
  const navigate = useNavigate();

  // ✅ Load user data + histories
  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      navigate("/login");
      return;
    }
    setUser(loggedInUser);

    const storedLogin = JSON.parse(localStorage.getItem("loginHistory")) || [];
    const storedTxn = JSON.parse(
      localStorage.getItem(`tnxHistory_${loggedInUser.username}`)
    ) || [];

    setLoginHistory(storedLogin);
    setTransactions(storedTxn);
  }, [navigate]);

  // ✅ Camera logic
  const openCamera = async () => {
    try {
      const userStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(userStream);
      if (videoRef.current) videoRef.current.srcObject = userStream;
      setCameraOpen(true);
    } catch {
      alert("Camera access denied or unavailable.");
    }
  };

  const captureImage = () => {
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const img = canvas.toDataURL("image/png");
    setProfileImage(img);
    localStorage.setItem("profileImage", img);
    stream.getTracks().forEach((track) => track.stop());
    setCameraOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  // ✅ Transaction filter
  const filteredTxns =
    filter === "all"
      ? transactions
      : transactions.filter((t) => t.status === filter);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-6">Profile Page</h1>

      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-3xl">
        {/* Profile */}
        <div className="text-center">
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="w-32 h-32 rounded-full mx-auto object-cover mb-4"
            />
          ) : (
            <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center text-gray-600">
              No Photo
            </div>
          )}

          {cameraOpen ? (
            <div className="flex flex-col items-center">
              <video ref={videoRef} autoPlay className="w-64 h-48 border rounded-lg mb-2"></video>
              <button
                onClick={captureImage}
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
              >
                Capture
              </button>
            </div>
          ) : (
            <button
              onClick={openCamera}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              Open Camera
            </button>
          )}

          {user && (
            <div className="mt-6 text-left inline-block">
              <p><strong>Name:</strong> {user.firstname} {user.lastname}</p>
              <p><strong>Email:</strong> {user.email}</p>
            </div>
          )}
        </div>

        {/* ✅ Filter + Table Section */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">Transaction History</h2>

          <div className="flex gap-4 mb-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={filter === "all"}
                onChange={() => setFilter("all")}
              />
              All
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={filter === "success"}
                onChange={() => setFilter("success")}
              />
              Success
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={filter === "failed"}
                onChange={() => setFilter("failed")}
              />
              Failed
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border text-sm text-left">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-2 border">Date</th>
                  <th className="p-2 border">Amount</th>
                  <th className="p-2 border">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTxns.length > 0 ? (
                  filteredTxns.map((txn, i) => (
                    <tr key={i}>
                      <td className="p-2 border">{txn.date}</td>
                      <td className="p-2 border">Rs. {txn.amount}</td>
                      <td
                        className={`p-2 border ${
                          txn.status === "success" ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {txn.status}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center p-3 text-gray-500">
                      No transactions found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ✅ Login History Table */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">Login History</h2>
          <div className="overflow-x-auto">
            <table className="w-full border text-sm text-left">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-2 border">Time</th>
                  <th className="p-2 border">Browser</th>
                  <th className="p-2 border">Device</th>
                </tr>
              </thead>
              <tbody>
                {loginHistory.length > 0 ? (
                  loginHistory.map((entry, i) => (
                    <tr key={i}>
                      <td className="p-2 border">{entry.time}</td>
                      <td className="p-2 border">{entry.browser}</td>
                      <td className="p-2 border">{entry.device}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center p-3 text-gray-500">
                      No login history available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 justify-center mt-10">
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
          <button
            onClick={() => navigate("/transaction")}
            className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600"
          >
            Go to Transaction
          </button>
        </div>
      </div>
    </div>
  );
}




export default ProfilePage;
 
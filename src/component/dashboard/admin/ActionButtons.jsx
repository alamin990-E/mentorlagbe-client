"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";


const ActionButtons = ({ id, status }) => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleAction = async (action) => {
        try {
            setLoading(true);

            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/admin/tuitions/${id}/${action}`,
                {
                    method: "PATCH",
                }
            );

            if (!res.ok) {
                throw new Error("Action failed");
            }

            if (action === "approve") {
                toast.success("Tuition approved successfully!");
            } else {
                toast.success("Tuition rejected successfully!");
            }

            router.refresh();
        } catch (error) {
            toast.error("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    if (status !== "pending") {
        return null;
    }

    return (
        <div className="flex  items-center gap-2">
            {/* Approve Butotn  */}
            <button
                onClick={() => handleAction("approve")}
                disabled={loading}
                className="custom-btn btn-original  px-5 py-3"
            >
                Approve
            </button>
            
            {/* Reject Button */}
            <button
                onClick={() => handleAction("reject")}
                disabled={loading}
                className="custom-btn rounded-[7px] bg-red-600 text-white hover:bg-red-700  px-5 py-3"
            >
                Reject
            </button>
        </div>
    );
};

export default ActionButtons;
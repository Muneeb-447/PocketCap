// 1. Make sure to import useEffect and useRef!
import React, { useState, useEffect, useRef } from 'react';
import { MoreHorizontal , Pencil , Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { EditIncomeModal } from './UpdateIncomeModal';

// ... your other imports ...

// --- OUR CUSTOM, BULLETPROOF DROPDOWN ---
 const RowActions = ({ source, handleDelete }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const menuRef = useRef(null);

    // This magically closes the menu if you click anywhere outside of it
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleEdit = () => {
        setIsMenuOpen(false); // Close the dropdown menu
        setIsEditOpen(true);  // Open the modal
    };

    const triggerDelete = () => {
        setIsMenuOpen(false); // Close the dropdown menu
        handleDelete(source._id); // Fire the delete function
    };

    return (
        <div className="relative inline-block text-right" ref={menuRef}>
            {/* The 3-Dots Trigger Button */}
            <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="h-8 w-8 text-zinc-400 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
            >
                <MoreHorizontal className="w-4 h-4" />
            </Button>

            {/* The Custom Floating Menu */}
            {isMenuOpen && (
                <div className="absolute right-0 top-10 z-50 w-40 rounded-xl bg-white shadow-lg border border-zinc-200 overflow-hidden text-left animate-in fade-in zoom-in-95 duration-100">
                    
                    <div className="px-3 py-2 text-xs font-normal text-zinc-500 border-b border-zinc-100">
                        Actions
                    </div>
                    
                    <div className="p-1">
                        <button 
                            onClick={handleEdit}
                            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-100 transition-colors"
                        >
                            <Pencil className="w-4 h-4" />
                            <span>Edit Source</span>
                        </button>
                        
                        <button 
                            onClick={triggerDelete}
                            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                            <Trash2 className="w-4 h-4" />
                            <span>Delete</span>
                        </button>
                    </div>
                </div>
            )}

            {/* The Edit Modal Wrapper */}
            {isEditOpen && (
                <EditIncomeModal source={source} onClose={() => setIsEditOpen(false)} />
            )}
        </div>
    );
};
// ----------------------------------------
export default  RowActions
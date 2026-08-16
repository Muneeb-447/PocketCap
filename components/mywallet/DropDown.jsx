import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom'; // <-- NEW: React's Teleporter!
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { EditIncomeModal } from './UpdateIncomeModal';

const RowActions = ({ source, handleDelete }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [menuStyle, setMenuStyle] = useState({});
    
    // We need two refs now: one for the button, one for the teleported menu
    const buttonRef = useRef(null);
    const menuRef = useRef(null);

    // 1. Close on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            // Check if they clicked outside BOTH the button and the menu
            if (
                buttonRef.current && !buttonRef.current.contains(event.target) &&
                menuRef.current && !menuRef.current.contains(event.target)
            ) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // 2. Close if the user scrolls so the menu doesn't float away
    useEffect(() => {
        const handleScroll = () => setIsMenuOpen(false);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => {
        if (!isMenuOpen && buttonRef.current) {
            // Calculate exact coordinates of the button
            const rect = buttonRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - rect.bottom;
            
            if (spaceBelow < 190) {
                // Open UPWARDS
                setMenuStyle({
                    position: 'fixed',
                    bottom: window.innerHeight - rect.top -4  ,
                    right: window.innerWidth - rect.right -12,
                });
            } else {
                // Open DOWNWARDS
                setMenuStyle({
                    position: 'fixed',
                    top: rect.bottom -4 ,
                    right: window.innerWidth - rect.right -12,
                });
            }
        }
        setIsMenuOpen(!isMenuOpen);
    };

    const handleEdit = () => {
        setIsMenuOpen(false); 
        setIsEditOpen(true);  
    };

    const triggerDelete = () => {
        setIsMenuOpen(false); 
        handleDelete(source._id); 
    };

    return (
        <> 
            {/* The 3-Dots Trigger Button */}
            <Button 
                ref={buttonRef} // <-- Attached the ref here
                variant="ghost" 
                size="icon" 
                onClick={toggleMenu} 
                className="h-8 w-8 text-zinc-400 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
            >
                <MoreHorizontal className="w-4 h-4" />
            </Button>

            {/* THE PORTAL: Teleports the menu to the end of the document body! */}
            {isMenuOpen && typeof document !== 'undefined' && createPortal(
                <div 
                    ref={menuRef} // <-- Attached the second ref here
                    style={menuStyle} 
                    className="z-50 w-40 rounded-xl bg-white shadow-lg border border-zinc-200 overflow-hidden text-left animate-in fade-in zoom-in-95 duration-100"
                >
   
                    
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
                </div>,
                document.body // <-- This tells React EXACTLY where to teleport it
            )}

            {/* The Edit Modal Wrapper */}
            {isEditOpen && (
                <EditIncomeModal source={source} onClose={() => setIsEditOpen(false)} />
            )}
        </>
    );
};

export default RowActions;
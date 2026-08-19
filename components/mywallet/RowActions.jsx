import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Button } from '../ui/button'; 
import { EditIncomeModal } from './EditIncomeModal'; // Make sure this matches your actual file name!

const RowActions = ({ item, onDelete, editLabel = "Edit" , UpdateComponent}) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    // 1. Brought this state back!
    const [isEditOpen, setIsEditOpen] = useState(false); 
    const [menuStyle, setMenuStyle] = useState({});
    
    const buttonRef = useRef(null);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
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

    useEffect(() => {
        const handleScroll = () => setIsMenuOpen(false);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => {
        if (!isMenuOpen && buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - rect.bottom;
            
            if (spaceBelow < 190) {
                setMenuStyle({
                    position: 'fixed',
                    bottom: window.innerHeight - rect.top - 4,
                    right: window.innerWidth - rect.right - 12,
                });
            } else {
                setMenuStyle({
                    position: 'fixed',
                    top: rect.bottom - 4,
                    right: window.innerWidth - rect.right - 12,
                });
            }
        }
        setIsMenuOpen(!isMenuOpen);
    };

    // 2. Updated this to trigger the local modal state
    const handleEditClick = () => {
        setIsMenuOpen(false); 
        setIsEditOpen(true); 
    };

    const handleDeleteClick = () => {
        setIsMenuOpen(false); 
        onDelete(item._id); 
    };

    return (
        <> 
            <Button 
                ref={buttonRef} 
                variant="ghost" 
                size="icon" 
                onClick={toggleMenu} 
                className="h-8 w-8 text-zinc-400 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
            >
                <MoreHorizontal className="w-4 h-4" />
            </Button>

            {isMenuOpen && typeof document !== 'undefined' && createPortal(
                <div 
                    ref={menuRef} 
                    style={menuStyle} 
                    className="z-50 w-40 rounded-xl bg-white shadow-lg border border-zinc-200 overflow-hidden text-left animate-in fade-in zoom-in-95 duration-100"
                >
                    <div className="p-1">
                        
                        {/* 3. Restored the actual clickable button */}
                        <button 
                            onClick={handleEditClick}
                            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-100 transition-colors"
                        >
                            <Pencil className="w-4 h-4" />
                            <span>{editLabel}</span>
                        </button>
                        
                        <button 
                            onClick={handleDeleteClick}
                            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                            <Trash2 className="w-4 h-4" />
                            <span>Delete</span>
                        </button>
                    </div>
                </div>,
                document.body
            )}

            {/* 4. Placed the modal wrapper here, passing the 'item' as the source */}
            {isEditOpen && (
                <UpdateComponent source={item} onClose={() => setIsEditOpen(false)} />
            )}
        </>
    );
};

export default RowActions;
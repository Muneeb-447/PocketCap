
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, CalendarClock } from "lucide-react";

export default function AddingMonthlyExpenses() {
    return (


        <Dialog>
            <DialogTrigger >
                <Button size="sm" className="bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl h-8 px-3 flex items-center gap-1 shadow-sm">
                    <Plus className="w-4 h-4" />
                    <span className="text-xs font-medium">New</span>
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-106.25 rounded-2xl border-zinc-200 shadow-xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold flex items-center gap-2">
                        <CalendarClock className="w-5 h-5 text-blue-500" />
                        Add Subscription / Bill
                    </DialogTitle>
                </DialogHeader>

                <div className="grid gap-5 py-4">
                    <div className="grid gap-2">
                        <Label className="text-zinc-700 font-medium">Bill Name</Label>
                        <Input placeholder="e.g., Spotify, Electricity" className="py-5 border-zinc-200 rounded-xl" />
                    </div>

                    <div className="grid gap-2">
                        <Label className="text-zinc-700 font-medium">Amount</Label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">$</span>
                            <Input type="number" placeholder="0.00" className="pl-8 py-5 border-zinc-200 rounded-xl" />
                        </div>
                    </div>

                    {/* The Subscription Engine: Recurrence */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label className="text-zinc-700 font-medium">Repeats</Label>
                            <Select defaultValue="monthly">
                                <SelectTrigger className="w-full py-5 rounded-xl border-zinc-200">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl shadow-md">
                                    <SelectItem value="weekly">Weekly</SelectItem>
                                    <SelectItem value="monthly">Monthly</SelectItem>
                                    <SelectItem value="yearly">Yearly</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label className="text-zinc-700 font-medium">Next Due Date</Label>
                            {/* Using standard HTML date picker for simplicity */}
                            <Input type="date" className="py-5 border-zinc-200 rounded-xl text-zinc-600 block w-full" />
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-6 text-base font-medium">
                        Save Bill
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
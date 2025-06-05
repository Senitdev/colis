
import { List } from "lucide-react";
import SideNav from "./sideNav";
import ShipmentTableToday from "@/component/shipment/ShipmentTableToday";

export default function DashboardLayout(){
    return<div>
        <div className="text-2xl font-bold mb-4 flex items-center">List des colis du jour</div>
        <ShipmentTableToday />
        </div>
}
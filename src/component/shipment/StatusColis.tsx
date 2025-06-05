interface StatusColisProps {
       shipmentId: string;
       status: string;
       customerName: string;
       adresse: string;
       email: string;
       mobile: string;
       createdAt: string;
}
interface StatusColisProps {
    tabColis: StatusColisProps[];
}
export function StatusColis({tabColis}: StatusColisProps){
    return(<div>
        <table className="table w-full">
            <thead>
                <tr>
                    <th>Shipment ID</th>
                    <th>Status</th>
                    <th>Customer Name</th>
                    <th>Adresse</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Created At</th>
                </tr>
            </thead>
            <tbody>
                {tabColis.map((colis) => (
                    <tr key={colis.shipmentId}>
                        <td>{colis.shipmentId}</td>
                        <td>{colis.status}</td>
                        <td>{colis.customerName}</td>
                        <td>{colis.adresse}</td>
                        <td>{colis.email}</td>
                        <td>{colis.mobile}</td>
                        <td>{new Date(colis.createdAt).toLocaleDateString()}</td>
                    </tr>
                ))}

            </tbody>
        </table>
    </div>)
}

const API_URL = "http://localhost:5000";

export async function getOrderById(orderId, token){

    const response = await fetch(
        `${API_URL}/api/orders/${orderId}`,
        {
            header: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    if(!response.ok){
        throw new Error(data.message || "Unable to fetch order");
    }

    return data.order;
}
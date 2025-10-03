import { ENDPOINTS } from "@/utils/api";
import axios from "axios";

export const useGetTasks = () => {
    return useQuery({
        queryKey: ["todos"],
        queryFn: async () => {
            const response = await axios.get(ENDPOINTS.todos.all);
            return response.data.data;
        },
    });
};

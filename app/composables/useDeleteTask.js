import { ENDPOINTS } from "@/utils/api";
import axios from "axios";

export const useDeleteTask = () => {
    return useMutation({
        mutationFn: async (id) => {
            await axios.delete(ENDPOINTS.todos.delete(id));
            return id;
        },
    });
};
import { ENDPOINTS } from "@/utils/api";
import axios from "axios";
import { useMutation } from "@tanstack/vue-query";

export const useDeleteAll = () => {
    return useMutation({
        mutationFn: async () => {
            const response = await axios.delete(ENDPOINTS.todos.deleteAll);
            return response.data;
        },
    });
};

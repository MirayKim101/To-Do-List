import { ENDPOINTS } from "@/utils/api";
import axios from "axios";
import { useMutation } from "@tanstack/vue-query";

export const useAddTask = () => {
    return useMutation({
        mutationFn: async ({ title, description }) => {
            const response = await axios.post(ENDPOINTS.todos.create, {
                title,
                description,
            });
            return response.data;
        },
    });
};
import { useQuery, QueryFunctionContext } from "react-query";
import CategoryService from "@/services/api/quizCategory";
import { QUERY_KEY } from "@/common/query-key";
import { ApiResponse } from "@/constant";
import { Category } from "@/components/group/category.group";
import { HookConfig } from "./config";

export interface CategoryQuery {
  search?: string;
  subjectId?: string;
}

const getAllBySubject = async ({ queryKey }: QueryFunctionContext<[string, string]>) => {
  const [, subject] = queryKey;
  const res: ApiResponse<Array<Category>> = await CategoryService.getAllBySubject(subject);
  return res?.data;
};

const useCategory = (subject: string) => {
  const config = { ...HookConfig, enabled: !!subject };
  const { data, isLoading, refetch } = useQuery([QUERY_KEY.categories, subject], getAllBySubject, config);

  return {
    isLoading,
    data: data || [],
    refetch,
  };
};

export default useCategory;

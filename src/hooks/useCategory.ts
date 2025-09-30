import { useQuery, QueryFunctionContext } from "react-query";
import CategoryService from "@/services/api/quizCategory";
import { QUERY_KEY } from "@/common/query-key";
import { ApiResponse } from "@/constant";
import { Category } from "@/components/group/category.group";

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
  const { data, isLoading, refetch } = useQuery([QUERY_KEY.categories, subject], getAllBySubject, {
    enabled: !!subject, // chỉ gọi khi có subject
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 1000 * 60, // luôn stale → subject mới thì gọi API
    cacheTime: 1000 * 60 * 5, // giữ cache 5 phút (tuỳ chỉnh)
  });

  return {
    isLoading,
    data: data || [],
    refetch,
  };
};

export default useCategory;

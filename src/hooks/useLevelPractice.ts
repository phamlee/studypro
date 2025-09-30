import { useQuery, QueryFunctionContext } from "react-query";
import { QUERY_KEY } from "@/common/query-key";
import { ApiResponse } from "@/constant";
import LevelService from "@/services/api/practiceLevel";
import { Level } from "@/components/group/level.group";

export interface LevelQuery {
  search?: string;
}

const getLevel = async ({ queryKey }: QueryFunctionContext<[string, LevelQuery]>) => {
  const [, query] = queryKey;
  const res: ApiResponse<Array<Level>> = await LevelService.getAll(query);
  return res?.data;
};

const useLevel = (query: LevelQuery) => {
  const { data, isLoading, refetch } = useQuery([QUERY_KEY.practiceLevels, query], getLevel, {
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 1000 * 60, // 1 phút
  });

  return {
    isLoading,
    data: data || [],
    refetch,
  };
};

export default useLevel;

import { createCancelTokenHandler } from "@/utils/utils";
import APIService from "./index";
import { ApiResponse, METHOD_TYPE } from "@/constant";
import { Level } from "@/components/group/level.group";
import { LevelQuery } from "@/hooks/useLevelPractice";
const ApiUrl = `/practice-level`;
const LevelService = {
  getAll(query: LevelQuery): Promise<ApiResponse<Level[]>> {
    return APIService.request(METHOD_TYPE.GET, ApiUrl, this.getAll.name, cancelTokenHandlerObject, query as Record<string, unknown>); // response type
  },
};

const cancelTokenHandlerObject = createCancelTokenHandler(LevelService);

export default LevelService;

import { createCancelTokenHandler } from "@/utils/utils";
import APIService from "./index";
import { ApiResponse, METHOD_TYPE } from "@/constant";
import { SubjectQuery } from "@/hooks/useSubject";
import { Subject } from "@/components/group/subject.group";
const ApiUrl = `/subject`;
const SubjectService = {
  getAll(query: SubjectQuery): Promise<ApiResponse<Subject[]>> {
    return APIService.request(METHOD_TYPE.GET, ApiUrl, this.getAll.name, cancelTokenHandlerObject, query as Record<string, unknown>); // response type
  },
};

const cancelTokenHandlerObject = createCancelTokenHandler(SubjectService);

export default SubjectService;

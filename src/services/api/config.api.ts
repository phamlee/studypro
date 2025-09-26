import { createCancelTokenHandler } from "@/utils/utils";
import APIService from "./index";
import { ApiResponse, METHOD_TYPE } from "@/constant";
const ApiUrl = `/config`;
const ConfigService = {
  getTemplate(): Promise<ApiResponse<object>> {
    return APIService.request(METHOD_TYPE.POST, ApiUrl + "/template", this.getTemplate.name, cancelTokenHandlerObject); // response type
  },
};

const cancelTokenHandlerObject = createCancelTokenHandler(ConfigService);

export default ConfigService;

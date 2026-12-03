import type { SharedTrafficSourceGatewayDTO } from "~/domain/gateways/sharedTrafficSource";
import { HttpAdapter } from "../adapters/httpAdapter";
import { SchemaValidatorAdapter } from "../adapters/schemaValidatorAdapter";
import { storeMicroservice } from "../http/store";
import {
  externalCollaboratorsSchema,
  externalReceivedSharesSchema,
} from "../schemas/external/sharedTrafficSource";

class SharedTrafficSourceGateway implements SharedTrafficSourceGatewayDTO {
  async listCollaborators(trafficSourceId: string, token: string) {
    const apiResponse = await storeMicroservice.get(
      `/shared-traffic-sources/traffic-source/${trafficSourceId}`,
      { token }
    );

    if (!apiResponse.success) throw HttpAdapter.badRequest(apiResponse.message);

    const schemaValidator = new SchemaValidatorAdapter(
      externalCollaboratorsSchema
    );
    return schemaValidator.validate(apiResponse.response);
  }

  async inviteCollaborator(
    input: { trafficSourceId: string; userEmail: string },
    token: string
  ) {
    const apiResponse = await storeMicroservice.post(`/shared-traffic-sources`, {
      body: input,
      token,
    });

    if (!apiResponse.success) throw HttpAdapter.badRequest(apiResponse.message);
  }

  async removeShare(shareId: string, token: string) {
    const apiResponse = await storeMicroservice.delete(
      `/shared-traffic-sources/${shareId}`,
      { token }
    );

    if (!apiResponse.success) throw HttpAdapter.badRequest(apiResponse.message);
  }

  async listReceivedShares(token: string) {
    const apiResponse = await storeMicroservice.get(
      `/shared-traffic-sources?pageLimit=100`,
      { token }
    );

    if (!apiResponse.success) throw HttpAdapter.badRequest(apiResponse.message);

    const schemaValidator = new SchemaValidatorAdapter(
      externalReceivedSharesSchema
    );
    return schemaValidator.validate(apiResponse.response);
  }

  async acceptInvite(shareId: string, token: string) {
    const apiResponse = await storeMicroservice.post(
      `/shared-traffic-sources/${shareId}/accept`,
      { token }
    );

    if (!apiResponse.success) throw HttpAdapter.badRequest(apiResponse.message);
  }

  async rejectInvite(shareId: string, token: string) {
    const apiResponse = await storeMicroservice.post(
      `/shared-traffic-sources/${shareId}/reject`,
      { token }
    );

    if (!apiResponse.success) throw HttpAdapter.badRequest(apiResponse.message);
  }
}

export { SharedTrafficSourceGateway };

import { Button } from "@arkyn/components/button";
import { Divider } from "@arkyn/components/divider";
import { DrawerContainer } from "@arkyn/components/drawerContainer";
import { DrawerHeader } from "@arkyn/components/drawerHeader";
import { TabButton } from "@arkyn/components/tabButton";
import { TabContainer } from "@arkyn/components/tabContainer";
import { useScopedParams } from "@arkyn/components/useScopedParams";
import { Copy, CopyCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useLoaderData, useLocation, useNavigate } from "react-router";

import { useCopyToClipboard } from "~/client/hooks/useCopyToClipboard";
import type { HttpTrafficLoader } from "~/client/types/httpTrafficLoader";
import { formatWhatsappMessage } from "../../utilities/formatWhatsappMessage";
import { DetailsView } from "../detailsTable";
import { HeadersView } from "../headersView";
import { JsonView } from "../jsonView";
import { DrawerActions, DrawerContent } from "./styles";

function Request() {
  const { httpTrafficRecord } = useLoaderData<HttpTrafficLoader>();
  if (!httpTrafficRecord?.request) return null;

  const { bodyPreview, headers, queryParams } = httpTrafficRecord.request;

  return (
    <>
      <HeadersView title="Request headers" data={headers} />
      <Divider />
      <JsonView title="Request params" data={queryParams} />
      <Divider />
      <JsonView title="Request body" data={bodyPreview} />
    </>
  );
}

function Response() {
  const { httpTrafficRecord } = useLoaderData<HttpTrafficLoader>();
  if (!httpTrafficRecord?.response) return null;

  const { bodyPreview, headers } = httpTrafficRecord.response;
  return (
    <>
      <HeadersView title="Response headers" data={headers} />
      <Divider />
      <JsonView title="Response body" data={bodyPreview} />
    </>
  );
}

function CopyAsWhatsappMessage() {
  const { httpTrafficRecord } = useLoaderData<HttpTrafficLoader>();
  const { isCopied, copy } = useCopyToClipboard();

  if (!httpTrafficRecord) return null;

  function handleCopy() {
    if (httpTrafficRecord) copy(formatWhatsappMessage(httpTrafficRecord));
  }

  return (
    <DrawerActions>
      <Button
        type="button"
        size="sm"
        variant="outline"
        scheme={isCopied ? "success" : "primary"}
        leftIcon={isCopied ? CopyCheck : Copy}
        onClick={handleCopy}
      >
        {isCopied ? "Copied!" : "Copy as WhatsApp message"}
      </Button>
    </DrawerActions>
  );
}

function HttpTrafficRecord() {
  const { httpTrafficRecord } = useLoaderData<HttpTrafficLoader>();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (httpTrafficRecord && !isOpen) setIsOpen(true);
  }, [httpTrafficRecord]);

  const location = useLocation();
  const navigate = useNavigate();
  const scopedParams = useScopedParams(location.search);

  function handleClose() {
    setIsOpen(false);
    navigate(scopedParams.getScopedSearch({ httpTrafficId: undefined }));
  }

  return (
    <DrawerContainer
      orientation="right"
      isVisible={isOpen}
      makeInvisible={handleClose}
    >
      <DrawerHeader>Http traffic record</DrawerHeader>
      <DrawerContent>
        <CopyAsWhatsappMessage />
        <DetailsView />
        <Divider />
        <Request />
        <Divider />
        <Response />
      </DrawerContent>
    </DrawerContainer>
  );
}

export { HttpTrafficRecord };

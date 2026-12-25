---
sidebar_position: 4
description: Check the model, service policy and connection status when an API request cannot reach an approved endpoint.
---

# How CaseDesk routes model requests

Use the account base URL shown in **Settings**. The model name in the request
and your service policy determine which approved connection can serve it.
You can keep the same base URL when adding a model.

For example, if a trial connection is verified for model A, changing the
request to model B does not grant access to B. Submit and verify a connection
that supports B before sending traffic to it.

## When a request fails

1. For a 401 response, [check the API key and base URL](/use-your-endpoint/openai-compatible-api#authentication-errors).
2. Compare the requested model name with the one approved for the connection.
3. Check the [connection status](/deploy-a-model/deployment-status). Restore an
   unhealthy endpoint or resolve a billing pause before retrying.
4. For trial traffic, confirm that the trial is active and has not expired.

If the intended connection is unavailable, CaseDesk does not switch to another
provider or supply replacement capacity. Each connection keeps its own payer,
region and data boundary.

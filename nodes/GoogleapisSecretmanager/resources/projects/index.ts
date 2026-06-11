import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Secretmanager Projects Secrets Delete",
					"value": "Secretmanager Projects Secrets Delete",
					"action": "Secretmanager Projects Secrets Delete",
					"description": "Deletes a Secret.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Versions Get",
					"value": "Secretmanager Projects Secrets Versions Get",
					"action": "Secretmanager Projects Secrets Versions Get",
					"description": "Gets metadata for a SecretVersion. `projects/*/secrets/*/versions/latest` is an alias to the `latest` SecretVersion.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Patch",
					"value": "Secretmanager Projects Secrets Patch",
					"action": "Secretmanager Projects Secrets Patch",
					"description": "Updates metadata of an existing Secret.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Secretmanager Projects Locations List",
					"value": "Secretmanager Projects Locations List",
					"action": "Secretmanager Projects Locations List",
					"description": "Lists information about the supported locations for this service.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}/locations"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Versions Access",
					"value": "Secretmanager Projects Secrets Versions Access",
					"action": "Secretmanager Projects Secrets Versions Access",
					"description": "Accesses a SecretVersion. This call returns the secret data. `projects/*/secrets/*/versions/latest` is an alias to the `latest` SecretVersion.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}:access"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Versions Destroy",
					"value": "Secretmanager Projects Secrets Versions Destroy",
					"action": "Secretmanager Projects Secrets Versions Destroy",
					"description": "Destroys a SecretVersion. Sets the state of the SecretVersion to DESTROYED and irrevocably destroys the secret data.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}:destroy"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Versions Disable",
					"value": "Secretmanager Projects Secrets Versions Disable",
					"action": "Secretmanager Projects Secrets Versions Disable",
					"description": "Disables a SecretVersion. Sets the state of the SecretVersion to DISABLED.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}:disable"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Versions Enable",
					"value": "Secretmanager Projects Secrets Versions Enable",
					"action": "Secretmanager Projects Secrets Versions Enable",
					"description": "Enables a SecretVersion. Sets the state of the SecretVersion to ENABLED.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}:enable"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets List",
					"value": "Secretmanager Projects Secrets List",
					"action": "Secretmanager Projects Secrets List",
					"description": "Lists Secrets.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/secrets"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Create",
					"value": "Secretmanager Projects Secrets Create",
					"action": "Secretmanager Projects Secrets Create",
					"description": "Creates a new Secret containing no SecretVersions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/secrets"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Versions List",
					"value": "Secretmanager Projects Secrets Versions List",
					"action": "Secretmanager Projects Secrets Versions List",
					"description": "Lists SecretVersions. This call does not return secret data.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/versions"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Add Version",
					"value": "Secretmanager Projects Secrets Add Version",
					"action": "Secretmanager Projects Secrets Add Version",
					"description": "Creates a new SecretVersion containing secret data and attaches it to an existing Secret.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}:addVersion"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Get Iam Policy",
					"value": "Secretmanager Projects Secrets Get Iam Policy",
					"action": "Secretmanager Projects Secrets Get Iam Policy",
					"description": "Gets the access control policy for a secret. Returns empty policy if the secret exists and does not have a policy set.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"resource\"]}}:getIamPolicy"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Set Iam Policy",
					"value": "Secretmanager Projects Secrets Set Iam Policy",
					"action": "Secretmanager Projects Secrets Set Iam Policy",
					"description": "Sets the access control policy on the specified secret. Replaces any existing policy. Permissions on SecretVersions are enforced according to the policy set on the associated Secret.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"resource\"]}}:setIamPolicy"
						}
					}
				},
				{
					"name": "Secretmanager Projects Secrets Test Iam Permissions",
					"value": "Secretmanager Projects Secrets Test Iam Permissions",
					"action": "Secretmanager Projects Secrets Test Iam Permissions",
					"description": "Returns permissions that a caller has for the specified secret. If the secret does not exist, this call returns an empty set of permissions, not a NOT_FOUND error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may \"fail open\" without warning.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"resource\"]}}:testIamPermissions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1beta1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The resource name of the Secret to delete in the format `projects/*/secrets/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The resource name of the SecretVersion in the format `projects/*/secrets/*/versions/*`. `projects/*/secrets/*/versions/latest` is an alias to the `latest` SecretVersion.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1beta1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Output only. The resource name of the Secret in the format `projects/*/secrets/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"description": "Required. Specifies the fields to be updated.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateMask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Patch"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time at which the Secret was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Patch"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "The labels assigned to this Secret. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: `\\p{Ll}\\p{Lo}{0,62}` Label values must be between 0 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: `[\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}` No more than 64 labels can be assigned to a given resource.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The resource name of the Secret in the format `projects/*/secrets/*`.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Patch"
					]
				}
			}
		},
		{
			"displayName": "Replication",
			"name": "replication",
			"type": "json",
			"default": "{\n  \"automatic\": {},\n  \"userManaged\": {\n    \"replicas\": [\n      {}\n    ]\n  }\n}",
			"description": "A policy that defines the replication configuration of data.",
			"routing": {
				"send": {
					"property": "replication",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{name}/locations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The resource that owns the locations collection, if applicable.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "A filter to narrow down results to a preferred subset. The filtering language accepts strings like `\"displayName=tokyo\"`, and is documented in more detail in [AIP-160](https://google.aip.dev/160).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of results to return. If not set, the service selects a default.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A page token received from the `next_page_token` field in the response. Send that page token to receive the subsequent page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Locations List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{name}:access",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions Access"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The resource name of the SecretVersion in the format `projects/*/secrets/*/versions/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions Access"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{name}:destroy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions Destroy"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The resource name of the SecretVersion to destroy in the format `projects/*/secrets/*/versions/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions Destroy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{name}:disable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions Disable"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The resource name of the SecretVersion to disable in the format `projects/*/secrets/*/versions/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions Disable"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{name}:enable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions Enable"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The resource name of the SecretVersion to enable in the format `projects/*/secrets/*/versions/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions Enable"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/secrets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The resource name of the project associated with the Secrets, in the format `projects/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of results to be returned in a single page. If set to 0, the server decides the number of results to return. If the number is greater than 25000, it is capped at 25000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. Pagination token, returned earlier via ListSecretsResponse.next_page_token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{parent}/secrets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The resource name of the project to associate with the Secret, in the format `projects/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Create"
					]
				}
			}
		},
		{
			"displayName": "Secret ID",
			"name": "secretId",
			"description": "Required. This must be unique within the project. A secret ID is a string with a maximum length of 255 characters and can contain uppercase and lowercase letters, numerals, and the hyphen (`-`) and underscore (`_`) characters.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "secretId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time at which the Secret was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "The labels assigned to this Secret. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: `\\p{Ll}\\p{Lo}{0,62}` Label values must be between 0 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: `[\\p{Ll}\\p{Lo}\\p{N}_-]{0,63}` No more than 64 labels can be assigned to a given resource.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only. The resource name of the Secret in the format `projects/*/secrets/*`.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Create"
					]
				}
			}
		},
		{
			"displayName": "Replication",
			"name": "replication",
			"type": "json",
			"default": "{\n  \"automatic\": {},\n  \"userManaged\": {\n    \"replicas\": [\n      {}\n    ]\n  }\n}",
			"description": "A policy that defines the replication configuration of data.",
			"routing": {
				"send": {
					"property": "replication",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/versions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The resource name of the Secret associated with the SecretVersions to list, in the format `projects/*/secrets/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of results to be returned in a single page. If set to 0, the server decides the number of results to return. If the number is greater than 25000, it is capped at 25000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. Pagination token, returned earlier via ListSecretVersionsResponse.next_page_token][].",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Versions List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{parent}:addVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Add Version"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The resource name of the Secret to associate with the SecretVersion in the format `projects/*/secrets/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Add Version"
					]
				}
			}
		},
		{
			"displayName": "Payload",
			"name": "payload",
			"type": "json",
			"default": "{}",
			"description": "A secret payload resource in the Secret Manager API. This contains the sensitive secret data that is associated with a SecretVersion.",
			"routing": {
				"send": {
					"property": "payload",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Add Version"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{resource}:getIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Options Requested Policy Version",
			"name": "options-requestedPolicyVersion",
			"description": "Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "options.requestedPolicyVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{resource}:setIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy is being specified. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy",
			"name": "policy",
			"type": "json",
			"default": "{\n  \"auditConfigs\": [\n    {\n      \"auditLogConfigs\": [\n        {\n          \"exemptedMembers\": [\n            null\n          ]\n        }\n      ]\n    }\n  ],\n  \"bindings\": [\n    {\n      \"condition\": {},\n      \"members\": [\n        null\n      ]\n    }\n  ]\n}",
			"description": "An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { \"bindings\": [ { \"role\": \"roles/resourcemanager.organizationAdmin\", \"members\": [ \"user:mike@example.com\", \"group:admins@example.com\", \"domain:google.com\", \"serviceAccount:my-project-id@appspot.gserviceaccount.com\" ] }, { \"role\": \"roles/resourcemanager.organizationViewer\", \"members\": [ \"user:eve@example.com\" ], \"condition\": { \"title\": \"expirable access\", \"description\": \"Does not grant access after Sep 2020\", \"expression\": \"request.time < timestamp('2020-10-01T00:00:00.000Z')\", } } ], \"etag\": \"BwWWja0YfJA=\", \"version\": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp('2020-10-01T00:00:00.000Z') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).",
			"routing": {
				"send": {
					"property": "policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"type": "string",
			"default": "",
			"description": "OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: \"bindings, etag\"`",
			"routing": {
				"send": {
					"property": "updateMask",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{resource}:testIamPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy detail is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Secretmanager Projects Secrets Test Iam Permissions"
					]
				}
			}
		},
];

import type { INodeProperties } from 'n8n-workflow';

export const accountBalancesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Balances"
					]
				}
			},
			"options": [
				{
					"name": "List Account Balances",
					"value": "List Account Balances",
					"action": "List account balances",
					"description": "Gets a list of balances for a bank account including end-of-day batch balance or running balances per transaction.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/banking-accountBalances"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/banking-accountBalances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Balances"
					],
					"operation": [
						"List Account Balances"
					]
				}
			}
		},
		{
			"displayName": "Company ID",
			"name": "companyId",
			"required": true,
			"default": "8a210b68-6988-11ed-a1eb-0242ac120002",
			"type": "string",
			"description": "Unique identifier for your SMB in Codat.",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Balances"
					],
					"operation": [
						"List Account Balances"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "connectionId",
			"required": true,
			"default": "2e9d2c44-f675-40ba-8049-353bfcb5e171",
			"type": "string",
			"description": "Unique identifier for a company's data connection.",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Balances"
					],
					"operation": [
						"List Account Balances"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"required": true,
			"description": "Page number. [Read more](https://docs.codat.io/using-the-api/paging).",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Balances"
					],
					"operation": [
						"List Account Balances"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of records to return in a page. [Read more](https://docs.codat.io/using-the-api/paging).",
			"default": 100,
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
						"Account Balances"
					],
					"operation": [
						"List Account Balances"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "Codat query string. [Read more](https://docs.codat.io/using-the-api/querying).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Balances"
					],
					"operation": [
						"List Account Balances"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Field to order results by. [Read more](https://docs.codat.io/using-the-api/ordering-results).",
			"default": "-modifiedDate",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Balances"
					],
					"operation": [
						"List Account Balances"
					]
				}
			}
		},
		{
			"displayName": "Auth Header API Key",
			"name": "security_auth_header",
			"type": "string",
			"default": "",
			"description": "The word \"Basic\" followed by a space and your API Key, base64 encoded, which can be found [here](https://app.codat.io/developers/api-keys)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Balances"
					],
					"operation": [
						"List Account Balances"
					]
				}
			}
		},
];

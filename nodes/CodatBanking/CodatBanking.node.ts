import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountsDescription } from './resources/accounts';
import { accountBalancesDescription } from './resources/account-balances';
import { transactionsDescription } from './resources/transactions';
import { transactionCategoriesDescription } from './resources/transaction-categories';

export class CodatBanking implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Codat Banking',
                name: 'N8nDevCodatBanking',
                icon: { light: 'file:./codat-banking.svg', dark: 'file:./codat-banking.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Codat\'s Banking API provides standardised data from bank accounts via third-party providers.',
                defaults: { name: 'Codat Banking' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevCodatBankingApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Accounts",
					"value": "Accounts",
					"description": "Where payments are made or received, and bank transactions are recorded."
				},
				{
					"name": "Account Balances",
					"value": "Account Balances",
					"description": "Balances for a bank account including end-of-day batch balance or running balances per transaction."
				},
				{
					"name": "Transactions",
					"value": "Transactions",
					"description": "An immutable source of up-to-date information on income and expenditure."
				},
				{
					"name": "Transaction Categories",
					"value": "Transaction Categories",
					"description": "Hierarchical categories associated with a transaction for greater contextual meaning to transaction activity."
				}
			],
			"default": ""
		},
		...accountsDescription,
		...accountBalancesDescription,
		...transactionsDescription,
		...transactionCategoriesDescription
                ],
        };
}

import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class CodatBankingApi implements ICredentialType {
        name = 'N8nDevCodatBankingApi';

        displayName = 'Codat Banking API';

        icon: Icon = { light: 'file:../nodes/CodatBanking/codat-banking.svg', dark: 'file:../nodes/CodatBanking/codat-banking.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.codat.io',
                        required: true,
                        placeholder: 'https://api.codat.io',
                        description: 'The base URL of your Codat Banking API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}

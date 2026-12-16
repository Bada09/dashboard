const users = [
    {
        "firstName": "Tom",
        "lastName": "Landes",
        "email": "tom.landes@rhapsody.run",
        "username": "tom.landes@rhapsody.run",
        "equipe": "Concierge",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 5,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Tom Landes",
        "lqaScore": 0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "09/06/2026",
            "22/07/2026",
            "26/07/2026",
            "06/10/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "name": "Mariath Caio",
        "firstName": "Mariath",
        "lastName": "Caio",
        "email": "caio.mariath@fairmont.com",
        "username": "caio.mariath@fairmont.com",
        "equipe": "Fairmont",
        "count": 14,
        "dates": [
            "20/10/2026",
            "22/10/2026",
            "27/10/2026",
            "30/10/2026",
            "11/11/2026"
        ],
        "avgScore": 35.0,
        "lqaScore": 0.0,
        "avgDurMin": 1,
        "avgDurSec": 40,
        "languages": [
            "PT"
        ],
        "avatar": "",
        "skills": {
            "Escuta": 36.5,
            "Personalizacao": 45.0,
            "Empatia": 38.5,
            "Crises": 40.0,
            "Padroes": 33.5
        },
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        }
    },
    {
        "firstName": "Sophie",
        "lastName": "Géraud",
        "email": "sophie.geraud@rhapsody.run",
        "username": "sophie.geraud@rhapsody.run",
        "equipe": "Recepcionista",
        "avgDurSec": 14,
        "avgScore": 42.0,
        "skills": {
            "Escuta": 41.2,
            "Personalizacao": 40.7,
            "Empatia": 42.8,
            "Crises": 38.4,
            "Padroes": 37.8
        },
        "count": 603,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "name": "Sophie Géraud",
        "lqaScore": 88.6,
        "languages": [
            "FR",
            "EN",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "10/11/2025",
            "13/11/2025",
            "14/11/2025",
            "15/11/2025",
            "16/11/2025",
            "17/11/2025",
            "18/11/2025",
            "20/11/2025",
            "27/11/2025",
            "28/11/2025",
            "01/12/2025",
            "09/12/2025",
            "16/12/2025",
            "17/12/2025",
            "18/12/2025",
            "22/12/2025",
            "23/12/2025",
            "24/12/2025",
            "25/12/2025",
            "26/12/2025",
            "29/12/2025",
            "02/01/2026",
            "30/01/2026",
            "05/02/2026",
            "09/02/2026",
            "10/02/2026",
            "11/02/2026",
            "12/02/2026",
            "16/02/2026",
            "17/02/2026",
            "20/02/2026",
            "23/02/2026",
            "25/02/2026",
            "26/02/2026",
            "04/03/2026",
            "25/03/2026",
            "26/03/2026",
            "29/03/2026",
            "30/03/2026",
            "01/04/2026",
            "08/04/2026",
            "10/04/2026",
            "13/04/2026",
            "15/04/2026",
            "16/04/2026",
            "17/04/2026",
            "24/04/2026",
            "27/04/2026",
            "04/05/2026",
            "07/05/2026",
            "13/05/2026",
            "19/05/2026",
            "20/05/2026",
            "26/05/2026",
            "27/05/2026",
            "28/05/2026",
            "08/06/2026",
            "09/06/2026",
            "16/06/2026",
            "18/06/2026",
            "22/06/2026",
            "01/07/2026",
            "06/07/2026",
            "07/07/2026",
            "09/07/2026",
            "13/07/2026",
            "14/07/2026",
            "15/07/2026",
            "02/08/2026",
            "13/08/2026",
            "15/09/2026",
            "03/12/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Philippe",
        "lastName": "Lepeuple",
        "email": "philippe.lepeuple@rhapsody.run",
        "username": "philippe.lepeuple@rhapsody.run",
        "equipe": "Recepcionista",
        "avgDurSec": 38,
        "avgScore": 51.3,
        "skills": {
            "Escuta": 47.8,
            "Personalizacao": 47.0,
            "Empatia": 53.1,
            "Crises": 47.4,
            "Padroes": 46.4
        },
        "count": 147,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "name": "Philippe Lepeuple",
        "lqaScore": 80.0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "14/11/2025",
            "15/11/2025",
            "16/11/2025",
            "17/11/2025",
            "05/12/2025",
            "09/12/2025",
            "07/01/2026",
            "30/01/2026",
            "09/02/2026",
            "10/07/2026",
            "02/12/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Leonel ",
        "lastName": "Leandro",
        "email": "leonel.leandro@fairmont.com",
        "username": "leonel.leandro@fairmont.com",
        "equipe": "Concierge",
        "avgDurSec": 42,
        "avgScore": 42.5,
        "skills": {
            "Escuta": 37.5,
            "Personalizacao": 52.5,
            "Empatia": 50.0,
            "Crises": 40.0,
            "Padroes": 52.5
        },
        "count": 6,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Leonel  Leandro",
        "lqaScore": 42.5,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "16/07/2026",
            "12/08/2026"
        ],
        "avgDurMin": 1,
        "avatar": ""
    },
    {
        "firstName": "Fernando",
        "lastName": "Godoy",
        "email": "fernando.godoy@rhapsody.run",
        "username": "fernando.godoy@rhapsody.run",
        "equipe": "Recepcionista",
        "avgDurSec": 0,
        "avgScore": 42.7,
        "skills": {
            "Escuta": 41.9,
            "Personalizacao": 44.4,
            "Empatia": 52.7,
            "Crises": 47.7,
            "Padroes": 38.5
        },
        "count": 8,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "name": "Fernando Godoy",
        "lqaScore": 100.0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "18/10/2025",
            "30/10/2025",
            "23/12/2025",
            "17/01/2026",
            "01/05/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Tabajara",
        "lastName": "Dias",
        "email": "taba.dias@rhapsody.run",
        "username": "taba.dias@rhapsody.run",
        "equipe": "Recepcionista",
        "avgDurSec": 57,
        "avgScore": 47.7,
        "skills": {
            "Escuta": 49.0,
            "Personalizacao": 52.7,
            "Empatia": 57.7,
            "Crises": 57.7,
            "Padroes": 48.0
        },
        "count": 54,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "name": "Tabajara Dias",
        "lqaScore": 80.0,
        "languages": [
            "FR",
            "EN",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "15/10/2025",
            "21/10/2025",
            "23/10/2025",
            "29/01/2026",
            "30/01/2026",
            "20/02/2026",
            "26/02/2026",
            "09/03/2026",
            "26/03/2026",
            "08/04/2026",
            "15/04/2026",
            "16/04/2026",
            "17/04/2026",
            "28/04/2026",
            "21/05/2026",
            "16/06/2026"
        ],
        "avgDurMin": 1,
        "avatar": ""
    },
    {
        "firstName": "Carolina",
        "lastName": "Queiroz",
        "email": "carolina.queiroz@fairmont.com",
        "username": "carolina.queiroz@fairmont.com",
        "equipe": "Concierge",
        "avgDurSec": 0,
        "avgScore": 53.0,
        "skills": {
            "Escuta": 48.0,
            "Personalizacao": 63.0,
            "Empatia": 58.0,
            "Crises": 48.0,
            "Padroes": 58.0
        },
        "count": 1,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Carolina Queiroz",
        "lqaScore": 53.0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "15/09/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Juliana",
        "lastName": "Ribeiro",
        "email": "juliana.ribeiro@fairmont.com",
        "username": "juliana.ribeiro@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 19,
        "avgScore": 75.0,
        "skills": {
            "Escuta": 73.8,
            "Personalizacao": 85.0,
            "Empatia": 85.0,
            "Crises": 78.8,
            "Padroes": 75.0
        },
        "count": 5,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Juliana Ribeiro",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "05/10/2026",
            "20/10/2026"
        ],
        "avgDurMin": 1,
        "avatar": ""
    },
    {
        "firstName": "Luana",
        "lastName": "Vergueiro",
        "email": "luana.vergueiro@fairmont.com",
        "username": "luana.vergueiro@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Luana Vergueiro",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Lucas",
        "lastName": "Lopes",
        "email": "lucas.lopes@fairmont.com",
        "username": "lucas.lopes@fairmont.com",
        "equipe": "Guest Attendant",
        "avgDurSec": 0,
        "avgScore": 66.4,
        "skills": {
            "Escuta": 63.5,
            "Personalizacao": 76.4,
            "Empatia": 76.4,
            "Crises": 62.8,
            "Padroes": 64.3
        },
        "count": 14,
        "insights": {
            "pt": [
                "Bom engajamento com o hóspede.",
                "Conhecimento técnico em evolução.",
                "Necessita refinar tom de voz em crises.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Bon engagement avec le client.",
                "Connaissances techniques en évolution.",
                "Besoin de raffiner le ton en cas de crise.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "name": "Lucas Lopes",
        "lqaScore": 67.9,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "10/12/2025",
            "11/12/2025",
            "29/01/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Gabrielli",
        "lastName": "Mattos",
        "email": "gabrielli.mattos@fairmont.com",
        "username": "gabrielli.mattos@fairmont.com",
        "equipe": "Guest Attendant",
        "avgDurSec": 28,
        "avgScore": 58.3,
        "skills": {
            "Escuta": 56.9,
            "Personalizacao": 68.3,
            "Empatia": 68.3,
            "Crises": 62.9,
            "Padroes": 60.4
        },
        "count": 39,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Oportunidade de melhoria em Upsell.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Opportunité d'amélioration en Upsell.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "name": "Gabrielli Mattos",
        "lqaScore": 100.0,
        "languages": [
            "FR",
            "EN",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "28/01/2026",
            "13/04/2026",
            "17/04/2026",
            "14/05/2026",
            "18/05/2026",
            "28/05/2026",
            "01/06/2026",
            "02/06/2026",
            "15/07/2026",
            "30/07/2026",
            "07/08/2026",
            "11/08/2026",
            "09/09/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Neube",
        "lastName": "Brigagao",
        "email": "neube.brigagao@fairmont.com",
        "username": "neube.brigagao@fairmont.com",
        "equipe": "Recepcionista",
        "avgDurSec": 1,
        "avgScore": 71.2,
        "skills": {
            "Escuta": 70.1,
            "Personalizacao": 81.2,
            "Empatia": 76.8,
            "Crises": 69.5,
            "Padroes": 67.3
        },
        "count": 11,
        "insights": {
            "pt": [
                "Bom engajamento com o hóspede.",
                "Conhecimento técnico em evolução.",
                "Necessita refinar tom de voz em crises.",
                "Oportunidade de melhoria em Upsell.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Bon engagement avec le client.",
                "Connaissances techniques en évolution.",
                "Besoin de raffiner le ton en cas de crise.",
                "Opportunité d'amélioration en Upsell.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "name": "Neube Brigagao",
        "lqaScore": 100.0,
        "languages": [
            "FR",
            "EN",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "18/11/2025",
            "19/11/2025",
            "09/12/2025",
            "15/12/2025",
            "21/05/2026"
        ],
        "avgDurMin": 1,
        "avatar": ""
    },
    {
        "firstName": "Matheus",
        "lastName": "Barcelos",
        "email": "matheus.barcelos@fairmont.com",
        "username": "matheus.barcelos@fairmont.com",
        "equipe": "Concierge",
        "avgDurSec": 59,
        "avgScore": 61.3,
        "skills": {
            "Escuta": 61.3,
            "Personalizacao": 71.3,
            "Empatia": 68.0,
            "Crises": 56.3,
            "Padroes": 61.3
        },
        "count": 8,
        "insights": {
            "pt": [
                "Bom engajamento com o hóspede.",
                "Conhecimento técnico em evolução.",
                "Necessita refinar tom de voz em crises.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Bon engagement avec le client.",
                "Connaissances techniques en évolution.",
                "Besoin de raffiner le ton en cas de crise.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Matheus Barcelos",
        "lqaScore": 64.7,
        "languages": [
            "FR",
            "EN",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "22/12/2025",
            "07/01/2026",
            "26/08/2026",
            "11/09/2026",
            "14/09/2026"
        ],
        "avgDurMin": 2,
        "avatar": ""
    },
    {
        "firstName": "Enzo",
        "lastName": "Hidde",
        "email": "enzo.hidde@fairmont.com",
        "username": "enzo.hidde@fairmont.com",
        "equipe": "Concierge",
        "avgDurSec": 13,
        "avgScore": 75.8,
        "skills": {
            "Escuta": 76.8,
            "Personalizacao": 85.8,
            "Empatia": 85.8,
            "Crises": 72.8,
            "Padroes": 71.8
        },
        "count": 11,
        "insights": {
            "pt": [
                "Bom engajamento com o hóspede.",
                "Conhecimento técnico em evolução.",
                "Necessita refinar tom de voz em crises.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Bon engagement avec le client.",
                "Connaissances techniques en évolution.",
                "Besoin de raffiner le ton en cas de crise.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Enzo Hidde",
        "lqaScore": 73.3,
        "languages": [
            "FR",
            "EN",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "09/12/2025",
            "11/12/2025",
            "12/12/2025",
            "07/01/2026",
            "30/01/2026",
            "25/05/2026"
        ],
        "avgDurMin": 6,
        "avatar": ""
    },
    {
        "firstName": "Patricia",
        "lastName": "Eckhard",
        "email": "patricia.eckhard@fairmont.com",
        "username": "patricia.eckhard@fairmont.com",
        "equipe": "Recepcionista",
        "avgDurSec": 42,
        "avgScore": 49.3,
        "skills": {
            "Escuta": 49.3,
            "Personalizacao": 59.3,
            "Empatia": 56.8,
            "Crises": 55.5,
            "Padroes": 50.5
        },
        "count": 11,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Patricia Eckhard",
        "lqaScore": 80.0,
        "languages": [
            "FR",
            "EN",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "09/12/2025",
            "01/06/2026",
            "14/06/2026",
            "17/06/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Jesse",
        "lastName": "Henriques",
        "email": "jesse.henriques@fairmont.com",
        "username": "jesse.henriques@fairmont.com",
        "equipe": "Concierge",
        "avgDurSec": 3,
        "avgScore": 78.0,
        "skills": {
            "Escuta": 73.0,
            "Personalizacao": 88.0,
            "Empatia": 88.0,
            "Crises": 73.0,
            "Padroes": 78.0
        },
        "count": 7,
        "insights": {
            "pt": [
                "Bom engajamento com o hóspede.",
                "Conhecimento técnico em evolução.",
                "Necessita refinar tom de voz em crises.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Bon engagement avec le client.",
                "Connaissances techniques en évolution.",
                "Besoin de raffiner le ton en cas de crise.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Jesse Henriques",
        "lqaScore": 78.0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "07/01/2026",
            "02/06/2026",
            "05/06/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Beatriz",
        "lastName": "Ventura",
        "email": "beatriz.ventura@fairmont.com",
        "username": "beatriz.ventura@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 34,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 3,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Beatriz Ventura",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "20/10/2026"
        ],
        "avgDurMin": 1,
        "avatar": ""
    },
    {
        "firstName": "Faubert",
        "lastName": "Alcincor",
        "email": "faubert.alcincor@fairmont.com",
        "username": "faubert.alcincor@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Faubert Alcincor",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Jullie",
        "lastName": "Anjos",
        "email": "jullie.anjos@fairmont.com",
        "username": "jullie.anjos@fairmont.com",
        "equipe": "Guest Attendant",
        "avgDurSec": 31,
        "avgScore": 54.4,
        "skills": {
            "Escuta": 57.4,
            "Personalizacao": 60.4,
            "Empatia": 64.4,
            "Crises": 61.4,
            "Padroes": 52.4
        },
        "count": 13,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "name": "Jullie Anjos",
        "lqaScore": 60.0,
        "languages": [
            "FR",
            "EN",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "03/07/2026",
            "16/10/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Lucas",
        "lastName": "Goncalves",
        "email": "lucas.goncalves@fairmont.com",
        "username": "lucas.goncalves@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Lucas Goncalves",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Veronica",
        "lastName": "Ebers",
        "email": "veronica.ebers@fairmont.com",
        "username": "veronica.ebers@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Veronica Ebers",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Luiza",
        "lastName": "Athayde",
        "email": "luiza.athayde@fairmont.com",
        "username": "luiza.athayde@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Luiza Athayde",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Paulo",
        "lastName": "Bispo",
        "email": "paulo.bispo@fairmont.com",
        "username": "paulo.bispo@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Paulo Bispo",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Silvio",
        "lastName": "Gomes",
        "email": "silvio.gomes@fairmont.com",
        "username": "silvio.gomes@fairmont.com",
        "equipe": "Concierge",
        "avgDurSec": 31,
        "avgScore": 39.0,
        "skills": {
            "Escuta": 39.0,
            "Personalizacao": 49.0,
            "Empatia": 49.0,
            "Crises": 34.0,
            "Padroes": 44.0
        },
        "count": 4,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Silvio Gomes",
        "lqaScore": 39.0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "31/08/2026",
            "16/09/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Tauan",
        "lastName": "Nunes",
        "email": "tauan.nunes@fairmont.com",
        "username": "tauan.nunes@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Tauan Nunes",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Vinicius",
        "lastName": "Barboza",
        "email": "vinicius.barboza@fairmont.com",
        "username": "vinicius.barboza@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Vinicius Barboza",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Wendy",
        "lastName": "Cruz",
        "email": "wendy.cruz@fairmont.com",
        "username": "wendy.cruz@fairmont.com",
        "equipe": "Recepcionista",
        "avgDurSec": 48,
        "avgScore": 64.2,
        "skills": {
            "Escuta": 65.5,
            "Personalizacao": 69.2,
            "Empatia": 71.7,
            "Crises": 68.0,
            "Padroes": 64.2
        },
        "count": 10,
        "insights": {
            "pt": [
                "Bom engajamento com o hóspede.",
                "Conhecimento técnico em evolução.",
                "Necessita refinar tom de voz em crises.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Bon engagement avec le client.",
                "Connaissances techniques en évolution.",
                "Besoin de raffiner le ton en cas de crise.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Wendy Cruz",
        "lqaScore": 66.8,
        "languages": [
            "FR",
            "EN",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "06/06/2026",
            "15/06/2026",
            "01/08/2026",
            "11/08/2026",
            "23/08/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Isadora",
        "lastName": "Bignon",
        "email": "isadora.bignon@fairmont.com",
        "username": "isadora.bignon@fairmont.com",
        "equipe": "Concierge",
        "avgDurSec": 30,
        "avgScore": 48.7,
        "skills": {
            "Escuta": 47.0,
            "Personalizacao": 58.7,
            "Empatia": 58.7,
            "Crises": 45.4,
            "Padroes": 50.4
        },
        "count": 4,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "name": "Isadora Bignon",
        "lqaScore": 55.3,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "27/08/2026",
            "15/09/2026"
        ],
        "avgDurMin": 4,
        "avatar": ""
    },
    {
        "firstName": "Luceanne",
        "lastName": "Daly",
        "email": "luceanne.daly@fairmont.com",
        "username": "luceanne.daly@fairmont.com",
        "equipe": "Concierge",
        "avgDurSec": 59,
        "avgScore": 56.3,
        "skills": {
            "Escuta": 51.3,
            "Personalizacao": 66.3,
            "Empatia": 66.3,
            "Crises": 54.6,
            "Padroes": 63.0
        },
        "count": 6,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Luceanne Daly",
        "lqaScore": 56.3,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "16/09/2026",
            "17/09/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Jorge",
        "lastName": "Aguiar",
        "email": "jorge.aguiar@fairmont.com",
        "username": "jorge.aguiar@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Jorge Aguiar",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Bruna",
        "lastName": "Araujo",
        "email": "bruna.araujo@fairmont.com",
        "username": "bruna.araujo@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Bruna Araujo",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Daniel",
        "lastName": "Leitao",
        "email": "daniel.leitao@fairmont.com",
        "username": "daniel.leitao@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Daniel Leitao",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Iury",
        "lastName": "Jesus",
        "email": "iury.jesus@fairmont.com",
        "username": "iury.jesus@fairmont.com",
        "equipe": "Guest Attendant",
        "avgDurSec": 49,
        "avgScore": 42.0,
        "skills": {
            "Escuta": 42.2,
            "Personalizacao": 52.0,
            "Empatia": 42.5,
            "Crises": 42.5,
            "Padroes": 40.0
        },
        "count": 55,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Iury Jesus",
        "lqaScore": 100.0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "14/09/2026",
            "23/10/2026",
            "09/11/2026",
            "23/11/2026",
            "25/11/2026",
            "02/12/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Jonathas",
        "lastName": "Pinheiro",
        "email": "jonathas.pinheiro@fairmont.com",
        "username": "jonathas.pinheiro@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Jonathas Pinheiro",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Leiziane",
        "lastName": "Oliveira",
        "email": "leiziane.oliveira@fairmont.com",
        "username": "leiziane.oliveira@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Leiziane Oliveira",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Manuel",
        "lastName": "Blanco",
        "email": "manuel.blanco@fairmont.com",
        "username": "manuel.blanco@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Manuel Blanco",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Matteus",
        "lastName": "Moraes",
        "email": "matteus.moraes@fairmont.com",
        "username": "matteus.moraes@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Matteus Moraes",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Naomi",
        "lastName": "Carvalho",
        "email": "naomi.carvalho@fairmont.com",
        "username": "naomi.carvalho@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Naomi Carvalho",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Carlos",
        "lastName": "Conde",
        "email": "carlos.conde@fairmont.com",
        "username": "carlos.conde@fairmont.com",
        "equipe": "Concierge",
        "avgDurSec": 50,
        "avgScore": 40.2,
        "skills": {
            "Escuta": 38.2,
            "Personalizacao": 50.2,
            "Empatia": 44.2,
            "Crises": 35.2,
            "Padroes": 40.2
        },
        "count": 9,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Carlos Conde",
        "lqaScore": 46.2,
        "languages": [
            "FR",
            "EN",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "25/05/2026",
            "27/05/2026",
            "12/08/2026",
            "26/08/2026",
            "11/09/2026",
            "18/09/2026"
        ],
        "avgDurMin": 2,
        "avatar": ""
    },
    {
        "firstName": "Pedro",
        "lastName": "Jorge",
        "email": "pedro.jorge@fairmont.com",
        "username": "pedro.jorge@fairmont.com",
        "equipe": "Recepcionista",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 1,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Pedro Jorge",
        "lqaScore": 0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "29/06/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Rickenson",
        "lastName": "Rosulme",
        "email": "rickenson.rosulme@fairmont.com",
        "username": "rickenson.rosulme@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Rickenson Rosulme",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Philippe",
        "lastName": "de Langlais",
        "email": "philippe.de-langlais@rhapsody.run",
        "username": "philippe.de-langlais@rhapsody.run",
        "equipe": "Recepcionista",
        "avgDurSec": 16,
        "avgScore": 53.1,
        "skills": {
            "Escuta": 52.3,
            "Personalizacao": 59.0,
            "Empatia": 63.1,
            "Crises": 60.6,
            "Padroes": 52.6
        },
        "count": 49,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Oportunidade de melhoria em Upsell.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Opportunité d'amélioration en Upsell.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "name": "Philippe de Langlais",
        "lqaScore": 60.0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "13/10/2025",
            "31/10/2025",
            "10/11/2025",
            "13/11/2025",
            "14/11/2025",
            "17/11/2025",
            "18/11/2025",
            "26/11/2025",
            "22/12/2025",
            "29/12/2025",
            "03/02/2026",
            "25/02/2026",
            "03/03/2026",
            "10/03/2026",
            "09/04/2026",
            "12/04/2026",
            "13/04/2026",
            "16/04/2026",
            "17/04/2026",
            "27/04/2026",
            "12/05/2026",
            "14/06/2026",
            "21/06/2026",
            "24/06/2026",
            "04/07/2026",
            "07/07/2026",
            "15/07/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Danny",
        "lastName": "Fernandes",
        "email": "danny.fernandes@fairmont.com",
        "username": "danny.fernandes@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Danny Fernandes",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Gabrielle",
        "lastName": "Goncalves",
        "email": "gabrielle.goncalves@fairmont.com",
        "username": "gabrielle.goncalves@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Gabrielle Goncalves",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Jose",
        "lastName": "Fabricio",
        "email": "jose.fabricio@fairmont.com",
        "username": "jose.fabricio@fairmont.com",
        "equipe": "Recepcionista",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 1,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Jose Fabricio",
        "lqaScore": 0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "21/08/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Luan",
        "lastName": "Freitas",
        "email": "luan.freitas@fairmont.com",
        "username": "luan.freitas@fairmont.com",
        "equipe": "Guest Attendant",
        "avgDurSec": 16,
        "avgScore": 66.0,
        "skills": {
            "Escuta": 67.2,
            "Personalizacao": 76.0,
            "Empatia": 76.0,
            "Crises": 73.9,
            "Padroes": 65.6
        },
        "count": 21,
        "insights": {
            "pt": [
                "Bom engajamento com o hóspede.",
                "Conhecimento técnico em evolução.",
                "Necessita refinar tom de voz em crises.",
                "Oportunidade de melhoria em Upsell.",
                "Reduzir hesitações e vícios de linguagem.",
                "Aprofundar domínio sobre o cardápio."
            ],
            "fr": [
                "Bon engagement avec le client.",
                "Connaissances techniques en évolution.",
                "Besoin de raffiner le ton en cas de crise.",
                "Opportunité d'amélioration en Upsell.",
                "Réduire les hésitations et tics de langage.",
                "Approfondir la maîtrise du menu."
            ]
        },
        "name": "Luan Freitas",
        "lqaScore": 100.0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "13/09/2026",
            "20/09/2026",
            "04/10/2026",
            "21/10/2026",
            "23/10/2026",
            "25/10/2026"
        ],
        "avgDurMin": 1,
        "avatar": ""
    },
    {
        "firstName": "Lucca",
        "lastName": "Moraes",
        "email": "lucca.moraes@fairmont.com",
        "username": "lucca.moraes@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 20,
        "avgScore": 56.5,
        "skills": {
            "Escuta": 58.2,
            "Personalizacao": 64.8,
            "Empatia": 66.5,
            "Crises": 66.5,
            "Padroes": 54.8
        },
        "count": 3,
        "insights": {
            "pt": [
                "Bom engajamento com o hóspede.",
                "Conhecimento técnico em evolução.",
                "Necessita refinar tom de voz em crises.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Bon engagement avec le client.",
                "Connaissances techniques en évolution.",
                "Besoin de raffiner le ton en cas de crise.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Lucca Moraes",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "05/10/2026",
            "23/11/2026"
        ],
        "avgDurMin": 1,
        "avatar": ""
    },
    {
        "firstName": "Samantha",
        "lastName": "Bastos",
        "email": "samantha.bastos@fairmont.com",
        "username": "samantha.bastos@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Samantha Bastos",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Pedro",
        "lastName": "Maranhao",
        "email": "pedro.maranhao@fairmont.com",
        "username": "pedro.maranhao@fairmont.com",
        "equipe": "Recepcionista",
        "avgDurSec": 39,
        "avgScore": 63.0,
        "skills": {
            "Escuta": 68.0,
            "Personalizacao": 73.0,
            "Empatia": 68.0,
            "Crises": 68.0,
            "Padroes": 58.0
        },
        "count": 1,
        "insights": {
            "pt": [
                "Bom engajamento com o hóspede.",
                "Conhecimento técnico em evolução.",
                "Necessita refinar tom de voz em crises.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Bon engagement avec le client.",
                "Connaissances techniques en évolution.",
                "Besoin de raffiner le ton en cas de crise.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Pedro Maranhao",
        "lqaScore": 73.0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "30/08/2026"
        ],
        "avgDurMin": 1,
        "avatar": ""
    },
    {
        "firstName": "Thiago",
        "lastName": "Lobo",
        "email": "thiago.lobo@fairmont.com",
        "username": "thiago.lobo@fairmont.com",
        "equipe": "Guest Attendant",
        "avgDurSec": 6,
        "avgScore": 43.0,
        "skills": {
            "Escuta": 43.0,
            "Personalizacao": 53.0,
            "Empatia": 53.0,
            "Crises": 53.0,
            "Padroes": 38.0
        },
        "count": 1,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Thiago Lobo",
        "lqaScore": 43.0,
        "languages": [
            "FR",
            "PT"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "25/08/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Vitoria",
        "lastName": "Greice",
        "email": "vitoria.greice@fairmont.com",
        "username": "vitoria.greice@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 16,
        "avgScore": 58.0,
        "skills": {
            "Escuta": 58.0,
            "Personalizacao": 68.0,
            "Empatia": 68.0,
            "Crises": 68.0,
            "Padroes": 58.0
        },
        "count": 4,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Vitoria Greice",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [
            "05/10/2026"
        ],
        "avgDurMin": 0,
        "avatar": ""
    },
    {
        "firstName": "Lucas",
        "lastName": "Jesus",
        "email": "lucas.jesus@fairmont.com",
        "username": "lucas.jesus@fairmont.com",
        "equipe": "Recepção",
        "avgDurSec": 0,
        "avgScore": 0.0,
        "skills": {
            "Crises": 0,
            "Padroes": 0,
            "Empatia": 5,
            "Personalizacao": 0,
            "Escuta": 0
        },
        "count": 0,
        "insights": {
            "pt": [
                "Atenção necessária aos padrões LQA.",
                "Reforçar vocabulário e fluidez.",
                "Desenvolver resiliência emocional.",
                "Reduzir hesitações e vícios de linguagem."
            ],
            "fr": [
                "Attention nécessaire aux standards LQA.",
                "Renforcer le vocabulaire et la fluidité.",
                "Développer la résilience émotionnelle.",
                "Réduire les hésitations et tics de langage."
            ]
        },
        "name": "Lucas Jesus",
        "lqaScore": 0,
        "languages": [
            "PT",
            "FR"
        ],
        "improvement": {
            "pt": "Reforçar padrões LQA",
            "fr": "Renforcer les standards LQA"
        },
        "dates": [],
        "avgDurMin": 0,
        "avatar": ""
    }
];
const lastUpdate = "14/12/2026 10:48";

// Copied from Remite: Remite/codigo/src/landing/demo.gen.ts (generated there by
// scripts/landing-demo.ts). Both languages of the landing demo: the brief, and the code
// Remite exports for it on each platform. The excerpt is HTML-escaped, as Remite ships it.
export type DemoCode = { label: string; syntax: string; excerpt: string };
export const REMITE_DEMO: { brief: string; code: Record<string, DemoCode> } = {
  "brief": "Welcome email for new subscribers. Greet them by first name, give them 10% off their first order with code WELCOME10 and show our three bestselling sweaters. Free shipping over €80.",
  "code": {
    "klaviyo": {
      "label": "Klaviyo",
      "syntax": "Django",
      "excerpt": "Subject: {{ first_name|default:'there' }}, here's 10% off your first order\n\n&lt;h1 style=\"…\"&gt;Hi {{ first_name|default:'there' }}, here's 10% off&lt;/h1&gt;\n&lt;a href=\"https://lanar.example/collections/all?discount=WELCOME10\" style=\"…\"&gt;Shop with 10% off&lt;/a&gt;\n\n&lt;img src=\"…/jU2sMZeLD0.jpg\" alt=\"Merino crew\"&gt;\n&lt;div style=\"…\"&gt;Merino crew&lt;/div&gt;\n&lt;div style=\"…\"&gt;€89&lt;/div&gt;\n\n&lt;a href=\"{% unsubscribe_link %}\" style=\"…\"&gt;Unsubscribe&lt;/a&gt;"
    },
    "braze": {
      "label": "Braze",
      "syntax": "Liquid",
      "excerpt": "Subject: {{${first_name} | default: 'there'}}, here's 10% off your first order\n\n&lt;h1 style=\"…\"&gt;Hi {{${first_name} | default: 'there'}}, here's 10% off&lt;/h1&gt;\n&lt;a href=\"https://lanar.example/collections/all?discount=WELCOME10\" style=\"…\"&gt;Shop with 10% off&lt;/a&gt;\n\n&lt;img src=\"…/jU2sMZeLD0.jpg\" alt=\"Merino crew\"&gt;\n&lt;div style=\"…\"&gt;Merino crew&lt;/div&gt;\n&lt;div style=\"…\"&gt;€89&lt;/div&gt;\n\n&lt;a href=\"{{${unsubscribe_url}}}\" style=\"…\"&gt;Unsubscribe&lt;/a&gt;"
    },
    "iterable": {
      "label": "Iterable",
      "syntax": "Handlebars",
      "excerpt": "Subject: {{#if first_name}}{{first_name}}{{else}}there{{/if}}, here's 10% off your first order\n\n&lt;h1 style=\"…\"&gt;Hi {{#if first_name}}{{first_name}}{{else}}there{{/if}}, here's 10% off&lt;/h1&gt;\n&lt;a href=\"https://lanar.example/collections/all?discount=WELCOME10\" style=\"…\"&gt;Shop with 10% off&lt;/a&gt;\n\n&lt;img src=\"…/jU2sMZeLD0.jpg\" alt=\"Merino crew\"&gt;\n&lt;div style=\"…\"&gt;Merino crew&lt;/div&gt;\n&lt;div style=\"…\"&gt;€89&lt;/div&gt;\n\n&lt;a href=\"{{unsubscribeUrl}}\" style=\"…\"&gt;Unsubscribe&lt;/a&gt;"
    },
    "salesforce": {
      "label": "Salesforce",
      "syntax": "AMPscript",
      "excerpt": "Subject: %%=IIF(Empty(AttributeValue(\"first_name\")),\"there\",AttributeValue(\"first_name\"))=%%, here's 10% off your first order\n\n&lt;h1 style=\"…\"&gt;Hi %%=IIF(Empty(AttributeValue(\"first_name\")),\"there\",AttributeValue(\"first_name\"))=%%, here's 10% off&lt;/h1&gt;\n&lt;a href=\"https://lanar.example/collections/all?discount=WELCOME10\" style=\"…\"&gt;Shop with 10% off&lt;/a&gt;\n\n&lt;img src=\"…/jU2sMZeLD0.jpg\" alt=\"Merino crew\"&gt;\n&lt;div style=\"…\"&gt;Merino crew&lt;/div&gt;\n&lt;div style=\"…\"&gt;€89&lt;/div&gt;\n\n&lt;a href=\"%%unsub_center_url%%\" style=\"…\"&gt;Unsubscribe&lt;/a&gt;"
    },
    "brevo": {
      "label": "Brevo",
      "syntax": "Brevo Template Language",
      "excerpt": "Subject: {{ contact.first_name | default : \"there\" }}, here's 10% off your first order\n\n&lt;h1 style=\"…\"&gt;Hi {{ contact.first_name | default : \"there\" }}, here's 10% off&lt;/h1&gt;\n&lt;a href=\"https://lanar.example/collections/all?discount=WELCOME10\" style=\"…\"&gt;Shop with 10% off&lt;/a&gt;\n\n&lt;img src=\"…/jU2sMZeLD0.jpg\" alt=\"Merino crew\"&gt;\n&lt;div style=\"…\"&gt;Merino crew&lt;/div&gt;\n&lt;div style=\"…\"&gt;€89&lt;/div&gt;\n\n&lt;a href=\"{{ unsubscribe }}\" style=\"…\"&gt;Unsubscribe&lt;/a&gt;"
    }
  }
};

export const REMITE_DEMO_ES: typeof REMITE_DEMO = {
  "brief": "Email de bienvenida para nuevos suscriptores. Saludarles por su nombre, darles un 10 % en su primer pedido con el código BIENVENIDA10 y enseñar nuestros tres jerséis más vendidos. Envío gratis desde 80 €.",
  "code": {
    "klaviyo": {
      "label": "Klaviyo",
      "syntax": "Django",
      "excerpt": "Subject: {{ first_name|default:'Hola' }}, tu 10 % en el primer pedido\n\n&lt;h1 style=\"…\"&gt;{{ first_name|default:'Hola' }}, aquí tienes un 10 %&lt;/h1&gt;\n&lt;a href=\"https://lanar.example/collections/all?discount=BIENVENIDA10\" style=\"…\"&gt;Comprar con un 10 %&lt;/a&gt;\n\n&lt;img src=\"…/jU2sMZeLD0.jpg\" alt=\"Jersey de merino\"&gt;\n&lt;div style=\"…\"&gt;Jersey de merino&lt;/div&gt;\n&lt;div style=\"…\"&gt;89 €&lt;/div&gt;\n\n&lt;a href=\"{% unsubscribe_link %}\" style=\"…\"&gt;Unsubscribe&lt;/a&gt;"
    },
    "braze": {
      "label": "Braze",
      "syntax": "Liquid",
      "excerpt": "Subject: {{${first_name} | default: 'Hola'}}, tu 10 % en el primer pedido\n\n&lt;h1 style=\"…\"&gt;{{${first_name} | default: 'Hola'}}, aquí tienes un 10 %&lt;/h1&gt;\n&lt;a href=\"https://lanar.example/collections/all?discount=BIENVENIDA10\" style=\"…\"&gt;Comprar con un 10 %&lt;/a&gt;\n\n&lt;img src=\"…/jU2sMZeLD0.jpg\" alt=\"Jersey de merino\"&gt;\n&lt;div style=\"…\"&gt;Jersey de merino&lt;/div&gt;\n&lt;div style=\"…\"&gt;89 €&lt;/div&gt;\n\n&lt;a href=\"{{${unsubscribe_url}}}\" style=\"…\"&gt;Unsubscribe&lt;/a&gt;"
    },
    "iterable": {
      "label": "Iterable",
      "syntax": "Handlebars",
      "excerpt": "Subject: {{#if first_name}}{{first_name}}{{else}}Hola{{/if}}, tu 10 % en el primer pedido\n\n&lt;h1 style=\"…\"&gt;{{#if first_name}}{{first_name}}{{else}}Hola{{/if}}, aquí tienes un 10 %&lt;/h1&gt;\n&lt;a href=\"https://lanar.example/collections/all?discount=BIENVENIDA10\" style=\"…\"&gt;Comprar con un 10 %&lt;/a&gt;\n\n&lt;img src=\"…/jU2sMZeLD0.jpg\" alt=\"Jersey de merino\"&gt;\n&lt;div style=\"…\"&gt;Jersey de merino&lt;/div&gt;\n&lt;div style=\"…\"&gt;89 €&lt;/div&gt;\n\n&lt;a href=\"{{unsubscribeUrl}}\" style=\"…\"&gt;Unsubscribe&lt;/a&gt;"
    },
    "salesforce": {
      "label": "Salesforce",
      "syntax": "AMPscript",
      "excerpt": "Subject: %%=IIF(Empty(AttributeValue(\"first_name\")),\"Hola\",AttributeValue(\"first_name\"))=%%, tu 10 % en el primer pedido\n\n&lt;h1 style=\"…\"&gt;%%=IIF(Empty(AttributeValue(\"first_name\")),\"Hola\",AttributeValue(\"first_name\"))=%%, aquí tienes un 10 %&lt;/h1&gt;\n&lt;a href=\"https://lanar.example/collections/all?discount=BIENVENIDA10\" style=\"…\"&gt;Comprar con un 10 %&lt;/a&gt;\n\n&lt;img src=\"…/jU2sMZeLD0.jpg\" alt=\"Jersey de merino\"&gt;\n&lt;div style=\"…\"&gt;Jersey de merino&lt;/div&gt;\n&lt;div style=\"…\"&gt;89 €&lt;/div&gt;\n\n&lt;a href=\"%%unsub_center_url%%\" style=\"…\"&gt;Unsubscribe&lt;/a&gt;"
    },
    "brevo": {
      "label": "Brevo",
      "syntax": "Brevo Template Language",
      "excerpt": "Subject: {{ contact.first_name | default : \"Hola\" }}, tu 10 % en el primer pedido\n\n&lt;h1 style=\"…\"&gt;{{ contact.first_name | default : \"Hola\" }}, aquí tienes un 10 %&lt;/h1&gt;\n&lt;a href=\"https://lanar.example/collections/all?discount=BIENVENIDA10\" style=\"…\"&gt;Comprar con un 10 %&lt;/a&gt;\n\n&lt;img src=\"…/jU2sMZeLD0.jpg\" alt=\"Jersey de merino\"&gt;\n&lt;div style=\"…\"&gt;Jersey de merino&lt;/div&gt;\n&lt;div style=\"…\"&gt;89 €&lt;/div&gt;\n\n&lt;a href=\"{{ unsubscribe }}\" style=\"…\"&gt;Unsubscribe&lt;/a&gt;"
    }
  }
};

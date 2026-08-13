import { NodeType } from '../types';

/**
 * Computes intelligent tags for a project based on its node types, title, and description keywords.
 */
export function deriveProjectTags(
  nodeIcons: NodeType[] = [],
  title: string = '',
  description: string = '',
  existingTags?: string[]
): string[] {
  if (existingTags && existingTags.length > 0) {
    return existingTags;
  }

  const tagsSet = new Set<string>();
  const combinedText = `${title} ${description}`.toLowerCase();

  // 1. Tag mapping based on node types
  nodeIcons.forEach((node) => {
    switch (node) {
      case 'sharepoint':
      case 'gdrive':
      case 'doc':
        tagsSet.add('RAG Search');
        break;
      case 'openai':
      case 'claude':
      case 'anthropic':
      case 'kimi':
        tagsSet.add('LLM Reasoning');
        break;
      case 'python':
        tagsSet.add('Automation');
        break;
      case 'db':
      case 'snowflake':
        tagsSet.add('Database');
        break;
      case 'mail':
        tagsSet.add('Email');
        break;
      case 'form':
        tagsSet.add('Web Form');
        break;
      case 'chat':
        tagsSet.add('Assistant');
        break;
    }
  });

  // 2. Keyword-based tag extraction
  if (combinedText.includes('underwrit') || combinedText.includes('loan') || combinedText.includes('credit')) {
    tagsSet.add('Fintech');
  }
  if (combinedText.includes('support') || combinedText.includes('helpdesk') || combinedText.includes('faq')) {
    tagsSet.add('Customer Support');
  }
  if (combinedText.includes('sales') || combinedText.includes('crm') || combinedText.includes('notion')) {
    tagsSet.add('CRM');
  }
  if (combinedText.includes('compliance') || combinedText.includes('policy') || combinedText.includes('audit')) {
    tagsSet.add('Audit & Legal');
  }
  if (combinedText.includes('summary') || combinedText.includes('report')) {
    tagsSet.add('Summarizer');
  }

  if (tagsSet.size === 0) {
    tagsSet.add('AI Workflow');
  }

  return Array.from(tagsSet).slice(0, 3);
}

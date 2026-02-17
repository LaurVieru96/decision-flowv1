import type { Alternative, Criterion, ScoredAlternative, PresetMode, PresetWeights } from '../types';

/**
 * Calculate weighted score for a single alternative
 * Formula: FinalScore = Σ(weight × score) / totalWeight
 */
export function calculateScore(
  alternative: Alternative,
  criteria: Criterion[]
): number {
  let totalWeightedScore = 0;
  let totalWeight = 0;

  criteria.forEach(criterion => {
    const score = alternative.scores[criterion.id] || 0;
    totalWeightedScore += criterion.weight * score;
    totalWeight += criterion.weight;
  });

  return totalWeight > 0 ? totalWeightedScore / totalWeight : 0;
}

/**
 * Rank all alternatives based on weighted scores
 */
export function rankAlternatives(
  alternatives: Alternative[],
  criteria: Criterion[]
): ScoredAlternative[] {
  const scored = alternatives.map(alt => ({
    ...alt,
    totalScore: calculateScore(alt, criteria),
    normalizedScore: 0,
    rank: 0,
  }));

  // Sort by score descending
  scored.sort((a, b) => b.totalScore - a.totalScore);

  // Assign ranks and normalize scores
  const maxScore = scored[0]?.totalScore || 10;
  scored.forEach((alt, index) => {
    alt.rank = index + 1;
    alt.normalizedScore = maxScore > 0 ? (alt.totalScore / maxScore) * 100 : 0;
  });

  return scored;
}

/**
 * Apply preset weights to criteria
 */
export function applyPreset(
  criteria: Criterion[],
  mode: PresetMode,
  presets?: Record<PresetMode, PresetWeights>
): Criterion[] {
  if (!presets || !presets[mode]) {
    // Default presets if not provided
    return criteria.map(c => ({
      ...c,
      weight: mode === 'fast' ? (c.id.includes('speed') || c.id.includes('dx') ? 10 : 5)
        : mode === 'performance' ? (c.id.includes('performance') || c.id.includes('scale') ? 10 : 5)
        : c.defaultWeight
    }));
  }

  return criteria.map(c => ({
    ...c,
    weight: presets[mode][c.id] || c.defaultWeight,
  }));
}

/**
 * Generate human-readable explanation for why an alternative won
 */
export function generateExplanation(
  winner: ScoredAlternative,
  criteria: Criterion[]
): string {
  const strengths: string[] = [];
  const topCriteria = criteria
    .map(c => ({
      criterion: c,
      score: winner.scores[c.id] || 0,
      weightedScore: (winner.scores[c.id] || 0) * c.weight,
    }))
    .sort((a, b) => b.weightedScore - a.weightedScore)
    .slice(0, 3);

  topCriteria.forEach(({ criterion, score }) => {
    if (score >= 8) {
      strengths.push(`**${criterion.name}**: Excels with a score of ${score}/10`);
    } else if (score >= 6) {
      strengths.push(`**${criterion.name}**: Strong performance at ${score}/10`);
    }
  });

  const explanation = `**${winner.name}** wins with a total score of **${winner.totalScore.toFixed(1)}/10**.

**Key Strengths:**
${strengths.join('\n')}

This option provides the best balance across your weighted criteria, making it the recommended choice for your use case.`;

  return explanation;
}

/**
 * Calculate strength/weakness breakdown for trade-off visualization
 */
export function getStrengthWeakness(
  alternative: ScoredAlternative,
  criteria: Criterion[]
): { strengths: string[]; weaknesses: string[] } {
  const strengths: string[] = [];
  const weaknesses: string[] = [];

  criteria.forEach(criterion => {
    const score = alternative.scores[criterion.id] || 0;
    if (score >= 8) {
      strengths.push(criterion.name);
    } else if (score <= 4) {
      weaknesses.push(criterion.name);
    }
  });

  return { strengths, weaknesses };
}

/**
 * Export decision as Markdown
 */
export function exportAsMarkdown(
  modelName: string,
  criteria: Criterion[],
  results: ScoredAlternative[],
  winner: ScoredAlternative,
  notes?: string
): string {
  const timestamp = new Date().toLocaleDateString();
  
  let markdown = `# Decision: ${modelName}\n\n`;
  markdown += `**Date:** ${timestamp}\n\n`;
  
  if (notes) {
    markdown += `## Notes\n${notes}\n\n`;
  }
  
  markdown += `## Criteria & Weights\n\n`;
  criteria.forEach(c => {
    markdown += `- **${c.name}** (weight: ${c.weight}): ${c.description}\n`;
  });
  
  markdown += `\n## Results\n\n`;
  results.forEach(alt => {
    markdown += `### ${alt.rank}. ${alt.name} - Score: ${alt.totalScore.toFixed(1)}/10\n\n`;
    markdown += `${alt.description}\n\n`;
    
    if (alt.pros && alt.pros.length > 0) {
      markdown += `**Pros:**\n`;
      alt.pros.forEach(pro => markdown += `- ${pro}\n`);
      markdown += `\n`;
    }
    
    if (alt.cons && alt.cons.length > 0) {
      markdown += `**Cons:**\n`;
      alt.cons.forEach(con => markdown += `- ${con}\n`);
      markdown += `\n`;
    }
  });
  
  markdown += `\n## Recommendation\n\n`;
  markdown += generateExplanation(winner, criteria);
  
  return markdown;
}

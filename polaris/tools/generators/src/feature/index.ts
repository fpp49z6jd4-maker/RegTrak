// @polaris/generated — edit with caution
import {
  Tree,
  formatFiles,
  generateFiles,
  joinPathFragments,
  logger,
  names,
  readProjectConfiguration,
} from '@nx/devkit';

import type { FeatureGeneratorSchema } from './schema';

export async function featureGenerator(tree: Tree, schema: FeatureGeneratorSchema): Promise<void> {
  const featureNames = names(schema.name);
  const { name, type, dry = false } = schema;

  if (dry) {
    logger.log(`[dry-run] Would generate ${type} feature: "${name}"`);
    logger.log(`[dry-run] Output path: libs/${featureNames.fileName}/`);
    logger.log(`[dry-run] Files that would be created:`);
    _listTemplateFiles(type, featureNames.fileName, featureNames.className);
    return;
  }

  // Idempotency guard — exit cleanly if feature already exists
  try {
    readProjectConfiguration(tree, featureNames.fileName);
    logger.warn(`⚠️  Feature "${name}" already exists at libs/${featureNames.fileName}/. No changes made.`);
    return;
  } catch {
    // Project does not exist yet — safe to proceed
  }

  const outputDir = joinPathFragments('libs', featureNames.fileName);

  generateFiles(tree, joinPathFragments(__dirname, 'files', type), outputDir, {
    ...featureNames,
    name,
    tmpl: '',
  });

  await formatFiles(tree);

  logger.log(`\n✅ Feature "${name}" (${type}) scaffolded at ${outputDir}/`);
  logger.log(`   Next: nx lint ${featureNames.fileName} && nx test ${featureNames.fileName}`);
}

function _listTemplateFiles(type: string, fileName: string, className: string): void {
  const apiFiles = [
    `${fileName}.module.ts`,
    `${fileName}.controller.ts`,
    `${fileName}.service.ts`,
    `${fileName}.repository.ts`,
    `${fileName}.dto.ts`,
    `${fileName}.exception.ts`,
    `${fileName}.service.spec.ts`,
  ];

  const uiFiles = [
    `${fileName}.component.tsx`,
    `${fileName}.module.scss`,
    `${fileName}.component.spec.tsx`,
    `use${className}.ts`,
    `${fileName}.service.ts`,
  ];

  const files = type === 'api' ? apiFiles : uiFiles;
  files.forEach((f) => logger.log(`  - libs/${fileName}/src/lib/${f}`));
}

export default featureGenerator;

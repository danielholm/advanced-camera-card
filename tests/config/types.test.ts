import { describe, expect, it } from 'vitest';

import { advancedCameraCardCustomActionsBaseSchema } from '../../src/config/schema/actions/custom/base';
import {
  actionConfigSchema,
  statusBarActionConfigSchema,
} from '../../src/config/schema/actions/types';
import { automationsSchema } from '../../src/config/schema/automations';
import { cameraConfigSchema } from '../../src/config/schema/cameras';
import { conditionSchema } from '../../src/config/schema/condition-trigger/conditions/types';
import { dimensionsConfigSchema } from '../../src/config/schema/dimensions';
import { customSchema } from '../../src/config/schema/elements/stock/custom';
import { conditionalSchema } from '../../src/config/schema/elements/types';
import { advancedCameraCardConfigSchema } from '../../src/config/schema/types';
import { createConfig } from './test-utils';

describe('card_mod configuration', () => {
  it('should remain optional when card_mod is absent', () => {
    expect(() =>
      advancedCameraCardConfigSchema.parse({
        type: 'custom:advanced-camera-card',
        cameras: [{ camera_entity: 'camera.office' }],
      }),
    ).not.toThrow();
  });

  it('should accept card_mod when it is present', () => {
    const cardMod = { style: 'ha-card { border: none; }' };

    expect(
      advancedCameraCardConfigSchema.parse({
        type: 'custom:advanced-camera-card',
        cameras: [{ camera_entity: 'camera.office' }],
        card_mod: cardMod,
      }).card_mod,
    ).toEqual(cardMod);
  });

  it('should use the existing createConfig helper without card_mod', () => {
    expect(createConfig({ cameras: [{}] }).card_mod).toBeUndefined();
  });
});

describe('config defaults', () => {

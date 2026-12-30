import fs from 'fs';
import path from 'path';

import { convert } from '../src/convert';
import { assertResults } from './helpers';

describe('convert() - 2.X.X to 3.X.X versions', () => {
  it('should convert from 2.6.0 to 3.0.0', () => {
    const input = fs.readFileSync(path.resolve(__dirname, 'input', '2.6.0', 'for-3.0.0.yml'), 'utf8');
    const output = fs.readFileSync(path.resolve(__dirname, 'output', '3.0.0', 'from-2.6.0.yml'), 'utf8');
    const result = convert(input, '3.0.0');
    assertResults(output, result);
  });

  it('should convert from 2.6.0 to 3.0.0 (with used channel components)', () => {
    const input = fs.readFileSync(path.resolve(__dirname, 'input', '2.6.0', 'for-3.0.0-with-servers-and-channels-components.yml'), 'utf8');
    const output = fs.readFileSync(path.resolve(__dirname, 'output', '3.0.0', 'from-2.6.0-with-servers-and-channels-components.yml'), 'utf8');
    const result = convert(input, '3.0.0');
    assertResults(output, result);
  });

  it('should convert from 2.6.0 to 3.0.0 (with deep local references)', () => {
    const input = fs.readFileSync(path.resolve(__dirname, 'input', '2.6.0', 'for-3.0.0-with-deep-local-references.yml'), 'utf8');
    const output = fs.readFileSync(path.resolve(__dirname, 'output', '3.0.0', 'from-2.6.0-with-deep-local-references.yml'), 'utf8');
    const result = convert(input, '3.0.0');
    assertResults(output, result);
  });

  it('should convert from 2.6.0 to 3.0.0 (with custom schema formats)', () => {
    const input = fs.readFileSync(path.resolve(__dirname, 'input', '2.6.0', 'for-3.0.0-with-custom-schema-format.yml'), 'utf8');
    const output = fs.readFileSync(path.resolve(__dirname, 'output', '3.0.0', 'from-2.6.0-with-custom-schema-format.yml'), 'utf8');
    const result = convert(input, '3.0.0');
    assertResults(output, result);
  });

  it('should not add empty messages or operations for channels without operations', () => {
    const input = {
      asyncapi: '2.6.0',
      info: { title: 'Test', version: '1.0.0' },
      channels: {
        'a/b': { description: 'No operations' },
        'c/d': { publish: { operationId: 'publishC' } },
      },
    };
    const result = convert(input as any, '3.0.0') as any;
    expect(result.channels['a/b'].messages).toBeUndefined();
    expect(result.channels['c/d'].messages).toBeUndefined();
    expect(result.operations.publishC).toBeDefined();
  });

  it('should not add empty operations when no channel has operations', () => {
    const input = {
      asyncapi: '2.6.0',
      info: { title: 'Test', version: '1.0.0' },
      channels: {
        'a/b': { description: 'No operations' },
      },
    };
    const result = convert(input as any, '3.0.0') as any;
    expect(result.operations).toBeUndefined();
  });

  it('should handle parameter object', () => {
    const input = fs.readFileSync(path.resolve(__dirname, 'input', '2.6.0', 'for-3.0.0-with-reference-parameter.yml'), 'utf8');
    const output = fs.readFileSync(path.resolve(__dirname, 'output', '3.0.0', 'from-2.6.0-with-reference-parameter.yml'), 'utf8');
    const result = convert(input, '3.0.0');
    assertResults(output, result);
  });
});

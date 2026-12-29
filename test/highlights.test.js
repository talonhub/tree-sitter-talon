const fs = require('fs');
const path = require('path');
const Parser = require('web-tree-sitter');

test('highlights Talon syntax without capturing literal pipes as operators', async () => {
  await Parser.init();
  const lang = await Parser.Language.load(path.join(__dirname, '..', 'tree-sitter-talon.wasm'));
  const parser = new Parser().setLanguage(lang);
  const query = lang.query(fs.readFileSync(path.join(__dirname, '..', 'queries', 'highlights.scm'), 'utf8'));
  const tree = parser.parse('# hello\ntag: user.demo\n-\n(slack | lack): user.demo("a|b", 12)\n');
  expect(tree.rootNode.hasError).toBe(false);
  const captures = query.captures(tree.rootNode).map(({ name, node }) => [name, node.text]);
  expect(captures).toEqual(expect.arrayContaining([
    ['comment', '# hello'], ['property', 'tag'], ['operator', '|'],
    ['function', 'user.demo'], ['string', '"a|b"'], ['number', '12'],
  ]));
  expect(captures.filter(([name, value]) => name === 'operator' && value === '|')).toHaveLength(1);
  query.delete();
  tree.delete();
  parser.delete();
});

# imp.chain-rule-multi · implication · draft translation

$$\|k\| \le \bigl( \|L\| + \|\varepsilon(h)\| \bigr)\|h\| \le (\|L\| + 1)\,\|h\|$$

for sufficiently small $h$; in particular $k \to 0$ as $h \to 0$.

**Step 2: substitute.**

$$(g \circ f)(a + h) = g\bigl( b + k \bigr) = g(b) + M(k) + \eta(k)\,\|k\| = (g \circ f)(a) + (M \circ L)(h) + \underbrace{M\bigl(\varepsilon(h)\|h\|\bigr) + \eta(k)\,\|k\|}_{=: R(h)}$$

**Step 3: prove $R(h) = o(\|h\|)$.** The first term satisfies $\|M(\varepsilon(h)\|h\|)\| \le \|M\|\,\|\varepsilon(h)\|\,\|h\| = o(\|h\|)$.

> continued in proofs/imp.chain-rule-multi.en.3.md

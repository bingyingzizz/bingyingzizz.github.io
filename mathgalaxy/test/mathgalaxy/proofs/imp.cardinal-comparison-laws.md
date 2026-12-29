# 复合单射，再用反对称性处理严格不等式
`imp.cardinal-comparison-laws` · 推出 · strong 边 · 根 `../`

`def.cardinal` 基数 + `prop.bijection-inverse` 双射与双侧逆 + `thm.schroder-bernstein` Schröder–Bernstein 定理 + `prop.image-preimage-laws` 像与原像的包含判据 → `prop.cardinal-comparison-laws` 基数比较的基本性质

**第 1 条。** 恒等映射是双射。由 `prop.bijection-inverse`，双射的逆是双射。两个双射的复合是双射。

**第 3 条。** 恒等映射是单射，两个单射的复合是单射，这给出前两个断言。最后一个断言就是 Schröder–Bernstein 定理。

**第 2 条。** 设 $u:A'\to A$ 与 $v:B\to B'$ 是双射。若 $f:A\to B$ 是单射，则 $v\circ f\circ u:A'\to B'$ 是单射。用 $u^{-1}$ 与 $v^{-1}$ 作同样的复合，便得逆命题。又由第 1 条，$A$ 与 $B$ 等势当且仅当 $A'$ 与 $B'$ 等势，所以严格不等式是否成立也不变。

> 续见 proofs/imp.cardinal-comparison-laws.2.md

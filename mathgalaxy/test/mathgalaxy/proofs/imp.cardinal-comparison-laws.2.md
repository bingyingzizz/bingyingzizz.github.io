# 复合单射，再用反对称性处理严格不等式
`imp.cardinal-comparison-laws` · 推出 · strong 边 · 根 `../`

`def.cardinal` 基数 + `prop.bijection-inverse` 双射与双侧逆 + `thm.schroder-bernstein` Schröder–Bernstein 定理 + `prop.image-preimage-laws` 像与原像的包含判据 → `prop.cardinal-comparison-laws` 基数比较的基本性质

**第 4 条。** 因 $\#A=\#A$，$\#A<\#A$ 不成立。设 $\#A\le\#B<\#C$，由传递性得 $\#A\le\#C$。假如 $\#A=\#C$，则 $\#C\le\#B$，与 $\#B\le\#C$ 合起来由第 3 条得 $\#B=\#C$，矛盾。设 $\#A<\#B\le\#C$，同样有 $\#A\le\#C$。假如 $\#A=\#C$，则 $\#B\le\#A$，与 $\#A\le\#B$ 合起来得 $\#A=\#B$，矛盾。

**第 5 条。** 设 $f:A\to B$ 是单射。由 `prop.image-preimage-laws`，每个 $S\subseteq A$ 都满足 $f^{-1}(f(S))=S$，所以 $S\mapsto f(S)$ 是从 $\mathcal P(A)$ 到 $\mathcal P(B)$ 的单射。∎

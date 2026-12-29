# 逐点检验，再以单点集和陪域检验逆向
`imp.image-preimage-laws` · 推出 · strong 边 · 根 `../`

`def.preimage` 像与原像 + `def.bijection` 单射 / 满射 / 双射 + `def.subset` 子集 + `ax.ext` 外延公理 → `prop.image-preimage-laws` 像与原像的包含判据

按 `def.preimage`，两个包含条件都表示每个 $x\in A$ 满足 $f(x)\in B$。取 $B=f(A)$ 便得第一个包含式。若 $x\in f^{-1}(f(A))$，则存在 $a\in A$ 使 $f(x)=f(a)$。由 `def.bijection` 中的单射条件得 $x=a\in A$。反过来若对所有 $A$ 取等，则 $f(x)=f(a)$ 蕴含 $x\in f^{-1}(f(\{a\}))=\{a\}$，故 $f$ 单射。

点 $y$ 属于 $f(f^{-1}(B))$，恰好意味着 $y\in B$ 且有 $x\in X$ 使 $f(x)=y$。这给出交集公式。满射时 $f(X)=Y$，故对所有 $B$ 都得到 $B$。反过来只需取 $B=Y$ 即得满射性。

# 按两个方向过滤覆盖与内射消解的双复形
`imp.cartan-leray` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.sheaf-cohomology` 层上同调 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `prop.bicomplex-spectral` 双复形给出谱序列 + `thm.sheafification` 层化 + `prop.cech-cochain-formula` Čech 上链的具体公式 + `prop.injective-criterion` 内射对象的判据 + `prop.spectral-degenerate-row` 单行或单列谱序列的退化 + `ax.choice` 选择公理 + `prop.covering-sieve-epi` 覆盖筛与关联层余积满态射 + `lem.covering-free-acyclic` 覆盖给出的自由复形零调 → `thm.cartan-leray` Cartan–Leray 谱序列

反向计算时，令 $P=\coprod_i h_{X_i}^{\sharp}$、$U=h_X^\sharp$。由 `prop.covering-sieve-epi`，$P\to U$ 为层满射。将 `lem.covering-free-acyclic` 应用于这个满射，得到各次为 $\mathbb Z[P^{\times_U(p+1)}]$、增广

> 续见 proofs/imp.cartan-leray.4.md

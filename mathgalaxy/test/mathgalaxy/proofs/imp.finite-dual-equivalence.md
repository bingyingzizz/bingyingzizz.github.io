# 在每个泛函上检验自然性方块
`imp.finite-dual-equivalence` · 推出 · strong 边 · 根 `../`

`prop.evaluation-bidual` 求值映射与代数双对偶 + `prop.dual-map-laws` 对偶映射的线性与反变性 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 → `prop.finite-dual-equivalence` 有限维向量空间的对偶等价

对偶映射的反变性保证 $D$ 与 $D^{\mathrm{op}}$ 都是函子，故复合 $D\circ D^{\mathrm{op}}$ 是协变函子，把 $T$ 送到 $T^{\ast\ast}$。给定 $T:V\to W$、$v\in V$ 和 $\psi\in W^{\ast}$，有
$$(T^{\ast\ast}\eta_V(v))(\psi)=\eta_V(v)(T^{\ast}\psi)=\psi(Tv)=\eta_W(Tv)(\psi),$$
故自然性成立。

设 $V$ 有限维。由 `prop.dual-basis-expansion`，$V^{\ast}$ 也有限维，所以对偶函子限制为 $D_{\mathcal V}:\mathcal V^{\mathrm{op}}\to\mathcal V$。由 `prop.evaluation-bidual`，此时每个求值映射 $\eta_V$ 都是同构。

> 续见 proofs/imp.finite-dual-equivalence.2.md

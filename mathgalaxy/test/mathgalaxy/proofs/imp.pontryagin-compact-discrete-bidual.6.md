# 先将离散情形化到有限生成子群，再用紧商检验满性
`imp.pontryagin-compact-discrete-bidual` · 推出 · strong 边 · 根 `../`

由此 $\psi$ 来自某个 $a\in F\subseteq D$。所以 $\eta_D$ 满射。两端均离散，故它是同胚。

**紧群 $K$。** 由 `lem.compact-abelian-character-separation`，$\eta_K$ 单射。由于 $\widehat K$ 离散，双对偶带逐点收敛拓扑，$\eta_K$ 各坐标都是连续特征标，故连续。由 `prop.compact-hausdorff-closed-map`，其像闭。商映射连续，所以商群 $Q=\widehat{\widehat K}/\eta_K(K)$ 紧且 Hausdorff（闭子群的商见 `prop.abhaus-strict-exact`）。

若 $Q$ 非零，取其非平凡连续特征标，沿商映射拉回为 $\widehat{\widehat K}$ 上的非平凡特征标。把离散情形用于 $D=\widehat K$，此特征标必在某个 $\chi\in\widehat K$ 处求值。可它在每个 $\eta_K(x)$ 上取值 $1$，即 $\chi(x)=1$ 对所有 $x\in K$ 成立，矛盾。于是 $\eta_K$ 满射，由 `prop.homeomorphism-criteria` 它是同胚。

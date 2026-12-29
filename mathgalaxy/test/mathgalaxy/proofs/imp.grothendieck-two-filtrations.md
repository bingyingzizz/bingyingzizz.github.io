# 对 $F(I^\bullet)$ 应用超上同调谱序列，再用零调性识别收敛靶
`imp.grothendieck-two-filtrations` · 推出 · strong 边 · 根 `../`

`prop.hypercohomology-spectral` 下有界复形的超上同调谱序列 + `def.right-derived-functor` 左/右导出函子 + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 + `def.f-acyclic` F-零调对象 + `prop.leray-acyclicity` Leray 零调性 → `cor.grothendieck-spectral` Grothendieck 谱序列

取内射消解 $M\to I^\bullet$，令 $K=F(I^\bullet)$。它集中于非负次数，按 `def.right-derived-functor`，$H^q(K)=R^qF(M)$。对左正合加法函子 $G$ 与下有界复形 $K$ 应用 `prop.hypercohomology-spectral`，得收敛谱序列
$$E_2^{p,q}=R^pG(R^qF(M))\Longrightarrow H^{p+q}(RG(K)).$$
$q<0$ 时 $H^q(K)=0$。由 `prop.right-derived-zero-left-exact`，$p<0$ 时 $R^pG$ 在对象上的值为零。故这是第一象限谱序列。

> 续见 proofs/imp.grothendieck-two-filtrations.2.md

# 内射消解与增广单纯层组成的双复形
`imp.simplicial-cohomology` · 推出 · strong 边 · 根 `../`

`def.sheaf-cohomology` 层上同调 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `def.simplicial` 单纯对象 + `def.projective-object` 投射 / 内射对象 + `prop.bicomplex-spectral` 双复形给出谱序列 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `lem.yoneda` 米田引理 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `prop.spectral-degenerate-row` 单行或单列谱序列的退化 + `ax.choice` 选择公理 + `thm.sheafification` 层化 → `method.simplicial-cohomology` 增广单纯层消解计算上同调

**固定 $p$。** $q$ 方向的上同调是 $\prod_{\alpha} H^{q}(U_{p,\alpha}, M)$（阿贝尔群的积逐项取核，满射的积由 `ax.choice` 仍满，因而积正合）。由零调假设，$q > 0$ 时为零，$q = 0$ 时是 $\prod_{\alpha} M(U_{p,\alpha})$。

> 续见 proofs/imp.simplicial-cohomology.6.md

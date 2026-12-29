# 下有界复形的超上同调谱序列
`imp.hypercohomology-spectral` · 推出 · strong 边 · 根 `../`

`lem.cartan-eilenberg` Cartan–Eilenberg 分解 + `prop.total-complex-injective-resolution` 全复形还是内射消解 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `prop.additive-preserves-split` 加法函子保分裂列 + `prop.bicomplex-spectral` 双复形给出谱序列 + `prop.right-derived-construction` 右导出函子的良定义性 + `prop.injective-criterion` 内射对象的判据 → `prop.hypercohomology-spectral` 下有界复形的超上同调谱序列

由 `lem.cartan-eilenberg` 取 Cartan–Eilenberg 双消解 $I^{q,p}$，其中 $p\ge0$，$q\ge b$ 对某个整数 $b$ 成立。各列 $I^{q,\bullet}$ 消解 $K^q$，而横向上同调 $H^q(I^{\bullet,p})$ 沿 $p$ 组成 $H^q(K)$ 的内射消解。由 `prop.total-complex-injective-resolution`，$\operatorname{Tot}I$ 是 $K$ 的下有界内射消解。每条总对角线仅含有限项，故 $G$ 的可加性给出
$$RG(K)\simeq G(\operatorname{Tot}I)\cong\operatorname{Tot}(GI).$$

> 续见 proofs/imp.hypercohomology-spectral.2.md

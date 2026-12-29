# 下有界复形的超上同调谱序列
`imp.hypercohomology-spectral` · 推出 · strong 边 · 根 `../`

`lem.cartan-eilenberg` Cartan–Eilenberg 分解 + `prop.total-complex-injective-resolution` 全复形还是内射消解 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `prop.additive-preserves-split` 加法函子保分裂列 + `prop.bicomplex-spectral` 双复形给出谱序列 + `prop.right-derived-construction` 右导出函子的良定义性 + `prop.injective-criterion` 内射对象的判据 → `prop.hypercohomology-spectral` 下有界复形的超上同调谱序列

固定 $p$，把横向复形记为 $L$。其各项和上同调对象都内射。由 `prop.cycle-boundary-sequences`，有短正合列
$$0\to B^q\to Z^q\to H^q(L)\to0,\qquad 0\to Z^q\to L^q\to B^{q+1}\to0.$$
从 $B^b=0$ 起归纳。若 $B^q$ 内射，则第一列分裂，$Z^q$ 为两个内射对象的直和，故内射。第二列也分裂，$B^{q+1}$ 为内射对象的直和项，故内射。这里延拓到有限直和可逐分量进行，延拓到直和项可先含入再投影。

> 续见 proofs/imp.hypercohomology-spectral.3.md

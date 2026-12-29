# 下有界复形的超上同调谱序列
`imp.hypercohomology-spectral` · 推出 · strong 边 · 根 `../`

`lem.cartan-eilenberg` Cartan–Eilenberg 分解 + `prop.total-complex-injective-resolution` 全复形还是内射消解 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `prop.additive-preserves-split` 加法函子保分裂列 + `prop.bicomplex-spectral` 双复形给出谱序列 + `prop.right-derived-construction` 右导出函子的良定义性 + `prop.injective-criterion` 内射对象的判据 → `prop.hypercohomology-spectral` 下有界复形的超上同调谱序列

对 $GI$ 应用 `prop.bicomplex-spectral` 中按行过滤的谱序列，行号 $p$ 就是消解次数。先取横向上同调即得 $E_1^{p,q}=G(H^q(I^{\bullet,p}))$，再沿消解方向取上同调便得所述第二页。固定总次数 $n$ 时只有 $0\le p\le n-b$ 可能非零，故过滤逐次有限，收敛到上述总复形的上同调。

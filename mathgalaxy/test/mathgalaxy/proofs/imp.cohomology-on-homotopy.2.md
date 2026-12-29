# 在核上限制，再对像取商
`imp.cohomology-on-homotopy` · 推出 · strong 边 · 根 `../`

`def.cohomology` 同调 + `def.category-of-complexes` 复形范畴 + `def.homotopy` 同伦 + `def.homotopy-category` 同伦范畴 + `prop.homotopy-ideal` 零伦态射理想 → `prop.cohomology-on-homotopy` 上同调的加法性

**同伦不变性。** 按 `def.homotopy`，设 $f-g=dh+hd$。在 $i_K$ 上复合后第二项为零，第一项经 $B^nL$ 分解。因此 $(H^n(f)-H^n(g))q_K=0$，由 $q_K$ 满得两者相等。由 `prop.homotopy-ideal`，同伦类的加法与复合可用代表元计算，故 $H^n$ 下降为 `def.homotopy-category` 上的加法函子。

**不保持短正合列。** 在阿贝尔群中取集中于第 $0,1$ 次的复形 $L=(\mathbb Z\xrightarrow{1}\mathbb Z)$，令 $K$ 为只保留第 $1$ 次的子复形。$0\to K\to L\to L/K\to0$ 逐次正合，但 $H^0(L)=0$ 到 $H^0(L/K)=\mathbb Z$ 的映射不满。

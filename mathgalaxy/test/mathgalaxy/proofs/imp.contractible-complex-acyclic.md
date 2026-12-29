# 比较恒等映射与零映射，再考察未分裂正合列
`imp.contractible-complex-acyclic` · 推出 · strong 边 · 根 `../`

`def.acyclic-complex` 零调复形 + `def.contractible-complex` 可缩复形 + `prop.cohomology-on-homotopy` 上同调的加法性 → `prop.contractible-complex-acyclic` 可缩蕴含零调

按 `def.contractible-complex`，$1_K$ 与零映射同伦。由`prop.cohomology-on-homotopy`，$1_{H^n(K)}=H^n(1_K)=H^n(0)=0$，所以每个上同调对象都是零对象。反之，将正合列 $0\to\mathbb Z\xrightarrow{2}\mathbb Z\xrightarrow{q}\mathbb Z/2\to0$ 放在第 $0,1,2$ 次，得到零调复形。若 $1=dh+hd$，在第 $2$ 次便有 $qh^2=1$。但任何从 $\mathbb Z/2$ 到 $\mathbb Z$ 的同态均为零，故不存在这样的收缩同伦。

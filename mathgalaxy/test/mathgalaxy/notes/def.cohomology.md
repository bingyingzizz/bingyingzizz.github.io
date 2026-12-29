# 同调　`def.cohomology`　·　说明
根 `../`

平移只给微分乘以符号，核与像不变，故 $H^{n}(K[k]) = H^{n+k}(K)$。对象 $M$ 集中在零次时，$H^0(M[0])=M$，其余各次为零。把态射 $f:M\to N$ 看作集中在第 $0,1$ 次的复形，则零次上同调为 $\ker f$，一次上同调为 $\operatorname{coker} f$，其余各次为零。

上同调的加法性、同伦不变性及其不保持短正合列的例子见 `prop.cohomology-on-homotopy`。

拓扑空间的奇异同调是奇异链复形的同调，见 `def.singular-homology`。拓扑空间或景上层的上同调由截面函子的右导出函子给出，见 `def.sheaf-cohomology`。
